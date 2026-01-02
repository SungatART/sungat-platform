import { supabase } from "../lib/supabase";
import { logger } from "../lib/logger";

// Define event types based on the strategy
export type AnalyticsEventType =
  | "search_performed"
  | "smart_search_performed"
  | "view_opportunity"
  | "apply_opportunity" // conversion
  | "view_profile"
  | "send_message"
  | "smart_reply_generated"
  | "smart_reply_used"
  | "summarize_conversation"
  | "safety_intervention";

export interface AnalyticsEvent {
  event_type: AnalyticsEventType;
  metadata?: Record<string, unknown>;
  user_id?: string;
  session_id?: string; // For correlation
}

class AnalyticsService {
  private currentSessionId: string;

  constructor() {
    this.currentSessionId = crypto.randomUUID();
  }

  /**
   * Log an event to the analytics table
   */
  async track(
    eventType: AnalyticsEventType,
    metadata: Record<string, unknown> = {}
  ) {
    try {
      // Get current user
      const {
        data: { session },
      } = await supabase.auth.getSession();
      const userId = session?.user?.id;

      // Prepare payload
      const payload = {
        event_type: eventType,
        metadata,
        user_id: userId || null,
        session_id: this.currentSessionId,
      };

      // Send to Supabase
      const { error } = await supabase
        .from("analytics_events")
        .insert([payload] as unknown[]); // Use unknown[] for the insert payload since types are stale

      if (error) {
        // Fallback to console if DB fails, don't crash app
        logger.warn("Analytics: Failed to log", error, "analyticsService");
      } else {
        logger.debug("Analytics: Logged", payload, "analyticsService");
      }
    } catch (err) {
      logger.warn("Analytics: Error", err, "analyticsService");
    }
  }

  // Specialized tracking methods for cleaner usage

  async trackSearch(
    query: string,
    resultCount: number,
    isSmartSearch: boolean = false
  ) {
    if (!query) return;
    await this.track(
      isSmartSearch ? "smart_search_performed" : "search_performed",
      {
        query,
        result_count: resultCount,
      }
    );
  }

  async trackOpportunityView(opportunityId: string, title: string) {
    await this.track("view_opportunity", {
      opportunity_id: opportunityId,
      title,
    });
  }

  async trackSmartReply(context: string, reply: string, used: boolean) {
    await this.track(used ? "smart_reply_used" : "smart_reply_generated", {
      context,
      reply_length: reply.length,
    });
  }

  async trackSummarization(conversationId: string, messageCount: number) {
    await this.track("summarize_conversation", {
      conversation_id: conversationId,
      message_count: messageCount,
    });
  }

  async trackSafetyIntervention(component: string, score: number) {
    await this.track("safety_intervention", {
      component,
      score,
    });
  }

  /**
   * Fetch aggregated stats for the current user.
   */
  async getUserStats() {
    try {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      if (!session?.user) return null;

      const { data, error } = await supabase
        .from("analytics_events")
        .select("event_type, created_at, metadata")
        .eq("user_id", session.user.id);

      if (error) throw error;

      // Basic aggregation
      const stats = {
        totalViews:
          data?.filter((e) => e.event_type === "view_profile")?.length || 0,
        searches:
          data?.filter(
            (e) =>
              e.event_type === "search_performed" ||
              e.event_type === "smart_search_performed"
          )?.length || 0,
        engagements:
          data?.filter((e) =>
            ["send_message", "apply_opportunity"].includes(e.event_type)
          )?.length || 0,
        recentActivity: data?.slice(-10) || [],
      };

      return stats;
    } catch (err) {
      logger.error("Failed to fetch user stats", err, "analyticsService");
      return null;
    }
  }
}

export const analytics = new AnalyticsService();
