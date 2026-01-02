/* eslint-disable @typescript-eslint/no-explicit-any */
import { describe, it, expect, vi, beforeEach } from "vitest";
import { matchingService } from "../matchingService";
import { supabase } from "../../lib/supabase";
import { logger } from "../../lib/logger";
import { profileAI } from "../../lib/ai/profileAI";

// Mock dependencies
vi.mock("../../lib/supabase", () => ({
  supabase: {
    from: vi.fn(),
  },
  Database: {},
}));

vi.mock("../../lib/logger", () => ({
  logger: {
    warn: vi.fn(),
    error: vi.fn(),
    info: vi.fn(),
  },
}));

vi.mock("../../lib/ai/profileAI", () => ({
  profileAI: {
    parseSearchQuery: vi.fn(),
  },
}));

// Helper to create a chainable mock object
const createSupabaseMock = () => {
  const mock = {
    select: vi.fn().mockReturnThis(),
    eq: vi.fn().mockReturnThis(),
    single: vi.fn().mockReturnThis(),
    order: vi.fn().mockReturnThis(),
    limit: vi.fn().mockReturnThis(),
    or: vi.fn().mockReturnThis(),
    overlaps: vi.fn().mockReturnThis(),
    ilike: vi.fn().mockReturnThis(),
    maybeSingle: vi.fn().mockReturnThis(),
  };
  return mock;
};

describe("matchingService", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("getRecommendedOpportunities", () => {
    it("should return empty list if profile not found", async () => {
      const mockChain = createSupabaseMock();
      mockChain.single.mockResolvedValue({ data: null, error: "Not found" });
      vi.mocked(supabase.from).mockReturnValue(mockChain as any);

      const result = await matchingService.getRecommendedOpportunities(
        "user-1"
      );

      expect(supabase.from).toHaveBeenCalledWith("talent_profiles");
      expect(logger.warn).toHaveBeenCalledWith(
        "No talent profile found for recommendation",
        { userId: "user-1" },
        "matchingService"
      );
      expect(result).toEqual([]);
    });

    it("should return recommended opportunities", async () => {
      // Mock Profile Fetch
      const mockProfile = {
        category: "Actor",
        skills: ["Acting", "Singing"],
        profiles: { city: "Karachi" },
      };
      const profileChain = createSupabaseMock();
      profileChain.single.mockResolvedValue({ data: mockProfile, error: null });

      // Mock Calls Fetch
      const mockCalls = [
        {
          id: "1",
          title: "Matching Call",
          project_type: "Actor",
          requirements: ["Acting"],
          location: "Karachi",
          created_at: new Date().toISOString(),
          production_houses: { company_name: "Prod" },
        },
        {
          id: "2",
          title: "Unmatching Call",
          project_type: "Model",
          requirements: ["Dancing"],
          location: "Lahore",
          created_at: "2020-01-01",
          production_houses: { company_name: "Prod" },
        },
      ];
      const callsChain = createSupabaseMock();
      callsChain.limit.mockResolvedValue({ data: mockCalls, error: null });

      // Mock Analytics Fetch
      const analyticsChain = createSupabaseMock();
      analyticsChain.limit.mockResolvedValue({ data: [], error: null });

      // Setup supabase.from calls in order
      vi.mocked(supabase.from)
        .mockReturnValueOnce(profileChain as any) // 1. talent_profiles
        .mockReturnValueOnce(callsChain as any) // 2. casting_calls
        .mockReturnValueOnce(analyticsChain as any); // 3. analytics_events

      const result = await matchingService.getRecommendedOpportunities(
        "user-1"
      );

      expect(result.length).toBeGreaterThan(0);
      expect(result[0].id).toBe("1"); // Should score higher
    });

    it("should handle errors gracefully", async () => {
      const mockChain = createSupabaseMock();
      mockChain.single.mockRejectedValue(new Error("DB Error"));
      vi.mocked(supabase.from).mockReturnValue(mockChain as any);

      const result = await matchingService.getRecommendedOpportunities(
        "user-1"
      );

      expect(logger.error).toHaveBeenCalled();
      expect(result).toEqual([]);
    });
  });

  describe("getRecommendedTalent", () => {
    it("should return recommended talent for a casting call", async () => {
      // Mock Casting Call Fetch
      const mockCall = {
        id: "call-1",
        requirements: ["Acting"],
        location: "Karachi",
      };
      const callChain = createSupabaseMock();
      callChain.single.mockResolvedValue({ data: mockCall, error: null });

      // Mock Talent Fetch
      const mockTalent = [
        {
          id: "t1",
          skills: ["Acting"],
          available: true,
          profiles: { city: "Karachi" },
        },
        {
          id: "t2",
          skills: ["Nothing"],
          available: false,
          profiles: { city: "Lahore" },
        },
      ];
      const talentChain = createSupabaseMock();
      talentChain.limit.mockResolvedValue({ data: mockTalent, error: null });

      // Setup supabase.from calls
      vi.mocked(supabase.from)
        .mockReturnValueOnce(callChain as any) // 1. casting_calls
        .mockReturnValueOnce(talentChain as any); // 2. talent_profiles

      const result = await matchingService.getRecommendedTalent("call-1");

      expect(result.length).toBe(2);
      expect(result[0].id).toBe("t1"); // Should be first due to higher score
    });

    it("should return empty list on error", async () => {
      const mockChain = createSupabaseMock();
      mockChain.single.mockRejectedValue(new Error("DB Error"));
      vi.mocked(supabase.from).mockReturnValue(mockChain as any);

      const result = await matchingService.getRecommendedTalent("call-1");

      expect(logger.error).toHaveBeenCalled();
      expect(result).toEqual([]);
    });
  });

  describe("searchOpportunitiesWithSmartQuery", () => {
    it("should return empty for empty query", async () => {
      const result = await matchingService.searchOpportunitiesWithSmartQuery(
        ""
      );
      expect(result).toEqual([]);
    });

    it("should use AI parsed filters for search", async () => {
      const mockFilters = {
        location: "Karachi",
        role: "Actor",
        keywords: ["Drama"],
      };
      vi.mocked(profileAI.parseSearchQuery).mockResolvedValue(mockFilters);

      const mockCalls = [{ id: "1", title: "Drama Actor" }];
      const dbChain = createSupabaseMock();
      dbChain.limit.mockResolvedValue({ data: mockCalls, error: null });

      vi.mocked(supabase.from).mockReturnValue(dbChain as any);

      const result = await matchingService.searchOpportunitiesWithSmartQuery(
        "looking for actors in karachi"
      );

      expect(profileAI.parseSearchQuery).toHaveBeenCalled();
      expect(dbChain.eq).toHaveBeenCalledWith("status", "open");
      expect(dbChain.ilike).toHaveBeenCalledWith("location", "%Karachi%");
      // Verify OR condition for keywords
      expect(dbChain.or).toHaveBeenCalled();
      expect(result).toEqual(mockCalls);
    });

    it("should fallback to simple search on AI error", async () => {
      vi.mocked(profileAI.parseSearchQuery).mockRejectedValue(
        new Error("AI invalid")
      );

      const mockCalls = [{ id: "fallback", title: "Fallback" }];
      const dbChain = createSupabaseMock();
      // The fallback query chain
      dbChain.limit.mockResolvedValue({ data: mockCalls, error: null });

      vi.mocked(supabase.from).mockReturnValue(dbChain as any);

      const result = await matchingService.searchOpportunitiesWithSmartQuery(
        "simple query"
      );

      expect(logger.error).toHaveBeenCalledWith(
        "Smart search failed",
        expect.any(Error),
        "matchingService"
      );
      expect(dbChain.ilike).toHaveBeenCalledWith("title", "%simple query%");
      expect(result).toEqual(mockCalls);
    });
  });
});
