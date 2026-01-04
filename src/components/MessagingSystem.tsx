import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Paperclip, MoreVertical, Search, ArrowLeft, Sparkles, X as CloseIcon, Calendar as CalendarIcon } from 'lucide-react';
import { messagingAI } from '../lib/ai/messagingAI';
import { schedulingAI } from '../lib/ai/schedulingAI';
import { safetyAI } from '../lib/ai/safetyAI';
import { analytics } from '../services/analyticsService';
import { logger } from '../lib/logger';
import { Spotlight } from './Spotlight';
import { useToast } from '../contexts/ToastContext';

export interface Message {
    id: string;
    senderId: string;
    senderName: string;
    senderAvatar?: string;
    content: string;
    timestamp: Date;
    read: boolean;
    attachments?: {
        type: 'image' | 'file';
        url: string;
        name: string;
    }[];
}

export interface Conversation {
    id: string;
    participantId: string;
    participantName: string;
    participantAvatar?: string;
    participantRole?: string;
    lastMessage?: Message;
    unreadCount: number;
    projectContext?: string;
}

interface MessagingSystemProps {
    conversations: Conversation[];
    currentUserId: string;
    onSendMessage?: (conversationId: string, content: string) => Promise<void> | void;
    onLoadMessages?: (conversationId: string) => Promise<Message[]> | Message[];
}

export function MessagingSystem({
    conversations,
    currentUserId,
    onSendMessage,
    onLoadMessages
}: MessagingSystemProps) {
    const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(null);
    const [messages, setMessages] = useState<Message[]>([]);
    const [newMessage, setNewMessage] = useState('');
    const [searchQuery, setSearchQuery] = useState('');
    const { showInfo } = useToast();
    const [isSending, setIsSending] = useState(false);
    const [isLoadingMessages, setIsLoadingMessages] = useState(false);
    const [conversationSummary, setConversationSummary] = useState<string | null>(null);
    const [conversationTone, setConversationTone] = useState<{ tone: string, sentiment: string } | null>(null);
    const [isSummarizing, setIsSummarizing] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    // Auto-analyze tone on message change
    useEffect(() => {
        if (messages.length > 2) {
            const analyze = async () => {
                const recentContent = messages.slice(-5).map(m => m.content).join(' ');
                const tone = await messagingAI.analyzeTone(recentContent);
                setConversationTone(tone);
            };
            const timeout = setTimeout(analyze, 2000);
            return () => clearTimeout(timeout);
        } else {
            setConversationTone(null);
        }
    }, [messages]);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        const load = async () => {
            if (selectedConversation && onLoadMessages) {
                setIsLoadingMessages(true);
                try {
                    const loadedMessages = await onLoadMessages(selectedConversation.id);
                    setMessages(loadedMessages);
                    setTimeout(scrollToBottom, 100);
                } catch (error) {
                    logger.error('Failed to load messages:', error, 'MessagingSystem');
                } finally {
                    setIsLoadingMessages(false);
                }
            }
        };
        load();
    }, [selectedConversation, onLoadMessages]);

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const [smartReplies, setSmartReplies] = useState<string[]>([]);
    const [isGeneratingReplies, setIsGeneratingReplies] = useState(false);

    useEffect(() => {
        const generate = async () => {
            if (!messages.length) return;
            const lastMsg = messages[messages.length - 1];

            if (lastMsg.senderId !== currentUserId) {
                setIsGeneratingReplies(true);
                try {
                    const context = selectedConversation?.projectContext || '';
                    const replies = await messagingAI.suggestReplies(lastMsg.content, context);
                    setSmartReplies(replies);
                } catch (error) {
                    logger.error('Failed to generate replies', error, 'MessagingSystem');
                } finally {
                    setIsGeneratingReplies(false);
                }
            } else {
                setSmartReplies([]);
            }
        };

        generate();
    }, [messages, currentUserId, selectedConversation]);

    const handleSummarize = async () => {
        if (!messages.length || isSummarizing) return;
        setIsSummarizing(true);
        try {
            const history = messages.map(m => `${m.senderName}: ${m.content}`).join('\n');
            const summary = await messagingAI.summarizeConversation(history);
            setConversationSummary(summary);
            analytics.trackSummarization(selectedConversation?.id || '', messages.length);
        } catch (error) {
            logger.error('Failed to summarize', error, 'MessagingSystem');
        } finally {
            setIsSummarizing(false);
        }
    };

    const handleSendMessage = async (content?: string) => {
        const msgContent = content || newMessage;
        if (!msgContent.trim() || !selectedConversation || isSending) return;

        // AI Safety Screening
        const safety = await safetyAI.screenContent(msgContent);
        if (!safety.safe) {
            showInfo(`Message blocked: Potentially unsafe content detected (${safety.flaggedWords.join(', ')}).`);
            analytics.trackSafetyIntervention('messaging', safety.score);
            return;
        }

        setIsSending(true);
        const tempId = Date.now().toString();
        const message: Message = {
            id: tempId,
            senderId: currentUserId,
            senderName: 'You',
            content: msgContent,
            timestamp: new Date(),
            read: true,
        };

        setMessages(prev => [...prev, message]);
        setNewMessage('');
        setSmartReplies([]);

        try {
            await onSendMessage?.(selectedConversation.id, msgContent);
        } catch (error) {
            logger.error('Failed to send message:', error, 'MessagingSystem');
        } finally {
            setIsSending(false);
        }
    };

    const filteredConversations = conversations.filter(conv =>
        conv.participantName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        conv.projectContext?.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="flex h-[700px] min-h-[500px] max-h-[calc(100vh-160px)] bg-zinc-950 rounded-[2.5rem] shadow-2xl border border-white/10 overflow-hidden font-body relative">
            <Spotlight className="absolute inset-0 pointer-events-none" size={800} color="rgba(57, 255, 20, 0.05)">
                <div />
            </Spotlight>

            {/* Conversations List */}
            <div className={`w-full md:w-80 lg:w-96 border-r border-white/5 flex flex-col backdrop-blur-md relative z-10 ${selectedConversation ? 'hidden md:flex' : 'flex'}`}>
                {/* Header */}
                <div className="p-8 border-b border-white/5 bg-white/5">
                    <h2 className="text-2xl font-bold text-white mb-6 tracking-tight">Messages</h2>
                    <div className="relative group">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 group-focus-within:text-brand-gold transition-colors" />
                        <input
                            type="text"
                            placeholder="Search chats..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-11 pr-4 py-3 bg-zinc-900/50 border border-white/10 rounded-2xl text-white placeholder-gray-500 focus:outline-none focus:border-brand-gold/50 focus:bg-zinc-900 transition-all text-sm font-medium"
                        />
                    </div>
                </div>

                {/* Conversations */}
                <div className="flex-1 overflow-y-auto luxury-scroll">
                    {filteredConversations.length === 0 ? (
                        <div className="p-12 text-center text-gray-500">
                            <p className="text-sm font-medium">No messages found</p>
                        </div>
                    ) : (
                        filteredConversations.map(conversation => (
                            <div
                                key={conversation.id}
                                onClick={() => setSelectedConversation(conversation)}
                                className={`p-6 border-b border-white/5 cursor-pointer transition-all hover:bg-white/5 ${selectedConversation?.id === conversation.id ? 'bg-white/5 bg-gradient-to-r from-brand-gold/5 to-transparent' : ''
                                    }`}
                            >
                                <div className="flex items-start gap-4">
                                    <div className="relative flex-shrink-0">
                                        {conversation.participantAvatar ? (
                                            <img
                                                src={conversation.participantAvatar}
                                                alt={conversation.participantName}
                                                className="w-12 h-12 rounded-2xl object-cover border border-white/10 grayscale hover:grayscale-0 transition-all duration-500"
                                            />
                                        ) : (
                                            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-brand-gold to-brand-gold/80 flex items-center justify-center font-bold text-white shadow-lg">
                                                {conversation.participantName.charAt(0)}
                                            </div>
                                        )}
                                        {conversation.unreadCount > 0 && (
                                            <div className="absolute -top-1 -right-1 w-5 h-5 bg-brand-gold text-white text-[10px] font-bold rounded-full flex items-center justify-center border-2 border-zinc-950 shadow-lg">
                                                {conversation.unreadCount}
                                            </div>
                                        )}
                                    </div>

                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-start justify-between mb-1">
                                            <h3 className="font-bold text-white truncate text-sm">
                                                {conversation.participantName}
                                            </h3>
                                            {conversation.lastMessage && (
                                                <span className="text-[10px] text-gray-500 flex-shrink-0 ml-2 font-semibold">
                                                    {conversation.lastMessage.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                </span>
                                            )}
                                        </div>
                                        {conversation.projectContext && (
                                            <p className="text-[10px] text-brand-gold/70 font-bold uppercase tracking-widest mb-1 truncate">
                                                {conversation.projectContext}
                                            </p>
                                        )}
                                        {conversation.lastMessage && (
                                            <p className={`text-xs truncate ${conversation.unreadCount > 0 ? 'font-semibold text-white' : 'text-gray-500'}`}>
                                                {conversation.lastMessage.content}
                                            </p>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>

            {/* Chat Area */}
            <div className={`flex-1 flex flex-col backdrop-blur-md relative z-10 bg-zinc-950/20 ${!selectedConversation ? 'hidden md:flex' : 'flex'}`}>
                {selectedConversation ? (
                    <>
                        {/* Chat Header */}
                        <div className="p-6 border-b border-white/5 bg-white/5 backdrop-blur-md">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <button
                                        onClick={() => setSelectedConversation(null)}
                                        className="md:hidden p-2 -ml-2 hover:bg-white/10 rounded-full transition-colors"
                                        title="Back"
                                        aria-label="Back"
                                    >
                                        <ArrowLeft className="w-5 h-5 text-white" />
                                    </button>
                                    {selectedConversation.participantAvatar ? (
                                        <img
                                            src={selectedConversation.participantAvatar}
                                            alt={selectedConversation.participantName}
                                            className="w-12 h-12 rounded-2xl object-cover border border-white/10"
                                        />
                                    ) : (
                                        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-brand-gold to-brand-gold/80 flex items-center justify-center font-bold text-white shadow-lg">
                                            {selectedConversation.participantName.charAt(0)}
                                        </div>
                                    )}
                                    <div>
                                        <h3 className="font-bold text-white text-lg tracking-tight">{selectedConversation.participantName}</h3>
                                        <div className="flex items-center gap-2">
                                            <div className="flex items-center gap-2">
                                                <div className="w-1.5 h-1.5 bg-green-500 rounded-full shadow-[0_0_8px_rgba(34,197,94,0.5)]" />
                                                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Active now</p>
                                            </div>
                                            {conversationTone && (
                                                <div className={`px-2 py-0.5 rounded-full border text-[8px] font-black uppercase tracking-tighter ${conversationTone.sentiment === 'positive' ? 'bg-green-500/10 border-green-500/20 text-green-500' :
                                                    conversationTone.sentiment === 'urgent' ? 'bg-red-500/10 border-red-500/20 text-red-500 animate-pulse' :
                                                        conversationTone.sentiment === 'professional' ? 'bg-blue-500/10 border-blue-500/20 text-blue-500' :
                                                            'bg-gray-500/10 border-gray-500/20 text-gray-500'
                                                    }`}>
                                                    Mood: {conversationTone.tone}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <button
                                        onClick={async () => {
                                            if (!messages.length || isSummarizing) return;
                                            setIsSummarizing(true);
                                            try {
                                                const history = messages.slice(-10).map(m => `${m.senderName}: ${m.content}`).join('\n');
                                                const intent = await schedulingAI.detectSchedulingIntent(history);
                                                if (intent) {
                                                    const suggestions = await schedulingAI.suggestTimes(intent, 5); // Mock 5 events
                                                    if (suggestions.length > 0) {
                                                        const slot = suggestions[0];
                                                        setNewMessage(`How about we schedule a ${intent} on ${slot.date} at ${slot.startTime}?`);
                                                    }
                                                } else {
                                                    showInfo?.('No clear scheduling intent detected yet.');
                                                }
                                            } catch (error) {
                                                logger.error('Scheduling AI failure', error, 'MessagingSystem');
                                            } finally {
                                                setIsSummarizing(false);
                                            }
                                        }}
                                        disabled={isSummarizing || messages.length === 0}
                                        className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-all text-[10px] font-bold uppercase tracking-widest text-gray-300 disabled:opacity-50 disabled:cursor-not-allowed group"
                                    >
                                        <CalendarIcon className="w-3.5 h-3.5 group-hover:text-brand-gold transition-colors" />
                                        Smart Schedule
                                    </button>
                                    <button
                                        onClick={handleSummarize}
                                        disabled={isSummarizing || messages.length === 0}
                                        className="flex items-center gap-2 px-4 py-2 bg-brand-gold/10 hover:bg-brand-gold/20 border border-brand-gold/20 rounded-xl transition-all text-[10px] font-bold uppercase tracking-widest text-brand-gold disabled:opacity-50 disabled:cursor-not-allowed group"
                                    >
                                        <Sparkles className={`w-3.5 h-3.5 ${isSummarizing ? 'animate-spin' : 'group-hover:scale-110 transition-transform'}`} />
                                        {isSummarizing ? 'Analyzing...' : 'AI Summary'}
                                    </button>
                                    <button className="p-2 hover:bg-white/5 rounded-full transition-colors text-gray-500" title="Options">
                                        <MoreVertical className="w-5 h-5" />
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* AI Summary Banner */}
                        <AnimatePresence>
                            {conversationSummary && (
                                <motion.div
                                    initial={{ opacity: 0, y: -20, height: 0 }}
                                    animate={{ opacity: 1, y: 0, height: 'auto' }}
                                    exit={{ opacity: 0, y: -20, height: 0 }}
                                    className="mx-6 mt-6 overflow-hidden"
                                >
                                    <div className="p-6 bg-zinc-900/80 backdrop-blur-md border border-brand-gold/20 rounded-[1.5rem] shadow-xl relative overflow-hidden group">
                                        <div className="absolute top-0 left-0 w-1 h-full bg-brand-gold" />
                                        <div className="flex items-start gap-4">
                                            <div className="w-8 h-8 rounded-xl bg-brand-gold/10 flex items-center justify-center flex-shrink-0">
                                                <Sparkles className="w-4 h-4 text-brand-gold" />
                                            </div>
                                            <div className="flex-1">
                                                <h4 className="text-[10px] font-bold uppercase tracking-widest text-brand-gold mb-2">Conversation Summary</h4>
                                                <p className="text-xs text-gray-300 leading-relaxed font-medium">
                                                    {conversationSummary}
                                                </p>
                                            </div>
                                            <button
                                                onClick={() => setConversationSummary(null)}
                                                className="p-1.5 hover:bg-white/5 rounded-full text-gray-500 transition-colors"
                                                aria-label="Dismiss summary"
                                            >
                                                <CloseIcon className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {/* Messages */}
                        <div className="flex-1 overflow-y-auto p-6 sm:p-10 space-y-6 luxury-scroll">
                            {isLoadingMessages ? (
                                <div className="flex items-center justify-center h-full">
                                    <div className="w-8 h-8 border-2 border-brand-gold border-t-transparent rounded-full animate-spin" />
                                </div>
                            ) : messages.map(message => {
                                const isOwnMessage = message.senderId === currentUserId;
                                return (
                                    <div
                                        key={message.id}
                                        className={`flex ${isOwnMessage ? 'justify-end' : 'justify-start'}`}
                                    >
                                        <div className={`max-w-[85%] sm:max-w-[70%] ${isOwnMessage ? 'order-2' : 'order-1'}`}>
                                            {!isOwnMessage && (
                                                <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2 px-1">{message.senderName}</p>
                                            )}
                                            <div
                                                className={`px-6 py-4 rounded-2xl shadow-lg ${isOwnMessage
                                                    ? 'bg-brand-gold text-white font-medium text-sm'
                                                    : 'bg-zinc-800 text-gray-200 border border-white/5 font-medium text-sm'
                                                    }`}
                                            >
                                                <p className="leading-relaxed">{message.content}</p>
                                                {message.attachments && message.attachments.length > 0 && (
                                                    <div className="mt-4 space-y-2">
                                                        {message.attachments.map((attachment, idx) => (
                                                            <div key={idx} className="flex items-center gap-2 p-2 bg-black/20 rounded-xl text-[10px] font-bold uppercase tracking-widest">
                                                                <Paperclip className="w-3 h-3 text-brand-gold" />
                                                                <span>{attachment.name}</span>
                                                            </div>
                                                        ))}
                                                    </div>
                                                )}
                                            </div>
                                            <p className={`text-[10px] font-bold text-gray-600 mt-2 px-1 uppercase tracking-wider ${isOwnMessage ? 'text-right' : 'text-left'}`}>
                                                {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                            </p>
                                        </div>
                                    </div>
                                );
                            })}

                            {/* Smart Reply Actions */}
                            <AnimatePresence>
                                {(smartReplies.length > 0 || isGeneratingReplies) && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: 10 }}
                                        className="flex flex-wrap justify-end gap-2 px-4 pb-4"
                                    >
                                        <div className="flex items-center gap-2 mb-1 w-full justify-end opacity-60">
                                            <Sparkles className="w-3 h-3 text-brand-gold" />
                                            <span className="text-[9px] uppercase tracking-widest text-brand-gold font-bold">Smart Replies</span>
                                        </div>
                                        {isGeneratingReplies ? (
                                            <div className="flex gap-1 h-9 items-center px-4 bg-zinc-900 border border-white/5 rounded-xl">
                                                <div className="w-1 h-1 bg-brand-gold rounded-full animate-bounce [animation-delay:-0.3s]" />
                                                <div className="w-1 h-1 bg-brand-gold rounded-full animate-bounce [animation-delay:-0.15s]" />
                                                <div className="w-1 h-1 bg-brand-gold rounded-full animate-bounce" />
                                            </div>
                                        ) : (
                                            smartReplies.map((reply, idx) => (
                                                <motion.button
                                                    key={idx}
                                                    whileHover={{ scale: 1.02, backgroundColor: 'rgba(57, 255, 20, 0.2)' }}
                                                    whileTap={{ scale: 0.98 }}
                                                    onClick={() => handleSendMessage(reply)}
                                                    className="px-4 py-2.5 bg-brand-gold/10 text-brand-gold border border-brand-gold/20 rounded-xl text-xs font-bold transition-all backdrop-blur-sm"
                                                >
                                                    {reply}
                                                </motion.button>
                                            ))
                                        )}
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            <div ref={messagesEndRef} />
                        </div>

                        {/* Input Area */}
                        <div className="p-6 border-t border-white/5 bg-zinc-950/40 backdrop-blur-xl">
                            <div className="flex items-end gap-3 sm:gap-4">
                                <button className="p-4 hover:bg-white/5 rounded-2xl transition-all text-gray-400 group border border-transparent hover:border-white/10" title="Attach">
                                    <Paperclip className="w-5 h-5 group-hover:text-brand-gold" />
                                </button>
                                <div className="flex-1 relative">
                                    <textarea
                                        value={newMessage}
                                        onChange={(e) => setNewMessage(e.target.value)}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' && !e.shiftKey) {
                                                e.preventDefault();
                                                handleSendMessage();
                                            }
                                        }}
                                        placeholder="Type your message..."
                                        rows={1}
                                        className="w-full px-6 py-4 bg-zinc-900 border border-white/10 rounded-2xl text-white placeholder-gray-600 focus:outline-none focus:border-brand-gold/50 transition-all resize-none text-sm sm:text-base"
                                    />
                                </div>
                                <button
                                    onClick={() => handleSendMessage()}
                                    disabled={!newMessage.trim()}
                                    className="p-4 sm:px-10 sm:py-4 bg-white text-black font-bold rounded-2xl hover:bg-brand-gold hover:text-white transition-all disabled:opacity-30 disabled:cursor-not-allowed flex-shrink-0 shadow-lg"
                                >
                                    <Send className="w-5 h-5 sm:hidden" />
                                    <span className="hidden sm:inline uppercase tracking-widest text-xs">Send</span>
                                </button>
                            </div>
                        </div>
                    </>
                ) : (
                    <div className="flex-1 flex items-center justify-center">
                        <div className="text-center p-12">
                            <div className="w-24 h-24 bg-white/5 border border-white/10 rounded-[2rem] flex items-center justify-center mx-auto mb-8 shadow-2xl">
                                <Send className="w-10 h-10 text-brand-gold opacity-50" />
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-3 tracking-tight">Your Messages</h3>
                            <p className="text-gray-500 text-sm max-w-[280px] mx-auto font-medium leading-relaxed">Select a conversation to start collaborating with talent and producers.</p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

