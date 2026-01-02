import { CastingCall, Application } from "../types";
import { supabase } from "../config/supabase";
import { logger } from "../utils/logger";

const MOCK_OPPORTUNITIES: CastingCall[] = [
  {
    id: "1",
    title: "Lead Female Actor",
    productionCompany: "Hum TV Productions",
    type: "Drama Series",
    description:
      "Looking for a strong female lead for an upcoming period drama.",
    requirements: ["Urdu fluency", "Previous experience"],
    location: "Karachi",
    deadline: "2025-12-30",
    compensation: "PKR 150,000 / Episode",
    status: "open",
    postedDate: "2025-10-15",
  },
  {
    id: "2",
    title: "DOP for Feature Film",
    productionCompany: "See Prime",
    type: "Feature Film",
    description:
      "Professional Director of Photography needed for a month-long shoot.",
    requirements: ["High-end gear experience", "VFX knowledge"],
    location: "Lahore",
    deadline: "2025-11-20",
    compensation: "Negotiable",
    status: "open",
    postedDate: "2025-10-10",
  },
  {
    id: "3",
    title: "Fashion Models for Winter Collection",
    productionCompany: "Khaadi Productions",
    type: "Commercial Shoot",
    description: "Models needed for billboard and social media campaign.",
    requirements: ["Min height 5'6\"", "Vibrant look"],
    location: "Islamabad",
    deadline: "2025-11-05",
    compensation: "PKR 50,000 / Day",
    status: "closed",
    postedDate: "2025-09-25",
  },
];

export const opportunityService = {
  async getAll(): Promise<CastingCall[]> {
    try {
      const { data, error } = await supabase
        .from("casting_calls")
        .select(
          `
          *,
          production:production_house_id (
            company_name
          )
        `
        )
        .order("created_at", { ascending: false });

      if (error || !data || data.length === 0) {
        // Fallback to mock data if no real data found or error occurs
        logger.warn(
          "Using mock opportunities due to error or empty data",
          error?.message || "No data",
          "opportunityService"
        );
        return MOCK_OPPORTUNITIES;
      }

      return data.map(
        (item: {
          id: string;
          title: string;
          production?: { company_name: string };
          production_company_name?: string;
          project_type?: string;
          description?: string;
          requirements?: string[];
          location?: string;
          deadline?: string;
          compensation?: string;
          status?: string;
          created_at?: string;
        }) => ({
          id: item.id,
          title: item.title,
          productionCompany:
            item.production?.company_name ||
            item.production_company_name ||
            "Unknown Production",
          type: item.project_type || "Project",
          description: item.description || "",
          requirements: item.requirements || [],
          location: item.location || "Pakistan",
          deadline: item.deadline || new Date().toISOString().split("T")[0],
          compensation: item.compensation || "Paid",
          status: (item.status as "open" | "closed") || "open",
          postedDate: item.created_at
            ? item.created_at.split("T")[0]
            : new Date().toISOString().split("T")[0],
        })
      );
    } catch (error) {
      logger.error("Error fetching opportunities", error, "opportunityService");
      return MOCK_OPPORTUNITIES;
    }
  },

  async getById(id: string): Promise<CastingCall | null> {
    try {
      const { data, error } = await supabase
        .from("casting_calls")
        .select(
          `
          *,
          production:production_house_id (
            company_name
          )
        `
        )
        .eq("id", id)
        .single();

      if (error || !data) {
        return MOCK_OPPORTUNITIES.find((o) => o.id === id) || null;
      }

      return {
        id: data.id,
        title: data.title,
        productionCompany:
          data.production?.company_name ||
          data.production_company_name ||
          "Unknown Production",
        type: data.project_type || "Project",
        description: data.description || "",
        requirements: data.requirements || [],
        location: data.location || "Pakistan",
        deadline: data.deadline || new Date().toISOString().split("T")[0],
        compensation: data.compensation || "Paid",
        status: data.status || "open",
        postedDate: data.created_at
          ? data.created_at.split("T")[0]
          : new Date().toISOString().split("T")[0],
        producerId: data.producer_id,
      };
    } catch (error) {
      logger.error(
        "Error fetching opportunity by id",
        error,
        "opportunityService"
      );
      return MOCK_OPPORTUNITIES.find((o) => o.id === id) || null;
    }
  },

  async getFeatured(): Promise<CastingCall[]> {
    const all = await this.getAll();
    return all.filter((o) => o.status === "open").slice(0, 5);
  },

  async applyToCastingCall(
    castingCallId: string,
    note?: string
  ): Promise<void> {
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) throw new Error("Not authenticated");

      const { error } = await supabase.from("applications").insert({
        casting_call_id: castingCallId,
        applicant_id: user.id,
        note: note,
        status: "pending",
      });

      if (error) {
        if (error.code === "23505") {
          throw new Error("You have already applied for this casting call.");
        }
        throw error;
      }
    } catch (error) {
      logger.error(
        "Error applying for casting call",
        error,
        "opportunityService"
      );
      throw error;
    }
  },

  async getMyApplications(): Promise<Application[]> {
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) return [];

      const { data, error } = await supabase
        .from("applications")
        .select(
          `
          *,
          casting_call:casting_call_id (
            title,
            production_company_name,
            production:production_house_id (
              company_name
            )
          )
        `
        )
        .eq("applicant_id", user.id)
        .order("created_at", { ascending: false });

      if (error || !data) {
        logger.warn("Error fetching applications", error, "opportunityService");
        return [];
      }

      return data.map((item) => {
        const castItem = item as {
          id: string;
          casting_call_id: string;
          applicant_id: string;
          status: string;
          note: string | null;
          created_at: string;
          updated_at: string;
          casting_call?: {
            title: string;
            production_company_name?: string;
            production?: { company_name: string };
          };
        };
        return {
          id: castItem.id,
          casting_call_id: castItem.casting_call_id,
          applicant_id: castItem.applicant_id,
          status: castItem.status as
            | "pending"
            | "reviewed"
            | "shortlisted"
            | "rejected"
            | "hired",
          note: castItem.note || undefined,
          created_at: castItem.created_at,
          updated_at: castItem.updated_at,
          casting_call_title: castItem.casting_call?.title || "Unknown Project",
          production_company:
            castItem.casting_call?.production?.company_name ||
            castItem.casting_call?.production_company_name ||
            "Unknown Production",
        };
      });
    } catch (error) {
      logger.error(
        "Error fetching my applications",
        error,
        "opportunityService"
      );
      return [];
    }
  },
};
