import { supabase, Database } from "../lib/supabase";
import { logger } from "../lib/logger";
import { profileAI } from "../lib/ai/profileAI";

type CastingCall = Database["public"]["Tables"]["casting_calls"]["Row"];
type TalentProfile = Database["public"]["Tables"]["talent_profiles"]["Row"];

export interface EnrichedTalentProfile extends TalentProfile {
  profiles: {
    city: string | null;
    full_name: string;
    avatar_url: string | null;
  } | null;
}

export const matchingService = {
  /**
   * Get personalized casting call recommendations for a talent
   * based on their skills, category, and location.
   * @param {string} userId - The ID of the talent.
   * @returns {Promise<CastingCall[]>} List of recommended casting calls ordered by match score.
   */
  async getRecommendedOpportunities(userId: string): Promise<CastingCall[]> {
    try {
      // 1. Fetch talent profile with user city
      const { data: profileData, error: profileError } = await supabase
        .from("talent_profiles")
        .select("*, profiles!inner(city)")
        .eq("user_id", userId)
        .single();

      if (profileError || !profileData) {
        logger.warn(
          "No talent profile found for recommendation",
          { userId },
          "matchingService"
        );
        return [];
      }

      const profile = profileData as unknown as EnrichedTalentProfile;
      const userCity = profile.profiles?.city;

      // 2. Fetch open casting calls
      const { data: calls, error: callsError } = await supabase
        .from("casting_calls")
        .select("*, production_houses(company_name)")
        .eq("status", "open")
        .order("created_at", { ascending: false })
        .limit(50);

      if (callsError) throw callsError;

      // 3. Fetch recent behavior (analytics)
      const { data: searchEvents } = await supabase
        .from("analytics_events")
        .select("metadata")
        .eq("user_id", userId)
        .or(
          "event_type.eq.smart_search_performed,event_type.eq.search_performed"
        )
        .order("created_at", { ascending: false })
        .limit(10);

      const behavioralKeywords = (searchEvents || [])
        .map((e) => (e.metadata as Record<string, unknown>)?.query)
        .filter((q): q is string => typeof q === "string" && q.length > 0);

      // 4. Scoring algorithm
      const scoredCalls = calls.map((call) => {
        let score = 0;

        // Category Match
        if (
          call.project_type &&
          profile.category &&
          (call.project_type
            .toLowerCase()
            .includes(profile.category.toLowerCase()) ||
            profile.category
              .toLowerCase()
              .includes(call.project_type.toLowerCase()))
        ) {
          score += 10;
        }

        // Requirements Match (Skills)
        if (
          call.requirements &&
          profile.skills &&
          Array.isArray(call.requirements) &&
          Array.isArray(profile.skills)
        ) {
          const matches = (call.requirements as string[]).filter(
            (req: string) =>
              (profile.skills as string[]).some(
                (skill: string) =>
                  skill.toLowerCase().includes(req.toLowerCase()) ||
                  req.toLowerCase().includes(skill.toLowerCase())
              )
          );
          score += matches.length * 5;
        }

        // Behavioral Match (Analytics keywords)
        if (behavioralKeywords.length > 0) {
          const matches = behavioralKeywords.filter(
            (keyword) =>
              call.title.toLowerCase().includes(keyword.toLowerCase()) ||
              call.description?.toLowerCase().includes(keyword.toLowerCase())
          );
          score += matches.length * 7; // Strong weight for recent intent
        }

        // Location Match
        if (
          call.location &&
          userCity &&
          call.location.toLowerCase().includes(userCity.toLowerCase())
        ) {
          score += 8;
        }

        // Recency boost
        const daysOld =
          (new Date().getTime() - new Date(call.created_at).getTime()) /
          (1000 * 3600 * 24);
        if (daysOld < 3) score += 3;

        return { call, score };
      });

      // Filter and sort
      return scoredCalls
        .filter((item) => item.score > 0)
        .sort((a, b) => b.score - a.score)
        .map((item) => item.call);
    } catch (error) {
      logger.error(
        "Error getting recommended opportunities",
        error,
        "matchingService"
      );
      return [];
    }
  },

  /**
   * Get recommended talent for a specific casting call
   * based on requirements and location.
   * @param {string} castingCallId - The ID of the casting call.
   * @returns {Promise<EnrichedTalentProfile[]>} List of recommended talent profiles ordered by match score.
   */
  async getRecommendedTalent(
    castingCallId: string
  ): Promise<EnrichedTalentProfile[]> {
    try {
      // 1. Fetch casting call
      const { data: call, error: callError } = await supabase
        .from("casting_calls")
        .select("*")
        .eq("id", castingCallId)
        .single();

      if (callError || !call)
        throw callError || new Error("Casting call not found");

      // 2. Fetch talent profiles
      // Start with a base query
      let query = supabase
        .from("talent_profiles")
        .select("*, profiles!inner(city, full_name, avatar_url)");

      // If we have requirements, try to filter leveraging Postgres array overlap if possible
      if (
        call.requirements &&
        Array.isArray(call.requirements) &&
        call.requirements.length > 0
      ) {
        // Note: Supabase .overlaps works for array columns
        query = query.overlaps("skills", call.requirements);
      }

      const { data: talents, error: talentError } = await query.limit(50);

      if (talentError) throw talentError;

      // 3. Additional In-Memory Scoring/Sorting
      const scoredTalent = (talents as unknown as EnrichedTalentProfile[]).map(
        (talent: EnrichedTalentProfile) => {
          let score = 0;
          const talentCity = talent.profiles?.city;

          if (
            call.location &&
            talentCity &&
            call.location.toLowerCase().includes(talentCity.toLowerCase())
          ) {
            score += 10;
          }

          if (talent.available) score += 5;
          if (talent.featured) score += 5;

          // Detailed skills match count
          if (call.requirements && talent.skills) {
            const count = talent.skills.filter((s: string) =>
              call.requirements?.some(
                (req: string) => req.toLowerCase() === s.toLowerCase()
              )
            ).length;
            score += count * 2;
          }

          return { talent, score };
        }
      );

      return scoredTalent
        .sort((a, b) => b.score - a.score)
        .map((item) => item.talent);
    } catch (error) {
      logger.error(
        "Error getting recommended talent",
        error,
        "matchingService"
      );
      return [];
    }
  },

  /**
   * Search for opportunities using natural language queries powered by AI.
   * Uses profileAI to parse the query into structured filters.
   * @param {string} query - The natural language search query.
   * @returns {Promise<CastingCall[]>} List of matching casting calls.
   */
  async searchOpportunitiesWithSmartQuery(
    query: string
  ): Promise<CastingCall[]> {
    try {
      if (!query || query.trim().length === 0) return [];

      // 1. Parse natural language query
      const filters = await profileAI.parseSearchQuery(query);
      logger.info("Parsed search query", { query, filters }, "matchingService");

      // 2. Build Supabase query
      let dbQuery = supabase
        .from("casting_calls")
        .select("*, production_houses(company_name)")
        .eq("status", "open");

      // Apply location filter if found
      if (filters.location) {
        dbQuery = dbQuery.ilike("location", `%${filters.location}%`);
      }

      // Apply keywords/role to text fields
      const searchTerms = [...(filters.keywords || []), filters.role].filter(
        (t): t is string => !!t
      );

      if (searchTerms.length > 0) {
        // Construct an OR filter for title and project_type
        // Note: For production, we should use Full Text Search (search_vector)
        // syntax: column.ilike.val,column2.ilike.val
        const conditions = searchTerms
          .map((term) => `title.ilike.%${term}%,project_type.ilike.%${term}%`)
          .join(",");

        dbQuery = dbQuery.or(conditions);
      }

      // Apply budget (if relevant)
      // Note: casting_calls might not have a numeric budget column standardized yet
      // so skipping for now to avoid errors.

      const { data, error } = await dbQuery.limit(50);

      if (error) throw error;
      return data || [];
    } catch (error) {
      logger.error("Smart search failed", error, "matchingService");
      // Fallback to simple title search
      const { data } = await supabase
        .from("casting_calls")
        .select("*, production_houses(company_name)")
        .ilike("title", `%${query}%`)
        .limit(20);
      return data || [];
    }
  },
};
