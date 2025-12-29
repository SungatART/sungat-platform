import { supabase } from "../lib/supabase";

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
  | "summarize_conversation";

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
        console.warn("[Analytics] Failed to log:", error);
      } else {
        if (import.meta.env.DEV) {
          console.debug("[Analytics] Logged:", payload);
        }
      }
    } catch (err) {
      console.warn("[Analytics] Error:", err);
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
}

export const analytics = new AnalyticsService();
