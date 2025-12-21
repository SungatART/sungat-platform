import { supabase } from "../config/supabase";
import { Message, Conversation } from "../types";
import { RealtimePostgresInsertPayload } from "@supabase/supabase-js";

export interface MessageRow {
  id: string;
  sender_id: string;
  receiver_id: string;
  content: string;
  created_at: string;
  read: boolean;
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
  {
    id: "2",
    participantId: "3",
    participantName: "See Prime",
    participantAvatar:
      "https://images.unsplash.com/photo-1542909168-82c3e7fdca5c?w=200",
    lastMessage: "The shoot is scheduled for next Tuesday.",
    lastMessageTime: "1d ago",
    unreadCount: 0,
  },
];

export const MOCK_MESSAGES: Message[] = [
  {
    id: "1",
    senderId: "2",
    receiverId: "currentUser",
    content: "Hi Ayesha, thanks for applying to our drama serial.",
    timestamp: new Date(Date.now() - 1000 * 60 * 60).toISOString(),
    read: true,
  },
  {
    id: "2",
    senderId: "currentUser",
    receiverId: "2",
    content: "Thank you! I am very excited about this opportunity.",
    timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
    read: true,
  },
  {
    id: "3",
    senderId: "2",
    receiverId: "currentUser",
    content: "We would love to see your audition tape.",
    timestamp: new Date(Date.now() - 1000 * 60 * 2).toISOString(),
    read: false,
  },
];

export const messageService = {
  async getConversations(): Promise<Conversation[]> {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) return MOCK_CONVERSATIONS;

    try {
      // This is a simplified query. In a real app, you'd likely have a 'conversations' table
      // or a more complex join to get the latest message for each unique participant.
      // For now, we will fallback to mock data until the backend table structure is confirmed.
      const { data, error } = await supabase
        .from("messages")
        .select("*")
        .or(`sender_id.eq.${user.id},receiver_id.eq.${user.id}`)
        .order("created_at", { ascending: false });

      if (error || !data || data.length === 0) {
        return MOCK_CONVERSATIONS;
      }

      // Client-side processing to group distinct conversations (efficient for small datasets)
      const conversationMap = new Map<string, Conversation>();

      data.forEach((msg: MessageRow) => {
        const otherId =
          msg.sender_id === user.id ? msg.receiver_id : msg.sender_id;

        if (!conversationMap.has(otherId)) {
          conversationMap.set(otherId, {
            id: otherId, // Using participant ID as conversation ID for simplicity
            participantId: otherId,
            participantName: "User " + otherId.slice(0, 4), // Placeholder name
            participantAvatar: "https://ui-avatars.com/api/?name=User",
            lastMessage: msg.content,
            lastMessageTime: msg.created_at,
            unreadCount: msg.receiver_id === user.id && !msg.read ? 1 : 0,
          });
        }
      });

      return Array.from(conversationMap.values());
    } catch (e) {
      console.error(e);
      return MOCK_CONVERSATIONS;
    }
  },

  async getMessages(otherUserId: string): Promise<Message[]> {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) return MOCK_MESSAGES;

    try {
      const { data, error } = await supabase
        .from("messages")
        .select("*")
        .or(
          `and(sender_id.eq.${user.id},receiver_id.eq.${otherUserId}),and(sender_id.eq.${otherUserId},receiver_id.eq.${user.id})`
        )
        .order("created_at", { ascending: true });

      if (error || !data) return MOCK_MESSAGES;
      if (data.length === 0) return []; // Return empty if no messages found on server

      return (data as MessageRow[]).map((msg) => ({
        id: msg.id,
        senderId: msg.sender_id,
        receiverId: msg.receiver_id,
        content: msg.content,
        timestamp: msg.created_at,
        read: msg.read,
      }));
    } catch (e) {
      console.error(e);
      return MOCK_MESSAGES;
    }
  },

  async sendMessage(
    receiverId: string,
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
          receiver_id: receiverId,
          content: content,
          read: false,
        })
        .select()
        .single();

      if (error || !data) throw error;

      const msgData = data as MessageRow;

      return {
        id: msgData.id,
        senderId: msgData.sender_id,
        receiverId: msgData.receiver_id,
        content: msgData.content,
        timestamp: msgData.created_at,
        read: msgData.read,
      };
    } catch (e) {
      console.error("Error sending message:", e);
      // Return a local mock message optimistically
      return {
        id: Math.random().toString(),
        senderId: user.id,
        receiverId: receiverId,
        content,
        timestamp: new Date().toISOString(),
        read: false,
      };
    }
  },

  subscribeToMessages(
    callback: (payload: RealtimePostgresInsertPayload<MessageRow>) => void
  ) {
    return supabase
      .channel("public:messages")
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "messages" },
        callback
      )
      .subscribe();
  },
};
