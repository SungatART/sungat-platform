/* eslint-disable @typescript-eslint/no-explicit-any */
import { describe, it, expect, vi, beforeEach } from "vitest";
import { communityService } from "../communityService";
import { supabase } from "../../lib/supabase";
import { logger } from "../../lib/logger";

// Mock dependencies
vi.mock("../../lib/supabase", () => ({
  supabase: {
    from: vi.fn(),
    auth: {
      getUser: vi.fn(),
    },
  },
  Database: {},
}));

vi.mock("../../lib/logger", () => ({
  logger: {
    debug: vi.fn(),
    error: vi.fn(),
    action: vi.fn(),
  },
}));

const createSupabaseMock = () => {
  const mock = {
    select: vi.fn().mockReturnThis(),
    eq: vi.fn().mockReturnThis(),
    order: vi.fn().mockReturnThis(),
    single: vi.fn().mockReturnThis(),
    insert: vi.fn().mockReturnThis(),
    delete: vi.fn().mockReturnThis(),
  };
  return mock as any;
};

describe("communityService", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("getPosts", () => {
    it("should fetch and format posts correctly", async () => {
      // Mock posts fetch
      const postsChain = createSupabaseMock();
      const mockPosts = [
        {
          id: "p1",
          content: "test",
          community_post_likes: [{ count: 5 }],
          community_post_comments: [{ count: 2 }],
        },
      ];
      postsChain.order.mockResolvedValue({ data: mockPosts, error: null });

      // Mock user likes fetch
      const likesChain = createSupabaseMock();
      likesChain.select.mockResolvedValue({
        data: [{ post_id: "p1" }],
        error: null,
      });

      vi.mocked(supabase.from)
        .mockReturnValueOnce(postsChain) // community_posts
        .mockReturnValueOnce(likesChain); // community_post_likes

      const result = await communityService.getPosts();

      expect(result.data).toHaveLength(1);
      expect(result.data![0].likes_count).toBe(5);
      expect(result.data![0].comments_count).toBe(2);
      expect(result.data![0].user_has_liked).toBe(true); // From likes fetch
    });

    it("should handle errors", async () => {
      const mockChain = createSupabaseMock();
      mockChain.order.mockResolvedValue({
        data: null,
        error: { message: "Failed" },
      });
      vi.mocked(supabase.from).mockReturnValue(mockChain);

      const result = await communityService.getPosts();
      expect(result.error).toEqual({ message: "Failed" });
      expect(logger.error).not.toHaveBeenCalled();
    });

    it("should log error on exception", async () => {
      const mockChain = createSupabaseMock();
      mockChain.order.mockRejectedValue(new Error("Crash"));
      vi.mocked(supabase.from).mockReturnValue(mockChain);

      await communityService.getPosts();
      expect(logger.error).toHaveBeenCalled();
    });
  });

  describe("createPost", () => {
    it("should create post if authenticated", async () => {
      vi.mocked(supabase.auth.getUser).mockResolvedValue({
        data: { user: { id: "u1" } as any },
        error: null,
      } as any);
      const mockChain = createSupabaseMock();
      mockChain.single.mockResolvedValue({ data: { id: "p1" }, error: null });
      vi.mocked(supabase.from).mockReturnValue(mockChain);

      const result = await communityService.createPost("content", "general");

      expect(result.data.id).toBe("p1");
      expect(logger.action).toHaveBeenCalledWith(
        "Community post created",
        expect.anything(),
        "communityService"
      );
    });
  });

  describe("toggleLike", () => {
    it("should delete like if already liked", async () => {
      vi.mocked(supabase.auth.getUser).mockResolvedValue({
        data: { user: { id: "u1" } as any },
        error: null,
      } as any);

      // Check existing
      const existingChain = createSupabaseMock();
      existingChain.single.mockResolvedValue({
        data: { id: "l1" },
        error: null,
      });

      // Delete
      const deleteChain = createSupabaseMock();
      deleteChain.eq.mockResolvedValue({ error: null });

      vi.mocked(supabase.from)
        .mockReturnValueOnce(existingChain)
        .mockReturnValueOnce(deleteChain);

      await communityService.toggleLike("p1");

      expect(supabase.from).toHaveBeenCalledWith("community_post_likes");
      expect(deleteChain.delete).toHaveBeenCalled();
      expect(logger.action).toHaveBeenCalledWith(
        "Post unliked",
        expect.anything(),
        "communityService"
      );
    });

    it("should insert like if not liked", async () => {
      vi.mocked(supabase.auth.getUser).mockResolvedValue({
        data: { user: { id: "u1" } as any },
        error: null,
      } as any);

      // Check existing - null
      const existingChain = createSupabaseMock();
      existingChain.single.mockResolvedValue({ data: null, error: null });

      // Insert
      const insertChain = createSupabaseMock();
      insertChain.insert.mockResolvedValue({ error: null });

      vi.mocked(supabase.from)
        .mockReturnValueOnce(existingChain)
        .mockReturnValueOnce(insertChain);

      await communityService.toggleLike("p1");

      expect(insertChain.insert).toHaveBeenCalled();
      expect(logger.action).toHaveBeenCalledWith(
        "Post liked",
        expect.anything(),
        "communityService"
      );
    });
  });
});
