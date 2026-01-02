/* eslint-disable @typescript-eslint/no-explicit-any */
import { describe, it, expect, vi, beforeEach } from "vitest";
import { analytics } from "../analyticsService";
import { supabase } from "../../lib/supabase";
import { logger } from "../../lib/logger";

// Mock dependencies
vi.mock("../../lib/supabase", () => ({
  supabase: {
    auth: {
      getSession: vi.fn(),
    },
    from: vi.fn(),
  },
}));

vi.mock("../../lib/logger", () => ({
  logger: {
    warn: vi.fn(),
    debug: vi.fn(),
  },
}));

// Mock crypto
vi.stubGlobal("crypto", {
  randomUUID: () => "mock-uuid",
});

const createSupabaseMock = () => {
  const mock = {
    insert: vi.fn().mockResolvedValue({ error: null }),
  };
  return mock as any;
};

describe("analyticsService", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    // Reset session for each test if needed
    vi.mocked(supabase.auth.getSession).mockResolvedValue({
      data: { session: { user: { id: "u1" } } },
      error: null,
    } as any);
  });

  describe("track", () => {
    it("should insert analytics event into supabase", async () => {
      const mockChain = createSupabaseMock();
      vi.mocked(supabase.from).mockReturnValue(mockChain);

      await analytics.track("view_opportunity", { id: "123" });

      expect(supabase.from).toHaveBeenCalledWith("analytics_events");
      expect(mockChain.insert).toHaveBeenCalledWith([
        expect.objectContaining({
          event_type: "view_opportunity",
          user_id: "u1",
          metadata: { id: "123" },
          session_id: expect.any(String),
        }),
      ]);
      expect(logger.debug).toHaveBeenCalled();
    });

    it("should handle errors gracefully", async () => {
      const mockChain = createSupabaseMock();
      mockChain.insert.mockResolvedValue({ error: { message: "DB Error" } });
      vi.mocked(supabase.from).mockReturnValue(mockChain);

      await analytics.track("view_opportunity");

      expect(logger.warn).toHaveBeenCalledWith(
        "Analytics: Failed to log",
        expect.anything(),
        "analyticsService"
      );
    });
  });

  describe("trackSearch", () => {
    it("should track search_performed event", async () => {
      const mockChain = createSupabaseMock();
      vi.mocked(supabase.from).mockReturnValue(mockChain);

      await analytics.trackSearch("query", 5, false);

      expect(mockChain.insert).toHaveBeenCalledWith([
        expect.objectContaining({
          event_type: "search_performed",
          metadata: { query: "query", result_count: 5 },
        }),
      ]);
    });
  });
});
