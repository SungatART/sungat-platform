import { TalentProfile } from "../types";
import { supabase } from "../config/supabase";
import { logger } from "../utils/logger";

// Mock data as fallback for development
const MOCK_TALENT: TalentProfile[] = [
  {
    id: "1",
    name: "Ayesha Khan",
    category: "Actor",
    location: "Karachi",
    bio: "Professional actor with 5+ years of experience in TV and Film.",
    skills: ["Acting", "Urdu", "English", "Driving"],
    experience: "Lead roles in major TV series.",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600",
    portfolio: [
      "https://images.unsplash.com/photo-1611162616475-46b635cb6868?w=400",
      "https://images.unsplash.com/photo-1542909168-82c3e7fdca5c?w=400",
    ],
    verified: true,
    rating: 4.8,
    reviewCount: 12,
  },
];

export const talentService = {
  async getAll(): Promise<TalentProfile[]> {
    try {
      const { data, error } = await supabase
        .from("talent_profiles")
        .select(
          `
          id,
          category,
          skills,
          experience_years,
          portfolio_images,
          profiles:user_id (
            full_name,
            avatar_url,
            city,
            bio
          )
        `
        )
        .limit(10);

      if (error || !data || data.length === 0) {
        logger.warn(
          "Supabase fetch error or empty, using mock data",
          error,
          "talentService"
        );
        return MOCK_TALENT;
      }

      return data.map((item: Record<string, unknown>) => {
        const profileData = item.profiles as
          | Record<string, unknown>
          | Record<string, unknown>[];
        const profile = Array.isArray(profileData)
          ? profileData[0]
          : profileData;
        return {
          id: item.id as string,
          name: (profile?.full_name as string) || "Unknown Artist",
          category: (item.category as string) || "Artist",
          location: (profile?.city as string) || "Pakistan",
          bio: (profile?.bio as string) || "",
          skills: (item.skills as string[]) || [],
          experience: `${
            (item.experience_years as number) || 0
          } years experience`,
          avatar:
            (profile?.avatar_url as string) ||
            "https://ui-avatars.com/api/?name=" +
              ((profile?.full_name as string) || "Artist"),
          portfolio: (item.portfolio_images as string[]) || [],
          verified: true,
          rating: 4.8,
          reviewCount: 15,
        };
      });
    } catch (error) {
      logger.error("Error fetching talent", error, "talentService");
      return MOCK_TALENT;
    }
  },

  async getById(id: string): Promise<TalentProfile | null> {
    try {
      const { data, error } = await supabase
        .from("talent_profiles")
        .select(
          `
          id,
          category,
          skills,
          experience_years,
          portfolio_images,
          profiles:user_id (
            full_name,
            avatar_url,
            city,
            bio
          )
        `
        )
        .eq("id", id)
        .single();

      if (error || !data) {
        return MOCK_TALENT.find((t) => t.id === id) || null;
      }

      const profile = Array.isArray(data.profiles)
        ? data.profiles[0]
        : data.profiles;

      return {
        id: data.id,
        name: profile?.full_name || "Unknown Artist",
        category: data.category || "Artist",
        location: profile?.city || "Pakistan",
        bio: profile?.bio || "",
        skills: data.skills || [],
        experience: `${data.experience_years || 0} years experience`,
        avatar:
          profile?.avatar_url ||
          "https://ui-avatars.com/api/?name=" +
            (profile?.full_name || "Artist"),
        portfolio: data.portfolio_images || [],
        verified: true,
        rating: 4.8,
        reviewCount: 15,
      };
    } catch (e) {
      logger.error("Error fetching talent by id", e, "talentService");
      return null;
    }
  },

  async getByUserId(userId: string): Promise<TalentProfile | null> {
    try {
      const { data, error } = await supabase
        .from("talent_profiles")
        .select(
          `
          id,
          category,
          skills,
          experience_years,
          portfolio_images,
          profiles:user_id (
            full_name,
            avatar_url,
            city,
            bio
          )
        `
        )
        .eq("user_id", userId)
        .maybeSingle();

      if (error || !data) return null;

      const profile = Array.isArray(data.profiles)
        ? data.profiles[0]
        : data.profiles;

      return {
        id: data.id,
        name: profile?.full_name || "Unknown Artist",
        category: data.category || "Artist",
        location: profile?.city || "Pakistan",
        bio: profile?.bio || "",
        skills: data.skills || [],
        experience: `${data.experience_years || 0} years experience`,
        avatar:
          profile?.avatar_url ||
          "https://ui-avatars.com/api/?name=" +
            (profile?.full_name || "Artist"),
        portfolio: data.portfolio_images || [],
        verified: true,
        rating: 4.8,
        reviewCount: 15,
      };
    } catch (e) {
      logger.error("Error fetching talent by user id", e, "talentService");
      return null;
    }
  },

  async search(query: string): Promise<TalentProfile[]> {
    // For now, keep mock search or implement basic text search
    const all = await this.getAll();
    const lowercaseQuery = query.toLowerCase();
    return all.filter(
      (t) =>
        t.name.toLowerCase().includes(lowercaseQuery) ||
        t.category.toLowerCase().includes(lowercaseQuery) ||
        t.location.toLowerCase().includes(lowercaseQuery)
    );
  },

  async getMyRoster(): Promise<TalentProfile[]> {
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) return MOCK_TALENT;

      const { data, error } = await supabase
        .from("talent_profiles")
        .select(
          `
          id,
          category,
          skills,
          experience_years,
          portfolio_images,
          manager_id,
          shadow_name,
          shadow_city,
          shadow_bio,
          profiles:user_id (
            full_name,
            avatar_url,
            city,
            bio
          )
        `
        )
        .eq("manager_id", user.id);

      if (error || !data) {
        logger.warn("Roster fetch error", error, "talentService");
        return [];
      }

      return data.map(
        (item: {
          id: string;
          category: string;
          skills: string[];
          experience_years?: string;
          portfolio_images: string[];
          shadow_name?: string;
          shadow_city?: string;
          shadow_bio?: string;
          rating?: number;
          review_count?: number;
          profiles:
            | {
                full_name: string;
                avatar_url: string;
                city: string;
                bio: string;
              }
            | {
                full_name: string;
                avatar_url: string;
                city: string;
                bio: string;
              }[]
            | null;
        }) => {
          const profile = Array.isArray(item.profiles)
            ? item.profiles[0]
            : item.profiles;

          // Use shadow fields if profile is null (Managed Talent)
          return {
            id: item.id,
            name: profile?.full_name || item.shadow_name || "New Recruit",
            category: item.category || "Artist",
            location: profile?.city || item.shadow_city || "Pakistan",
            bio: profile?.bio || item.shadow_bio || "",
            skills: item.skills || [],
            experience: `${item.experience_years || 0} years`,
            avatar:
              profile?.avatar_url ||
              "https://ui-avatars.com/api/?name=" +
                (profile?.full_name || item.shadow_name || "Talent"),
            portfolio: item.portfolio_images || [],
            verified: !!profile, // Verified if linked to real user
            rating: item.rating || 0,
            reviewCount: item.review_count || 0,
          };
        }
      );
    } catch (error) {
      logger.error("Error fetching roster", error, "talentService");
      return [];
    }
  },

  async create(talentData: {
    full_name: string;
    category: string;
    location: string;
    bio: string;
  }): Promise<void> {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) throw new Error("Not authenticated");

    const { error } = await supabase.from("talent_profiles").insert({
      manager_id: user.id,
      category: talentData.category,
      shadow_name: talentData.full_name,
      shadow_city: talentData.location,
      shadow_bio: talentData.bio,
      user_id: null, // Explicitly null for shadow profile
    });

    if (error) throw error;
  },
};
