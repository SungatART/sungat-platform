/* eslint-disable @typescript-eslint/no-explicit-any */
import { describe, it, expect, vi, beforeEach } from "vitest";
import { messagingService } from "../messagingService";
import { supabase } from "../../lib/supabase";
import { logger } from "../../lib/logger";

// Mock dependencies
vi.mock("../../lib/supabase", () => ({
  supabase: {
    from: vi.fn(),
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

// Mock types helper
vi.mock("../types", async (importOriginal) => {
  const actual = await importOriginal();
  return {
    ...(actual as object),
    isMessageWithSender: () => true, // Always valid for tests
  };
});

const createSupabaseMock = () => {
  const mock = {
    select: vi.fn().mockReturnThis(),
    eq: vi.fn().mockReturnThis(),
    in: vi.fn().mockReturnThis(),
    order: vi.fn().mockReturnThis(),
    single: vi.fn().mockReturnThis(),
    insert: vi.fn().mockReturnThis(),
    update: vi.fn().mockReturnThis(),
  };
  return mock;
};

describe("messagingService", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("getConversations", () => {
    it("should return empty array if no participations found", async () => {
      const mockChain = createSupabaseMock();
      mockChain.eq.mockResolvedValue({ data: [], error: null });
      vi.mocked(supabase.from).mockReturnValue(mockChain as any);

      const result = await messagingService.getConversations("user-1");

      expect(result).toEqual([]);
      expect(supabase.from).toHaveBeenCalledWith("conversation_participants");
    });

    it("should fetch and map conversations", async () => {
      // Mock participations
      const partChain = createSupabaseMock();
      partChain.eq.mockResolvedValue({
        data: [{ conversation_id: "c1" }],
        error: null,
      });

      // Mock conversations details
      const convChain = createSupabaseMock();
      const mockConvData = [
        {
          id: "c1",
          created_at: "2023-01-01",
          updated_at: "2023-01-02",
          conversation_participants: [
            {
              user_id: "u1",
              last_read_at: "2023-01-02",
              profiles: { id: "u1" },
            },
          ],
          messages: [{ content: "hello", created_at: "2023-01-02" }],
        },
      ];
      convChain.order.mockResolvedValue({ data: mockConvData, error: null });

      vi.mocked(supabase.from)
        .mockReturnValueOnce(partChain as any)
        .mockReturnValueOnce(convChain as any);

      const result = await messagingService.getConversations("user-1");

      expect(result.length).toBe(1);
      expect(result[0]?.id).toBe("c1");
      expect(result[0]?.last_message?.content).toBe("hello");
    });
  });

  describe("startConversation", () => {
    it("should return existing conversation if found", async () => {
      // Mock user 1 conversations
      const user1Chain = createSupabaseMock();
      user1Chain.eq.mockResolvedValue({
        data: [{ conversation_id: "c1" }],
        error: null,
      });

      // Mock match check
      const matchChain = createSupabaseMock();
      matchChain.single.mockResolvedValue({
        data: { conversation_id: "c1" },
        error: null,
      });

      vi.mocked(supabase.from)
        .mockReturnValueOnce(user1Chain as any)
        .mockReturnValueOnce(matchChain as any);

      const result = await messagingService.startConversation("u1", "u2");

      expect(result.id).toBe("c1");
      expect(logger.debug).toHaveBeenCalledWith(
        expect.stringContaining("Found existing"),
        expect.anything(),
        "messagingService"
      );
    });

    it("should create new conversation if not found", async () => {
      // Mock user 1 conversations (empty or no match)
      const user1Chain = createSupabaseMock();
      user1Chain.eq.mockResolvedValue({ data: [], error: null });

      // Mock create conversation
      const createChain = createSupabaseMock();
      createChain.single.mockResolvedValue({
        data: { id: "new-c" },
        error: null,
      });

      // Mock add participants
      const addPartChain = createSupabaseMock();
      addPartChain.insert.mockResolvedValue({ error: null });

      vi.mocked(supabase.from)
        .mockReturnValueOnce(user1Chain as any) // get user1 convs
        .mockReturnValueOnce(createChain as any) // insert conv
        .mockReturnValueOnce(addPartChain as any); // insert participants

      const result = await messagingService.startConversation("u1", "u2");

      expect(result.id).toBe("new-c");
      expect(logger.action).toHaveBeenCalledWith(
        "New conversation created",
        expect.anything(),
        "messagingService"
      );
    });
  });

  describe("sendMessage", () => {
    it("should send message and update conversation", async () => {
      // Mock insert message
      const msgChain = createSupabaseMock();
      msgChain.single.mockResolvedValue({
        data: { id: "m1", content: "hi" },
        error: null,
      });

      // Mock update conversation
      const updateChain = createSupabaseMock();
      updateChain.eq.mockResolvedValue({ error: null });

      vi.mocked(supabase.from)
        .mockReturnValueOnce(msgChain as any)
        .mockReturnValueOnce(updateChain as any);

      const result = await messagingService.sendMessage("c1", "u1", "hi");

      expect(result.content).toBe("hi");
      expect(supabase.from).toHaveBeenCalledWith("messages");
      expect(supabase.from).toHaveBeenCalledWith("conversations");
      expect(logger.action).toHaveBeenCalledWith(
        "Message sent",
        expect.anything(),
        "messagingService"
      );
    });
  });
});
