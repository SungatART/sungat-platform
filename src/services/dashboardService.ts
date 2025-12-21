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
};
