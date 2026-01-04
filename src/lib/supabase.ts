import { createClient } from "@supabase/supabase-js";

const supabaseUrl =
  import.meta.env.VITE_SUPABASE_URL ||
  "https://eibpggemygcaodazgfuk.supabase.co";
const supabaseAnonKey =
  import.meta.env.VITE_SUPABASE_ANON_KEY ||
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVpYnBnZ2VteWdjYW9kYXpnZnVrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjYwODEwNjMsImV4cCI6MjA4MTY1NzA2M30._GVCRa0VwIS-Y9078X4f2xNPyHh90xHZ9M4jBF-fHsI";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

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
          is_verified: boolean;
          streak_count: number;
          last_activity_date: string | null;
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
      contracts: {
        Row: {
          id: string;
          project_id: string | null;
          producer_id: string;
          talent_id: string;
          title: string;
          content: string;
          status: "draft" | "sent" | "signed" | "cancelled";
          producer_signed_at: string | null;
          talent_signed_at: string | null;
          amount: number | null;
          currency: string;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<
          Database["public"]["Tables"]["contracts"]["Row"],
          "created_at" | "updated_at"
        >;
        Update: Partial<Database["public"]["Tables"]["contracts"]["Insert"]>;
      };
      notifications: {
        Row: {
          id: string;
          user_id: string;
          title: string;
          message: string;
          type: string;
          read: boolean;
          link: string | null;
          created_at: string;
        };
        Insert: Omit<
          Database["public"]["Tables"]["notifications"]["Row"],
          "id" | "created_at"
        >;
        Update: Partial<
          Database["public"]["Tables"]["notifications"]["Insert"]
        >;
      };

      conversations: {
        Row: {
          id: string;
          title: string | null;
          project_id: string | null;
          created_at: string;
          updated_at: string;
        };
      };
      conversation_participants: {
        Row: {
          id: string;
          conversation_id: string;
          user_id: string;
          last_read_at: string | null;
          joined_at: string;
        };
      };
      messages: {
        Row: {
          id: string;
          conversation_id: string;
          sender_id: string;
          content: string;
          attachments: Json;
          is_read: boolean;
          created_at: string;
        };
      };
      community_posts: {
        Row: {
          id: string;
          author_id: string;
          content: string;
          image_url: string | null;
          type: "update" | "urgent" | "workshop" | "showcase";
          location: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<
          Database["public"]["Tables"]["community_posts"]["Row"],
          "id" | "created_at" | "updated_at"
        >;
      };
      community_post_likes: {
        Row: {
          id: string;
          post_id: string;
          user_id: string;
          created_at: string;
        };
        Insert: Omit<
          Database["public"]["Tables"]["community_post_likes"]["Row"],
          "id" | "created_at"
        >;
      };
      community_post_comments: {
        Row: {
          id: string;
          post_id: string;
          author_id: string;
          content: string;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<
          Database["public"]["Tables"]["community_post_comments"]["Row"],
          "id" | "created_at" | "updated_at"
        >;
      };
      application_logs: {
        Row: {
          id: string;
          level: "debug" | "info" | "warn" | "error";
          message: string;
          timestamp: string;
          data: Json | null;
          context: string | null;
          created_at: string;
        };
        Insert: Omit<
          Database["public"]["Tables"]["application_logs"]["Row"],
          "id" | "created_at"
        >;
      };
    };
  };
};
