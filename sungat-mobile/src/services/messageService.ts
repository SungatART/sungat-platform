import { supabase } from "../config/supabase";
import { Message, Conversation } from "../types";
import { RealtimePostgresInsertPayload } from "@supabase/supabase-js";
import { logger } from "../utils/logger";

export interface MessageRow {
  id: string;
  sender_id: string;
  conversation_id: string;
  content: string;
  created_at: string;
  is_read: boolean;
}

interface ConversationJoinData {
  conversation_id: string;
  conversation: Array<{
    id: string;
    title: string | null;
    last_message_at: string;
    messages: Array<{
      content: string;
      created_at: string;
      sender_id: string;
      is_read: boolean;
    }>;
  }>;
  other_participant: Array<{
    id: string;
    full_name: string;
    avatar_url: string | null;
  }>;
}

// Mock data for fallback
export const MOCK_CONVERSATIONS: Conversation[] = [
  {
    id: "1",
    participantId: "2",
    participantName: "Hum TV Casting",
    participantAvatar:
      "https://images.unsplash.com/photo-1611162616475-46b635cb6868?w=200",
    lastMessage: "We would love to see your audition tape.",
    lastMessageTime: "2m ago",
    unreadCount: 2,
  },
];

export const MOCK_MESSAGES: Message[] = [
  {
    id: "1",
    senderId: "2",
    conversationId: "1",
    content: "Hi Ayesha, thanks for applying to our drama serial.",
    timestamp: new Date(Date.now() - 1000 * 60 * 60).toISOString(),
    read: true,
  },
];

export const messageService = {
  async getConversations(): Promise<Conversation[]> {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) return [];

    try {
      // 1. Get the conversation IDs the current user is part of
      const { data: myParticipations, error: myError } = await supabase
        .from("conversation_participants")
        .select("conversation_id")
        .eq("user_id", user.id);

      if (myError) throw myError;
      if (!myParticipations || myParticipations.length === 0) return [];

      const convIds = myParticipations.map((p) => p.conversation_id);

      // 2. Get the other participants for these conversations
      const { data, error } = await supabase
        .from("conversation_participants")
        .select(
          `
          conversation_id,
          conversation:conversations (
            id,
            title,
            last_message_at,
            messages (
              content,
              created_at,
              sender_id,
              is_read
            )
          ),
          other_participant:profiles!conversation_participants_user_id_fkey (
            id,
            full_name,
            avatar_url
          )
        `
        )
        .in("conversation_id", convIds)
        .neq("user_id", user.id);

      if (error) throw error;
      if (!data) return [];

      const conversations = await Promise.all(
        data.map(async (item: ConversationJoinData) => {
          const conv = Array.isArray(item.conversation)
            ? item.conversation[0]
            : item.conversation;
          const other = Array.isArray(item.other_participant)
            ? item.other_participant[0]
            : item.other_participant;

          if (!conv) return null;

          const messages = conv.messages || [];
          const lastMsg = messages.length > 0 ? messages[0] : null;

          // Fetch unread count for this conversation
          const { count } = await supabase
            .from("messages")
            .select("*", { count: "exact", head: true })
            .eq("conversation_id", conv.id)
            .eq("is_read", false)
            .neq("sender_id", user.id);

          return {
            id: conv.id,
            participantId: other?.id || "unknown",
            participantName: other?.full_name || "System",
            participantAvatar:
              other?.avatar_url || "https://ui-avatars.com/api/?name=User",
            lastMessage: lastMsg?.content || "No messages yet",
            lastMessageTime: lastMsg?.created_at || conv.last_message_at,
            unreadCount: count || 0,
          };
        })
      );

      return conversations.filter(Boolean) as Conversation[];
    } catch (e) {
      logger.error("Error fetching conversations", e, "messageService");
      return [];
    }
  },

  async getOrCreateConversation(otherUserId: string): Promise<string | null> {
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return null;

    try {
      // Check if conversation already exists
      const { data: existing } = await supabase.rpc(
        "get_conversation_with_user",
        { p_user_id: user.id, p_other_id: otherUserId }
      );

      if (existing) return existing;

      // Create new conversation
      const { data: conv, error: convError } = await supabase
        .from("conversations")
        .insert({ title: "New Conversation" })
        .select()
        .single();

      if (convError) throw convError;

      // Add participants
      const { error: partError } = await supabase
        .from("conversation_participants")
        .insert([
          { conversation_id: conv.id, user_id: user.id },
          { conversation_id: conv.id, user_id: otherUserId },
        ]);

      if (partError) throw partError;

      return conv.id;
    } catch (e) {
      logger.error("Error getting/creating conversation", e, "messageService");
      return null;
    }
  },

  async getMessages(conversationId: string): Promise<Message[]> {
    try {
      const { data, error } = await supabase
        .from("messages")
        .select("*")
        .eq("conversation_id", conversationId)
        .order("created_at", { ascending: true });

      if (error) throw error;
      if (!data) return [];

      return (data as MessageRow[]).map((msg) => ({
        id: msg.id,
        senderId: msg.sender_id,
        conversationId: msg.conversation_id,
        content: msg.content,
        timestamp: msg.created_at,
        read: msg.is_read,
      }));
    } catch (e) {
      logger.error("Error fetching messages", e, "messageService");
      return [];
    }
  },

  async sendMessage(
    conversationId: string,
    content: string
  ): Promise<Message | null> {
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return null;

    try {
      const { data, error } = await supabase
        .from("messages")
        .insert({
          sender_id: user.id,
          conversation_id: conversationId,
          content: content,
        })
        .select()
        .single();

      if (error || !data) throw error;

      const msgData = data as MessageRow;

      return {
        id: msgData.id,
        senderId: msgData.sender_id,
        conversationId: msgData.conversation_id,
        content: msgData.content,
        timestamp: msgData.created_at,
        read: msgData.is_read,
      };
    } catch (e) {
      logger.error("Error sending message", e, "messageService");
      return null;
    }
  },

  subscribeToMessages(
    conversationId: string,
    callback: (payload: RealtimePostgresInsertPayload<MessageRow>) => void
  ) {
    return supabase
      .channel(`conversation:${conversationId}`)
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "messages",
          filter: `conversation_id=eq.${conversationId}`,
        },
        callback
      )
      .subscribe();
  },

  async markAsRead(conversationId: string): Promise<void> {
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return;

    try {
      await supabase
        .from("messages")
        .update({ is_read: true })
        .eq("conversation_id", conversationId)
        .neq("sender_id", user.id)
        .eq("is_read", false);
    } catch (e) {
      logger.error("Error marking messages as read", e, "messageService");
    }
  },
};
