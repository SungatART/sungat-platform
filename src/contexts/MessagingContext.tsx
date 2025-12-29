/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useState, ReactNode, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from './AuthContext';
import { messagingService } from '../services/messagingService';
import { MessageAttachment } from '../types';

interface Message {
    id: string;
    conversation_id: string;
    sender_id: string;
    content: string;
    created_at: string;
    is_read: boolean;
    sender?: {
        full_name: string;
        avatar_url: string | null;
    };
}

interface Conversation {
    id: string;
    title: string | null;
    updated_at: string;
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
    unread_count?: number;
}

interface MessagingContextType {
    conversations: Conversation[];
    activeConversationId: string | null;
    setActiveConversationId: (id: string | null) => void;
    messages: Message[];
    loading: boolean;
    sendMessage: (content: string, attachments?: MessageAttachment[]) => Promise<void>;
    startConversation: (recipientId: string) => Promise<string>;
    unreadTotal: number;
}

const MessagingContext = createContext<MessagingContextType | undefined>(undefined);

export function useMessaging() {
    const context = useContext(MessagingContext);
    if (context === undefined) {
        throw new Error('useMessaging must be used within a MessagingProvider');
    }
    return context;
}

export function MessagingProvider({ children }: { children: ReactNode }) {
    const { user } = useAuth();
    const [conversations, setConversations] = useState<Conversation[]>([]);
    const [activeConversationId, setActiveConversationId] = useState<string | null>(null);
    const [messages, setMessages] = useState<Message[]>([]);
    const [loading, setLoading] = useState(false);

    // Helper to add unread counts
    const transformConversation = useCallback((c: unknown): Conversation => {
        const myParticipant = (c as Conversation).participants.find((p) => p.user.id === user?.id);
        const lastReadAt = myParticipant?.last_read_at ? new Date(myParticipant.last_read_at).getTime() : 0;
        const lastMsgAt = (c as Conversation).last_message ? new Date((c as Conversation).last_message!.created_at).getTime() : 0;

        // Unread if last message is newer AND I am not the sender
        const isUnread = (c as Conversation).last_message &&
            (c as Conversation).last_message!.sender_id !== user?.id &&
            lastMsgAt > lastReadAt;

        return {
            ...(c as Conversation),
            unread_count: isUnread ? 1 : 0
        };
    }, [user?.id]);

    // Parse conversation ID from URL manually
    useEffect(() => {
        const checkUrl = () => {
            const pathParts = window.location.pathname.split('/');
            if (pathParts[1] === 'messages' && pathParts[2]) {
                setActiveConversationId(pathParts[2]);
            }
        };

        checkUrl();
        window.addEventListener('popstate', checkUrl);
        return () => window.removeEventListener('popstate', checkUrl);
    }, []);

    // Fetch initial conversations
    useEffect(() => {
        if (!user) {
            setConversations([]);
            setMessages([]);
            return;
        }

        const fetchConversations = async () => {
            setLoading(true);
            try {
                const data = await messagingService.getConversations(user.id);
                setConversations(data.map(transformConversation));
            } catch (error) {
                console.error('Error fetching conversations:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchConversations();
    }, [user, transformConversation]);

    // Fetch messages when active conversation changes
    useEffect(() => {
        if (!activeConversationId || !user) {
            setMessages([]);
            return;
        }

        const fetchMessages = async () => {
            try {
                const data = await messagingService.getMessages(activeConversationId);
                setMessages(data);
                // Mark as read immediately when opening
                await messagingService.markAsRead(activeConversationId, user.id);

                // Update local state to reflect read status
                setConversations(prev => prev.map(c => {
                    if (c.id === activeConversationId) {
                        return {
                            ...c,
                            unread_count: 0
                        };
                    }
                    return c;
                }));
            } catch (error) {
                console.error('Error fetching messages:', error);
            }
        };

        fetchMessages();
    }, [activeConversationId, user]);

    // Real-time subscriptions
    useEffect(() => {
        if (!user) return;

        const channel = supabase
            .channel('public:messages')
            .on(
                'postgres_changes',
                {
                    event: 'INSERT',
                    schema: 'public',
                    table: 'messages'
                },
                async (payload) => {
                    const newMessage = payload.new as Message;

                    // Refresh conversation list to get latest message preview and order
                    const freshConvs = await messagingService.getConversations(user.id);
                    setConversations(freshConvs.map(transformConversation));

                    // If it matches active conversation, append it or refresh
                    if (newMessage.conversation_id === activeConversationId) {
                        const msgs = await messagingService.getMessages(newMessage.conversation_id);
                        setMessages(msgs);

                        if (document.hasFocus()) {
                            messagingService.markAsRead(newMessage.conversation_id, user.id);
                        }
                    }
                }
            )
            .subscribe();

        return () => {
            supabase.removeChannel(channel);
        };
    }, [user, activeConversationId, transformConversation]);

    const sendMessage = async (content: string, attachments: MessageAttachment[] = []) => {
        if (!user || !activeConversationId) return;

        await messagingService.sendMessage(activeConversationId, user.id, content, attachments);
    };

    const startConversation = async (recipientId: string) => {
        if (!user) throw new Error('Not authenticated');
        const conv = await messagingService.startConversation(user.id, recipientId);
        setActiveConversationId(conv.id);

        // Refresh list
        const freshConvs = await messagingService.getConversations(user.id);
        setConversations(freshConvs.map(transformConversation));

        return conv.id;
    };

    const unreadTotal = conversations.reduce((acc, curr) => acc + (curr.unread_count || 0), 0);

    return (
        <MessagingContext.Provider value={{
            conversations,
            activeConversationId,
            setActiveConversationId,
            messages,
            loading,
            sendMessage,
            startConversation,
            unreadTotal
        }}>
            {children}
        </MessagingContext.Provider>
    );
}
