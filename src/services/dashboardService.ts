import { supabase, Database } from "../lib/supabase";

export type CastingCall = Database["public"]["Tables"]["casting_calls"]["Row"];
export type Application = Database["public"]["Tables"]["applications"]["Row"];
export type AgencyTask = Database["public"]["Tables"]["agency_tasks"]["Row"];
export type Notification = Database["public"]["Tables"]["notifications"]["Row"];

export const dashboardService = {
  async getCastingCalls() {
    const { data, error } = await supabase
      .from("casting_calls")
      .select("*, production_houses(company_name)")
      .order("created_at", { ascending: false });

    if (error) throw error;
    return data;
  },

  async getMyApplications(userId: string) {
    const { data, error } = await supabase
      .from("applications")
      .select("*, casting_calls(*, production_houses(company_name))")
      .eq("applicant_id", userId)
      .order("created_at", { ascending: false });

    if (error) throw error;
    return data;
  },

  async getProducerApplications(producerId: string) {
    const { data, error } = await supabase
      .from("applications")
      .select("*, casting_calls!inner(*)")
      .eq("casting_calls.producer_id", producerId)
      .order("created_at", { ascending: false });

    if (error) throw error;
    return data;
  },

  async getTasks(userId: string) {
    const { data, error } = await supabase
      .from("agency_tasks")
      .select("*")
      .eq("agent_id", userId)
      .order("time_sort_key", { ascending: true });

    if (error) throw error;
    return data;
  },

  async toggleTask(taskId: string, completed: boolean) {
    const { error } = await supabase
      .from("agency_tasks")
      .update({ completed })
      .eq("id", taskId);

    if (error) throw error;
  },

  async getNotifications(userId: string) {
    const { data, error } = await supabase
      .from("notifications")
      .select("*")
      .eq("user_id", userId)
      .order("created_at", { ascending: false });

    if (error) throw error;
    return data;
  },

  async markNotificationRead(notificationId: string) {
    const { error } = await supabase
      .from("notifications")
      .update({ is_read: true })
      .eq("id", notificationId);

    if (error) throw error;
  },

  async getMyContracts(userId: string) {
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
    return data;
  },

  async signContract(contractId: string, role: "talent" | "producer") {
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
  },
  async getStreak(userId: string) {
    const { data, error } = await supabase
      .from("profiles")
      .select("streak_count, last_activity_date")
      .eq("id", userId)
      .single();

    if (error) throw error;
    return data;
  },

  async updateStreak(userId: string) {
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
    return newStreak;
  },
  async addTask(userId: string, task: Partial<AgencyTask>) {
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
    return data;
  },

  async updateApplicationStatus(applicationId: string, status: string) {
    const { error } = await supabase
      .from("applications")
      .update({ status })
      .eq("id", applicationId);

    if (error) throw error;
  },
  async verifyIdentity(userId: string) {
    const { error } = await supabase
      .from("profiles")
      .update({ is_verified: true })
      .eq("id", userId);

    if (error) throw error;
  },
  async getConversations(userId: string) {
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
      data.map(async (item) => {
        const conv = Array.isArray(item.conversation)
          ? (item.conversation[0] as { id: string })
          : (item.conversation as { id: string });
        const { count } = await supabase
          .from("messages")
          .select("*", { count: "exact", head: true })
          .eq("conversation_id", conv.id)
          .eq("is_read", false)
          .neq("sender_id", userId);

        return {
          ...item,
          unread_count: count || 0,
        };
      })
    );

    return enrichedConversations;
  },

  async getMessages(conversationId: string) {
    const { data, error } = await supabase
      .from("messages")
      .select("*")
      .eq("conversation_id", conversationId)
      .order("created_at", { ascending: true });

    if (error) throw error;
    return data;
  },

  async sendMessage(conversationId: string, senderId: string, content: string) {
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
    return data;
  },

  async markAsRead(conversationId: string, userId: string): Promise<void> {
    const { error } = await supabase
      .from("messages")
      .update({ is_read: true })
      .eq("conversation_id", conversationId)
      .neq("sender_id", userId)
      .eq("is_read", false);

    if (error) console.error("Error marking messages as read:", error);
  },
};
