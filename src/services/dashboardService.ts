import { supabase, Database } from "../lib/supabase";
import { logger } from "../lib/logger";

export type CastingCall = Database["public"]["Tables"]["casting_calls"]["Row"];
export type Application = Database["public"]["Tables"]["applications"]["Row"];
export type AgencyTask = Database["public"]["Tables"]["agency_tasks"]["Row"];
export type Notification = Database["public"]["Tables"]["notifications"]["Row"];

// Extended types for joined queries
export interface CastingCallWithProduction extends CastingCall {
  production_houses: {
    company_name: string;
  } | null;
}

export interface ApplicationWithCastingCall extends Application {
  casting_calls: CastingCallWithProduction | null;
}

export interface ContractWithParties {
  id: string;
  title: string;
  status: "draft" | "sent" | "signed" | "cancelled";
  content: string;
  producer_id: string;
  talent_id: string;
  amount: number | null;
  currency: string;
  updated_at: string;
  talent_signed_at: string | null;
  producer_signed_at: string | null;
  producer: { full_name: string } | null;
  talent: { full_name: string } | null;
}

export interface ConversationData {
  conversation: {
    id: string;
    title: string | null;
    project_id: string | null;
    messages: Array<{
      content: string;
      created_at: string;
      sender_id: string;
      is_read: boolean;
    }>;
  };
  user: {
    id: string;
    full_name: string;
    avatar_url: string | null;
    role: string;
  };
  unread_count: number;
}

export const dashboardService = {
  /**
   * Fetches all casting calls with their associated production house details.
   * ordered by creation date (newest first).
   * @returns {Promise<CastingCallWithProduction[]>} List of casting calls with production details.
   */
  async getCastingCalls(): Promise<CastingCallWithProduction[]> {
    try {
      const { data, error } = await supabase
        .from("casting_calls")
        .select("*, production_houses(company_name)")
        .order("created_at", { ascending: false });

      if (error) throw error;
      return data as CastingCallWithProduction[];
    } catch (error) {
      logger.error("Failed to fetch casting calls", error, "dashboardService");
      throw error;
    }
  },

  /**
   * Fetches applications for a specific user.
   * @param {string} userId - The ID of the applicant.
   * @returns {Promise<ApplicationWithCastingCall[]>} List of applications with casting call details.
   */
  async getMyApplications(
    userId: string
  ): Promise<ApplicationWithCastingCall[]> {
    try {
      const { data, error } = await supabase
        .from("applications")
        .select("*, casting_calls(*, production_houses(company_name))")
        .eq("applicant_id", userId)
        .order("created_at", { ascending: false });

      if (error) throw error;
      return data as ApplicationWithCastingCall[];
    } catch (error) {
      logger.error("Failed to fetch applications", error, "dashboardService");
      throw error;
    }
  },

  /**
   * Fetches applications received by a producer for their casting calls.
   * @param {string} producerId - The ID of the producer.
   * @returns {Promise<ApplicationWithCastingCall[]>} List of applications with casting call details.
   */
  async getProducerApplications(
    producerId: string
  ): Promise<ApplicationWithCastingCall[]> {
    try {
      const { data, error } = await supabase
        .from("applications")
        .select("*, casting_calls!inner(*)")
        .eq("casting_calls.producer_id", producerId)
        .order("created_at", { ascending: false });

      if (error) throw error;
      return data as ApplicationWithCastingCall[];
    } catch (error) {
      logger.error(
        "Failed to fetch producer applications",
        error,
        "dashboardService"
      );
      throw error;
    }
  },

  /**
   * Fetches agency tasks for a user.
   * @param {string} userId - The ID of the user (agent/talent).
   * @returns {Promise<AgencyTask[]>} List of tasks ordered by time.
   */
  async getTasks(userId: string): Promise<AgencyTask[]> {
    try {
      const { data, error } = await supabase
        .from("agency_tasks")
        .select("*")
        .eq("agent_id", userId)
        .order("time_sort_key", { ascending: true });

      if (error) throw error;
      return data;
    } catch (error) {
      logger.error("Failed to fetch tasks", error, "dashboardService");
      throw error;
    }
  },

  /**
   * Toggles the completion status of a task.
   * @param {string} taskId - The ID of the task to toggle.
   * @param {boolean} completed - The new completion status.
   */
  async toggleTask(taskId: string, completed: boolean): Promise<void> {
    try {
      const { error } = await supabase
        .from("agency_tasks")
        .update({ completed })
        .eq("id", taskId);

      if (error) throw error;
      logger.action("Task toggled", { taskId, completed }, "dashboardService");
    } catch (error) {
      logger.error("Failed to toggle task", error, "dashboardService");
      throw error;
    }
  },

  /**
   * Fetches notifications for a user.
   * @param {string} userId - The ID of the user.
   * @returns {Promise<Notification[]>} List of notifications (newest first).
   */
  async getNotifications(userId: string): Promise<Notification[]> {
    try {
      const { data, error } = await supabase
        .from("notifications")
        .select("*")
        .eq("user_id", userId)
        .order("created_at", { ascending: false });

      if (error) throw error;
      return data;
    } catch (error) {
      logger.error("Failed to fetch notifications", error, "dashboardService");
      throw error;
    }
  },

  /**
   * Marks a notification as read.
   * @param {string} notificationId - The ID of the notification.
   */
  async markNotificationRead(notificationId: string): Promise<void> {
    try {
      const { error } = await supabase
        .from("notifications")
        .update({ is_read: true })
        .eq("id", notificationId);

      if (error) throw error;
      logger.action(
        "Notification marked as read",
        { notificationId },
        "dashboardService"
      );
    } catch (error) {
      logger.error(
        "Failed to mark notification as read",
        error,
        "dashboardService"
      );
      throw error;
    }
  },

  /**
   * Fetches contracts associated with a user (as producer or talent).
   * @param {string} userId - The ID of the user.
   * @returns {Promise<ContractWithParties[]>} List of contracts with participant details.
   */
  async getMyContracts(userId: string): Promise<ContractWithParties[]> {
    try {
      const { data, error } = await supabase
        .from("contracts")
        .select(
          `
          *,
          producer:producer_id(full_name),
          talent:talent_id(full_name)
        `
        )
        .or(`producer_id.eq.${userId},talent_id.eq.${userId}`)
        .order("updated_at", { ascending: false });

      if (error) throw error;
      return data as ContractWithParties[];
    } catch (error) {
      logger.error("Failed to fetch contracts", error, "dashboardService");
      throw error;
    }
  },

  /**
   * Signs a contract for a specific role (talent/producer).
   * Updates the status to 'signed' if both parties have signed.
   * @param {string} contractId - The ID of the contract.
   * @param {"talent" | "producer"} role - The role of the signer.
   */
  async signContract(
    contractId: string,
    role: "talent" | "producer"
  ): Promise<void> {
    try {
      const updates: Partial<
        Database["public"]["Tables"]["contracts"]["Update"]
      > = {};

      if (role === "talent") {
        updates.talent_signed_at = new Date().toISOString();
      } else {
        updates.producer_signed_at = new Date().toISOString();
      }

      // Check if both signed
      const { data: contract } = await supabase
        .from("contracts")
        .select("*")
        .eq("id", contractId)
        .single();

      if (contract) {
        const isTalentSigned = role === "talent" || !!contract.talent_signed_at;
        const isProducerSigned =
          role === "producer" || !!contract.producer_signed_at;

        if (isTalentSigned && isProducerSigned) {
          updates.status = "signed";
        }
      }

      const { error } = await supabase
        .from("contracts")
        .update(updates)
        .eq("id", contractId);

      if (error) throw error;
      logger.action(
        "Contract signed",
        { contractId, role },
        "dashboardService"
      );
    } catch (error) {
      logger.error("Failed to sign contract", error, "dashboardService");
      throw error;
    }
  },

  /**
   * Fetches the daily streak count for a user.
   * @param {string} userId - The ID of the user.
   * @returns {Promise<{ streak_count: number; last_activity_date: string | null }>} Streak info.
   */
  async getStreak(
    userId: string
  ): Promise<{ streak_count: number; last_activity_date: string | null }> {
    try {
      const { data, error } = await supabase
        .from("profiles")
        .select("streak_count, last_activity_date")
        .eq("id", userId)
        .single();

      if (error) throw error;
      return data;
    } catch (error) {
      logger.error("Failed to fetch streak", error, "dashboardService");
      throw error;
    }
  },

  /**
   * Updates the user's daily streak based on activity.
   * Logic: Increments if 1 day passed, resets if >1 day passed.
   * @param {string} userId - The ID of the user.
   * @returns {Promise<number | undefined>} The new streak count.
   */
  async updateStreak(userId: string): Promise<number | undefined> {
    try {
      const { data: profile } = await supabase
        .from("profiles")
        .select("streak_count, last_activity_date")
        .eq("id", userId)
        .single();

      if (!profile) return;

      const lastDate = profile.last_activity_date
        ? new Date(profile.last_activity_date)
        : null;
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      let newStreak = profile.streak_count || 0;

      if (lastDate) {
        lastDate.setHours(0, 0, 0, 0);
        const diffDays = Math.floor(
          (today.getTime() - lastDate.getTime()) / (1000 * 3600 * 24)
        );

        if (diffDays === 1) {
          newStreak += 1;
        } else if (diffDays > 1) {
          newStreak = 1;
        }
      } else {
        newStreak = 1;
      }

      const { error } = await supabase
        .from("profiles")
        .update({
          streak_count: newStreak,
          last_activity_date: today.toISOString(),
        })
        .eq("id", userId);

      if (error) throw error;
      logger.action(
        "Streak updated",
        { userId, newStreak },
        "dashboardService"
      );
      return newStreak;
    } catch (error) {
      logger.error("Failed to update streak", error, "dashboardService");
      throw error;
    }
  },

  /**
   * Adds a new task for a user.
   * @param {string} userId - The ID of the user (agent).
   * @param {Partial<AgencyTask>} task - The task object to create.
   * @returns {Promise<AgencyTask>} The created task.
   */
  async addTask(
    userId: string,
    task: Partial<AgencyTask>
  ): Promise<AgencyTask> {
    try {
      const { data, error } = await supabase
        .from("agency_tasks")
        .insert({
          agent_id: userId,
          title: task.title,
          subtitle: task.subtitle || null,
          due_time: task.due_time,
          task_type: task.task_type || "meeting",
          time_sort_key: task.time_sort_key || Date.now(),
          completed: false,
        })
        .select()
        .single();

      if (error) throw error;
      logger.action(
        "Task added",
        { userId, taskTitle: task.title },
        "dashboardService"
      );
      return data;
    } catch (error) {
      logger.error("Failed to add task", error, "dashboardService");
      throw error;
    }
  },

  /**
   * Updates the status of an application.
   * @param {string} applicationId - The ID of the application.
   * @param {string} status - The new status (e.g., 'accepted', 'rejected').
   */
  async updateApplicationStatus(
    applicationId: string,
    status: string
  ): Promise<void> {
    try {
      const { error } = await supabase
        .from("applications")
        .update({ status })
        .eq("id", applicationId);

      if (error) throw error;
      logger.action(
        "Application status updated",
        { applicationId, status },
        "dashboardService"
      );
    } catch (error) {
      logger.error(
        "Failed to update application status",
        error,
        "dashboardService"
      );
      throw error;
    }
  },

  /**
   * Verifies a user's identity (sets is_verified to true).
   * @param {string} userId - The ID of the user to verify.
   */
  async verifyIdentity(userId: string): Promise<void> {
    try {
      const { error } = await supabase
        .from("profiles")
        .update({ is_verified: true })
        .eq("id", userId);

      if (error) throw error;
      logger.action("Identity verified", { userId }, "dashboardService");
    } catch (error) {
      logger.error("Failed to verify identity", error, "dashboardService");
      throw error;
    }
  },

  /**
   * Fetches conversation summaries for the user, including unread counts.
   * @param {string} userId - The ID of the user.
   * @returns {Promise<ConversationData[]>} List of conversation data.
   */
  async getConversations(userId: string): Promise<ConversationData[]> {
    try {
      // 1. Get the conversation IDs the current user is part of
      const { data: myParticipations, error: myError } = await supabase
        .from("conversation_participants")
        .select("conversation_id")
        .eq("user_id", userId);

      if (myError) throw myError;
      if (!myParticipations || myParticipations.length === 0) return [];

      const convIds = myParticipations.map((p) => p.conversation_id);

      // 2. Get the other participants for these conversations
      const { data, error } = await supabase
        .from("conversation_participants")
        .select(
          `
          conversation:conversation_id (
            id,
            title,
            project_id,
            messages (
              content,
              created_at,
              sender_id,
              is_read
            )
          ),
          user:user_id (
            id,
            full_name,
            avatar_url,
            role
          )
        `
        )
        .in("conversation_id", convIds)
        .neq("user_id", userId);

      if (error) throw error;

      const enrichedConversations = await Promise.all(
        (data as unknown as Omit<ConversationData, "unread_count">[]).map(
          async (item) => {
            const conv = Array.isArray(item.conversation)
              ? item.conversation[0]
              : item.conversation;
            const { count } = await supabase
              .from("messages")
              .select("*", { count: "exact", head: true })
              .eq("conversation_id", conv.id)
              .eq("is_read", false)
              .neq("sender_id", userId);

            return {
              ...item,
              unread_count: count || 0,
            } as ConversationData;
          }
        )
      );

      return enrichedConversations;
    } catch (error) {
      logger.error("Failed to fetch conversations", error, "dashboardService");
      throw error;
    }
  },

  /**
   * Fetches messages for a specific conversation.
   * @param {string} conversationId - The ID of the conversation.
   * @returns {Promise<any[]>} List of messages (ordered by creation time).
   */
  async getMessages(conversationId: string) {
    try {
      const { data, error } = await supabase
        .from("messages")
        .select("*")
        .eq("conversation_id", conversationId)
        .order("created_at", { ascending: true });

      if (error) throw error;
      return data;
    } catch (error) {
      logger.error("Failed to fetch messages", error, "dashboardService");
      throw error;
    }
  },

  /**
   * Sends a message in a conversation.
   * @param {string} conversationId - The ID of the conversation.
   * @param {string} senderId - The ID of the sender.
   * @param {string} content - The message content.
   * @returns {Promise<any>} The created message object.
   */
  async sendMessage(conversationId: string, senderId: string, content: string) {
    try {
      const { data, error } = await supabase
        .from("messages")
        .insert({
          conversation_id: conversationId,
          sender_id: senderId,
          content,
        })
        .select()
        .single();

      if (error) throw error;
      logger.action(
        "Message sent",
        { conversationId, contentLength: content.length },
        "dashboardService"
      );
      return data;
    } catch (error) {
      logger.error("Failed to send message", error, "dashboardService");
      throw error;
    }
  },

  /**
   * Marks all unread messages in a conversation as read for the user.
   * @param {string} conversationId - The ID of the conversation.
   * @param {string} userId - The ID of the user reading the messages.
   */
  async markAsRead(conversationId: string, userId: string): Promise<void> {
    try {
      const { error } = await supabase
        .from("messages")
        .update({ is_read: true })
        .eq("conversation_id", conversationId)
        .neq("sender_id", userId)
        .eq("is_read", false);

      if (error) throw error;
      logger.debug(
        "Messages marked as read",
        { conversationId, userId },
        "dashboardService"
      );
    } catch (error) {
      logger.error("Error marking messages as read", error, "dashboardService");
    }
  },

  /**
   * Creates a new application for a casting call.
   * @param {string} castingCallId - The ID of the casting call.
   * @param {string} applicantId - The ID of the applicant.
   * @param {string} roleName - The name of the role applied for.
   */
  async applyToCastingCall(
    castingCallId: string,
    applicantId: string,
    roleName: string
  ): Promise<void> {
    try {
      const { error } = await supabase.from("applications").insert({
        casting_call_id: castingCallId,
        applicant_id: applicantId,
        status: "pending",
        note: `Applied for ${roleName}`,
      });

      if (error) throw error;
      logger.action(
        "Applied to casting call",
        { castingCallId, applicantId },
        "dashboardService"
      );
    } catch (error) {
      logger.error(
        "Failed to apply to casting call",
        error,
        "dashboardService"
      );
      throw error;
    }
  },
};
