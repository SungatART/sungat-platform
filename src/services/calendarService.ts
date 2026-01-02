import { supabase } from "../lib/supabase";
import { logger } from "../lib/logger";
import { CalendarEvent } from "../components/Calendar";

/**
 * Calendar Service
 * Manages schedule events, auditions, meetings, and availability
 * Integrates data from agency_tasks and bookings tables
 */
export const calendarService = {
  /**
   * Fetches all schedule items for a user
   */
  async getEvents(userId: string): Promise<CalendarEvent[]> {
    try {
      // 1. Fetch from agency_tasks
      const { data: tasks, error: tasksError } = await supabase
        .from("agency_tasks")
        .select("*")
        .eq("agent_id", userId);

      if (tasksError) throw tasksError;

      // 2. Fetch from bookings (as either talent or client)
      const { data: rawBookings, error: bookingsError } = await supabase
        .from("bookings")
        .select(
          `
          *,
          talent:talent_id(profiles(full_name)),
          client:client_id(profiles(full_name))
        `
        )
        .or(`client_id.eq.${userId},talent_id.eq.${userId}`);

      if (bookingsError) throw bookingsError;

      // Type the joined response
      type JoinedBooking = (typeof rawBookings)[0] & {
        talent: { profiles: { full_name: string } } | null;
        client: { profiles: { full_name: string } } | null;
      };

      const bookings = rawBookings as unknown as JoinedBooking[];

      // 3. Map and Merge
      const mappedTasks: CalendarEvent[] = (tasks || []).map((t) => ({
        id: t.id,
        title: t.title,
        date: new Date(t.due_time || new Date()),
        startTime: this.formatTime(new Date(t.due_time || new Date())),
        endTime: this.formatTime(
          new Date(new Date(t.due_time || new Date()).getTime() + 3600000)
        ), // Default 1hr
        type: (t.task_type as CalendarEvent["type"]) || "meeting",
        status: t.completed ? "confirmed" : "pending",
      }));

      const mappedBookings: CalendarEvent[] = bookings.map((b) => {
        // Safe access helper
        const getFullName = (
          relation: {
            profiles: { full_name: string } | { full_name: string }[] | null;
          } | null
        ) =>
          // @ts-expect-error - Supabase join types are complex
          relation?.profiles?.full_name || relation?.profiles?.[0]?.full_name;

        return {
          id: b.id,
          title: `Booking: ${b.notes || "Production"}`,
          date: new Date(b.start_date),
          startTime: this.formatTime(new Date(b.start_date)),
          endTime: this.formatTime(new Date(b.end_date)),
          type: b.talent_id ? "shoot" : "meeting",
          status:
            b.status === "confirmed"
              ? "confirmed"
              : b.status === "pending"
              ? "pending"
              : "cancelled",
          location: "Studio", // Default
          participants: [getFullName(b.talent), getFullName(b.client)].filter(
            Boolean
          ) as string[],
        };
      });

      return [...mappedTasks, ...mappedBookings].sort(
        (a, b) => a.date.getTime() - b.date.getTime()
      );
    } catch (error) {
      logger.error("Failed to fetch calendar events", error, "calendarService");
      return [];
    }
  },

  /**
   * Adds a new event to the schedule
   */
  async addEvent(
    userId: string,
    event: Omit<CalendarEvent, "id">
  ): Promise<CalendarEvent | null> {
    try {
      const dueTime = new Date(event.date);
      const [hours, minutes] = event.startTime.split(":").map(Number);
      dueTime.setHours(hours, minutes);

      const { data, error } = await supabase
        .from("agency_tasks")
        .insert({
          agent_id: userId,
          title: event.title,
          due_time: dueTime.toISOString(),
          task_type: event.type === "availability" ? "meeting" : event.type, // Map compatibility
          completed: false,
          time_sort_key: dueTime.getTime(),
        })
        .select()
        .single();

      if (error) throw error;

      return {
        ...event,
        id: data.id,
        date: new Date(data.due_time),
      };
    } catch (error) {
      logger.error("Failed to add calendar event", error, "calendarService");
      return null;
    }
  },

  /**
   * Deletes an event from the schedule
   */
  async deleteEvent(eventId: string): Promise<boolean> {
    try {
      const { error } = await supabase
        .from("agency_tasks")
        .delete()
        .eq("id", eventId);

      if (error) throw error;
      return true;
    } catch (error) {
      logger.error("Failed to delete event", error, "calendarService");
      return false;
    }
  },

  /**
   * Updates an existing event in the schedule
   */
  async updateEvent(
    eventId: string,
    event: Partial<CalendarEvent>
  ): Promise<boolean> {
    try {
      // Build updates object for database
      const updates: Record<string, string | number> = {};

      if (event.title) updates.title = event.title;
      if (event.date && event.startTime) {
        const dueTime = new Date(event.date);
        const [hours, minutes] = event.startTime.split(":").map(Number);
        dueTime.setHours(hours, minutes);
        updates.due_time = dueTime.toISOString();
        updates.time_sort_key = dueTime.getTime();
      }
      if (event.type) {
        updates.task_type =
          event.type === "availability" ? "meeting" : event.type;
      }

      const { error } = await supabase
        .from("agency_tasks")
        .update(updates)
        .eq("id", eventId);

      if (error) throw error;
      return true;
    } catch (error) {
      logger.error("Failed to update event", error, "calendarService");
      return false;
    }
  },
  async checkConflict(
    userId: string,
    date: Date,
    startTime: string,
    endTime: string
  ): Promise<CalendarEvent | null> {
    const events = await this.getEvents(userId);
    const newStart = this.parseTimeToDate(date, startTime);
    const newEnd = this.parseTimeToDate(date, endTime);

    for (const event of events) {
      const eventStart = this.parseTimeToDate(event.date, event.startTime);
      const eventEnd = this.parseTimeToDate(event.date, event.endTime);

      // Overlap logic: (StartA < EndB) and (EndA > StartB)
      if (newStart < eventEnd && newEnd > eventStart) {
        return event;
      }
    }
    return null;
  },

  /**
   * Helper: Parse Time String to Date object
   */
  parseTimeToDate(date: Date, timeStr: string): Date {
    const d = new Date(date);
    const [hours, minutes] = timeStr.split(":").map(Number);
    d.setHours(hours, minutes, 0, 0);
    return d;
  },

  /**
   * Helper: Format Date to HH:MM
   */
  formatTime(date: Date): string {
    return date.toLocaleTimeString("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
  },
};
