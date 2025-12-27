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
};
