import { supabase } from "../lib/supabase";
import { Database } from "../lib/supabase";

type Conversation = Database["public"]["Tables"]["conversations"]["Row"] & {
  participants: {
    user: {
      id: string;
      full_name: string;
      avatar_url: string | null;
    };
    last_read_at: string | null;
  }[];
  last_message?: {
    content: string;
    created_at: string;
    is_read: boolean;
    sender_id: string;
  };
};

type Message = Database["public"]["Tables"]["messages"]["Row"] & {
  sender?: {
    full_name: string;
    avatar_url: string | null;
  };
};

export const messagingService = {
  /**
   * Fetch all conversations for the current user
   */
  async getConversations(userId: string): Promise<Conversation[]> {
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

    // Process data to format it nicely
    return data.map((conv: any) => {
      // Get participants, properly mapping the profile data
      const participants = conv.conversation_participants.map((p: any) => ({
        user: p.profiles,
        last_read_at: p.last_read_at,
      }));

      // Get last message (we order appropriately in JS if we can't efficiently in SQL for this nested structure)
      const messages = conv.messages || [];
      const lastMessage = messages.sort(
        (a: any, b: any) =>
          new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
      )[0];

      return {
        ...conv,
        participants,
        last_message: lastMessage,
      };
    });
  },

  /**
   * Fetch messages for a specific conversation
   */
  async getMessages(conversationId: string): Promise<Message[]> {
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
    return data;
  },

  /**
   * Send a message
   */
  async sendMessage(
    conversationId: string,
    senderId: string,
    content: string,
    attachments: any[] = []
  ) {
    const { data, error } = await supabase
      .from("messages")
      .insert({
        conversation_id: conversationId,
        sender_id: senderId,
        content,
        attachments,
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

    return data;
  },

  /**
   * Create a new conversation or get existing one
   */
  async startConversation(creatorId: string, recipientId: string) {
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
        .single(); // Assuming 1-on-1 chats mostly

      if (match) {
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

    return conv;
  },

  /**
   * Mark messages as read
   */
  async markAsRead(conversationId: string, userId: string) {
    // Update participant's last_read_at
    await supabase
      .from("conversation_participants")
      .update({ last_read_at: new Date().toISOString() })
      .eq("conversation_id", conversationId)
      .eq("user_id", userId);

    // Optionally update messages status (if we want per-message read receipts visible to sender)
    // For now, updating participant read pointer is usually enough for "unread count" logic
  },
};
