import { supabase } from "../config/supabase";
import { logger } from "../utils/logger";

export interface DashboardTask {
  id: string;
  title: string;
  subtitle: string;
  time: string;
  type: "meeting" | "audition" | "deadline";
  completed: boolean;
}

const MOCK_TASKS: DashboardTask[] = [
  {
    id: "1",
    time: "10:00 AM",
    title: "Casting: Hum TV Drama",
    subtitle: "Leading Role Auditions (3 Talent)",
    type: "audition",
    completed: false,
  },
  {
    id: "2",
    time: "1:30 PM",
    title: "Meeting: Jazz Productions",
    subtitle: "Contract Review for Ali",
    type: "meeting",
    completed: false,
  },
  {
    id: "3",
    time: "5:00 PM",
    title: "Invoice Due",
    subtitle: "Coke Studio Season 15",
    type: "deadline",
    completed: false,
  },
];

export const taskService = {
  async getDailyTasks(): Promise<DashboardTask[]> {
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return MOCK_TASKS;

    try {
      const { data, error } = await supabase
        .from("agency_tasks")
        .select("*")
        .eq("agent_id", user.id)
        .order("time_sort_key", { ascending: true }) // Assuming we might add a sort key, or just use created_at
        .limit(20);

      if (error || !data || data.length === 0) {
        // If table doesn't exist or empty, return mock
        return MOCK_TASKS;
      }

      return data.map(
        (item: {
          id: string;
          title: string;
          subtitle?: string;
          due_time?: string;
          task_type: string;
          completed: boolean;
        }) => ({
          id: item.id,
          title: item.title,
          subtitle: item.subtitle || "",
          time: item.due_time || "All Day",
          type: item.task_type as "meeting" | "audition" | "deadline",
          completed: item.completed,
        })
      );
    } catch (e) {
      logger.error("Error fetching daily tasks", e, "taskService");
      return MOCK_TASKS;
    }
  },

  async toggleTask(id: string, currentStatus: boolean): Promise<void> {
    await supabase
      .from("agency_tasks")
      .update({ completed: !currentStatus })
      .eq("id", id);
  },
};
