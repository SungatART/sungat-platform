import { createClient } from "@supabase/supabase-js";

const supabaseUrl =
  import.meta.env.VITE_SUPABASE_URL ||
  "https://vmldjoeqmgszaafcnzjn.supabase.co";
const supabaseAnonKey =
  import.meta.env.VITE_SUPABASE_ANON_KEY ||
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZtbGRqb2VxbWdzemFhZmNuempuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjUxNzA1NjUsImV4cCI6MjA4MDc0NjU2NX0.RGeja9fy3wLM9UvupvFvln9iQTFspned2FOvsbR3SEg";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          role:
            | "client"
            | "talent"
            | "production_house"
            | "location_provider"
            | "admin";
          full_name: string;
          phone: string | null;
          city: string | null;
          bio: string | null;
          avatar_url: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<
          Database["public"]["Tables"]["profiles"]["Row"],
          "created_at" | "updated_at"
        >;
        Update: Partial<Database["public"]["Tables"]["profiles"]["Insert"]>;
      };
      talent_profiles: {
        Row: {
          id: string;
          user_id: string;
          category:
            | "actor"
            | "model"
            | "musician"
            | "dancer"
            | "voice_artist"
            | "influencer"
            | "other";
          skills: string[];
          experience_years: number;
          height_cm: number | null;
          weight_kg: number | null;
          age: number | null;
          languages: string[];
          portfolio_images: string[];
          demo_reel_url: string | null;
          social_media: Record<string, string>;
          hourly_rate: number | null;
          daily_rate: number | null;
          available: boolean;
          featured: boolean;
          created_at: string;
          updated_at: string;
        };
      };
      locations: {
        Row: {
          id: string;
          user_id: string;
          name: string;
          description: string | null;
          address: string;
          city: string;
          location_type: string;
          amenities: string[];
          capacity: number | null;
          area_sqft: number | null;
          hourly_rate: number | null;
          daily_rate: number | null;
          images: string[];
          available: boolean;
          featured: boolean;
          created_at: string;
          updated_at: string;
        };
      };
      location_packages: {
        Row: {
          id: string;
          location_id: string;
          name: string;
          description: string | null;
          included_services: string[];
          duration_hours: number;
          price: number;
          available: boolean;
          created_at: string;
          updated_at: string;
        };
      };
      production_houses: {
        Row: {
          id: string;
          user_id: string;
          company_name: string;
          description: string | null;
          services_offered: string[];
          past_projects: Array<{ name: string; year: string; role: string }>;
          website: string | null;
          address: string | null;
          logo_url: string | null;
          images: string[];
          verified: boolean;
          created_at: string;
          updated_at: string;
        };
      };
      bookings: {
        Row: {
          id: string;
          client_id: string;
          talent_id: string | null;
          location_id: string | null;
          package_id: string | null;
          start_date: string;
          end_date: string;
          status:
            | "pending"
            | "confirmed"
            | "rejected"
            | "completed"
            | "cancelled";
          message: string | null;
          budget: number | null;
          notes: string | null;
          created_at: string;
          updated_at: string;
        };
      };
      casting_calls: {
        Row: {
          id: string;
          producer_id: string;
          production_house_id: string | null;
          title: string;
          project_type: string;
          description: string | null;
          requirements: string[] | null;
          location: string | null;
          deadline: string | null;
          compensation: string | null;
          status: "open" | "closed" | "cancelled";
          created_at: string;
          updated_at: string;
        };
      };
      applications: {
        Row: {
          id: string;
          casting_call_id: string;
          applicant_id: string;
          status: "pending" | "reviewed" | "shortlisted" | "rejected" | "hired";
          note: string | null;
          created_at: string;
          updated_at: string;
        };
      };
      agency_tasks: {
        Row: {
          id: string;
          agent_id: string;
          title: string;
          subtitle: string | null;
          due_time: string | null;
          task_type: "meeting" | "audition" | "deadline" | null;
          completed: boolean;
          time_sort_key: number;
          created_at: string;
        };
      };
      notifications: {
        Row: {
          id: string;
          user_id: string;
          title: string;
          content: string;
          type: string;
          is_read: boolean;
          link: string | null;
          created_at: string;
        };
      };
    };
  };
};
