import { supabase } from "../lib/supabase";
import { logger } from "../lib/logger";
import {
  ConversationWithDetails,
  MessageWithSender,
  SupabaseConversationResponse,
  MessageAttachment,
  isMessageWithSender,
} from "../types";

export const messagingService = {
  /**
   * Fetch all conversations for the current user
   */
  async getConversations(userId: string): Promise<ConversationWithDetails[]> {
    try {
      const { data: participants, error: participantsError } = await supabase
        .from("conversation_participants")
        .select("conversation_id")
        .eq("user_id", userId);

      if (participantsError) throw participantsError;

      const conversationIds = participants.map((p) => p.conversation_id);

      if (conversationIds.length === 0) return [];

      // Fetch conversations with their participants and last message
      const { data, error } = await supabase
        .from("conversations")
        .select(
          `
          *,
          conversation_participants (
            user_id,
            last_read_at,
            profiles:user_id (
              id,
              full_name,
              avatar_url
            )
          ),
          messages (
            content,
            created_at,
            is_read,
            sender_id
          )
        `
        )
        .in("id", conversationIds)
        .order("updated_at", { ascending: false });

      if (error) throw error;

      // Process data to format it nicely with proper typing
      return (data as SupabaseConversationResponse[]).map((conv) => {
        // Get participants, properly mapping the profile data
        const participants = conv.conversation_participants.map((p) => ({
          user: p.profiles,
          last_read_at: p.last_read_at,
        }));

        // Get last message (we order appropriately in JS if we can't efficiently in SQL for this nested structure)
        const messages = conv.messages || [];
        const lastMessage = messages.sort(
          (a, b) =>
            new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
        )[0];

        return {
          id: conv.id,
          title: conv.title || null,
          project_id: conv.project_id || null,
          created_at: conv.created_at,
          updated_at: conv.updated_at,
          participants,
          last_message: lastMessage,
        };
      });
    } catch (error) {
      logger.error("Failed to fetch conversations", error, "messagingService");
      throw error;
    }
  },

  /**
   * Fetch messages for a specific conversation
   */
  async getMessages(conversationId: string): Promise<MessageWithSender[]> {
    try {
      const { data, error } = await supabase
        .from("messages")
        .select(
          `
          *,
          sender:profiles!sender_id (
            full_name,
            avatar_url
          )
        `
        )
        .eq("conversation_id", conversationId)
        .order("created_at", { ascending: true });

      if (error) throw error;

      // Type assertion with validation
      return (data || []).filter(isMessageWithSender);
    } catch (error) {
      logger.error("Failed to fetch messages", error, "messagingService");
      throw error;
    }
  },

  /**
   * Send a message
   */
  async sendMessage(
    conversationId: string,
    senderId: string,
    content: string,
    attachments: MessageAttachment[] = []
  ): Promise<MessageWithSender> {
    try {
      const { data, error } = await supabase
        .from("messages")
        .insert({
          conversation_id: conversationId,
          sender_id: senderId,
          content,
          attachments: attachments as unknown as Record<string, unknown>[],
          is_read: false,
        })
        .select()
        .single();

      if (error) throw error;

      // Update conversation updated_at
      await supabase
        .from("conversations")
        .update({ updated_at: new Date().toISOString() })
        .eq("id", conversationId);

      logger.action(
        "Message sent",
        { conversationId, contentLength: content.length },
        "messagingService"
      );

      return data as MessageWithSender;
    } catch (error) {
      logger.error("Failed to send message", error, "messagingService");
      throw error;
    }
  },

  /**
   * Create a new conversation or get existing one
   */
  async startConversation(
    creatorId: string,
    recipientId: string
  ): Promise<{ id: string }> {
    try {
      // 1. Get all conversation IDs for user1
      const { data: user1Convs } = await supabase
        .from("conversation_participants")
        .select("conversation_id")
        .eq("user_id", creatorId);

      if (user1Convs && user1Convs.length > 0) {
        const ids = user1Convs.map((c) => c.conversation_id);

        // 2. Check if user2 is in any of these conversations
        const { data: match } = await supabase
          .from("conversation_participants")
          .select("conversation_id")
          .eq("user_id", recipientId)
          .in("conversation_id", ids)
          .single();

        if (match) {
          logger.debug(
            "Found existing conversation",
            { conversationId: match.conversation_id },
            "messagingService"
          );
          return { id: match.conversation_id };
        }
      }

      // Create new conversation
      const { data: conv, error: convError } = await supabase
        .from("conversations")
        .insert({})
        .select()
        .single();

      if (convError) throw convError;

      // Add participants
      const { error: partError } = await supabase
        .from("conversation_participants")
        .insert([
          { conversation_id: conv.id, user_id: creatorId },
          { conversation_id: conv.id, user_id: recipientId },
        ]);

      if (partError) throw partError;

      logger.action(
        "New conversation created",
        { conversationId: conv.id },
        "messagingService"
      );

      return conv;
    } catch (error) {
      logger.error("Failed to start conversation", error, "messagingService");
      throw error;
    }
  },

  /**
   * Mark messages as read
   */
  async markAsRead(conversationId: string, userId: string): Promise<void> {
    try {
      // Update participant's last_read_at
      await supabase
        .from("conversation_participants")
        .update({ last_read_at: new Date().toISOString() })
        .eq("conversation_id", conversationId)
        .eq("user_id", userId);

      logger.debug(
        "Messages marked as read",
        { conversationId, userId },
        "messagingService"
      );
    } catch (error) {
      logger.error(
        "Failed to mark messages as read",
        error,
        "messagingService"
      );
      throw error;
    }
  },
};
