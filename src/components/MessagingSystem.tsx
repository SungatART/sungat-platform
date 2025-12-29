import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Paperclip, MoreVertical, Search, ArrowLeft, Sparkles, X as CloseIcon } from 'lucide-react';
import { messagingAI } from '../lib/ai/messagingAI';
import { analytics } from '../services/analyticsService';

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
    const [isSending, setIsSending] = useState(false);
    const [isLoadingMessages, setIsLoadingMessages] = useState(false);
    const [conversationSummary, setConversationSummary] = useState<string | null>(null);
    const [isSummarizing, setIsSummarizing] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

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
                    console.error('Failed to load messages:', error);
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
        // Generate smart replies if last message is from counterparty
        const generate = async () => {
            if (!messages.length) return;
            const lastMsg = messages[messages.length - 1];

            if (lastMsg.senderId !== currentUserId) {
                setIsGeneratingReplies(true);
                try {
                    // Context could be project name or previous messages
                    const context = selectedConversation?.projectContext || '';
                    const replies = await messagingAI.suggestReplies(lastMsg.content, context);
                    setSmartReplies(replies);
                } catch (error) {
                    console.error('Failed to generate replies', error);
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
            console.error('Failed to summarize', error);
        } finally {
            setIsSummarizing(false);
        }
    };

    const handleSendMessage = async (content?: string) => {
        const msgContent = content || newMessage;
        if (!msgContent.trim() || !selectedConversation || isSending) return;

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
        setSmartReplies([]); // Clear replies after sending

        try {
            await onSendMessage?.(selectedConversation.id, msgContent);
        } catch (error) {
            console.error('Failed to send message:', error);
            // Optionally remove the message or show error
        } finally {
            setIsSending(false);
        }
    };

    const filteredConversations = conversations.filter(conv =>
        conv.participantName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        conv.projectContext?.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="flex h-[600px] min-h-[500px] max-h-[calc(100vh-160px)] bg-void rounded-2xl shadow-2xl border border-white/10 overflow-hidden font-body relative">
            {/* Ambient Background Partials */}
            <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-tv-green/5 blur-3xl pointer-events-none" />

            {/* Conversations List */}
            <div className={`w-full md:w-80 lg:w-96 border-r border-white/10 flex-col backdrop-blur-xl relative z-10 ${selectedConversation ? 'hidden md:flex' : 'flex'}`}>
                {/* Header */}
                <div className="p-6 border-b border-white/10 bg-black/40">
                    <h2 className="text-xl sm:text-2xl font-display font-black text-white mb-4 uppercase tracking-tight">Direct Access</h2>
                    <div className="relative group">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 group-focus-within:text-tv-green transition-colors" />
                        <input
                            type="text"
                            placeholder="Find transmission..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-600 focus:outline-none focus:border-tv-green focus:bg-white/10 transition-all text-sm"
                        />
                    </div>
                </div>

                {/* Conversations */}
                <div className="flex-1 overflow-y-auto luxury-scroll">
                    {filteredConversations.length === 0 ? (
                        <div className="p-8 text-center text-gray-500">
                            <p className="text-xs font-bold uppercase tracking-widest">No Transmissions</p>
                        </div>
                    ) : (
                        filteredConversations.map(conversation => (
                            <div
                                key={conversation.id}
                                onClick={() => setSelectedConversation(conversation)}
                                className={`p-4 border-b border-white/5 cursor-pointer transition-all hover:bg-white/5 ${selectedConversation?.id === conversation.id ? 'bg-white/10 border-l-4 border-l-tv-green' : ''
                                    }`}
                            >
                                <div className="flex items-start gap-3">
                                    <div className="relative flex-shrink-0">
                                        {conversation.participantAvatar ? (
                                            <img
                                                src={conversation.participantAvatar}
                                                alt={conversation.participantName}
                                                className="w-12 h-12 rounded-full object-cover border border-white/20"
                                            />
                                        ) : (
                                            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-tv-green to-white flex items-center justify-center font-black text-black">
                                                {conversation.participantName.charAt(0)}
                                            </div>
                                        )}
                                        {conversation.unreadCount > 0 && (
                                            <div className="absolute -top-1 -right-1 w-5 h-5 bg-tv-green text-black text-[10px] font-black rounded-full flex items-center justify-center border-2 border-void">
                                                {conversation.unreadCount}
                                            </div>
                                        )}
                                    </div>

                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-start justify-between mb-1">
                                            <h3 className="font-bold text-white truncate text-sm">
                                                {conversation.participantName.toUpperCase()}
                                            </h3>
                                            {conversation.lastMessage && (
                                                <span className="text-[10px] text-gray-500 flex-shrink-0 ml-2 font-bold uppercase">
                                                    {conversation.lastMessage.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                </span>
                                            )}
                                        </div>
                                        {conversation.projectContext && (
                                            <p className="text-[10px] text-tv-green font-black uppercase tracking-widest mb-1 truncate">
                                                ID: {conversation.projectContext}
                                            </p>
                                        )}
                                        {conversation.lastMessage && (
                                            <p className={`text-xs truncate ${conversation.unreadCount > 0 ? 'font-bold text-white' : 'text-gray-500'}`}>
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
            <div className={`flex-1 flex-col backdrop-blur-md relative z-10 ${!selectedConversation ? 'hidden md:flex' : 'flex'}`}>
                {selectedConversation ? (
                    <>
                        {/* Chat Header */}
                        <div className="p-4 sm:p-6 border-b border-white/10 bg-black/20 backdrop-blur-sm">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <button
                                        onClick={() => setSelectedConversation(null)}
                                        className="md:hidden p-2 -ml-2 hover:bg-white/10 rounded-lg transition-colors"
                                        title="Back to conversations"
                                        aria-label="Back to conversations"
                                    >
                                        <ArrowLeft className="w-5 h-5 text-white" />
                                    </button>
                                    {selectedConversation.participantAvatar ? (
                                        <img
                                            src={selectedConversation.participantAvatar}
                                            alt={selectedConversation.participantName}
                                            className="w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover border border-white/20"
                                        />
                                    ) : (
                                        <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-tv-green flex items-center justify-center font-black text-black text-lg">
                                            {selectedConversation.participantName.charAt(0)}
                                        </div>
                                    )}
                                    <div>
                                        <h3 className="font-display font-black text-white text-base sm:text-lg tracking-tight">{selectedConversation.participantName.toUpperCase()}</h3>
                                        <div className="flex items-center gap-2">
                                            <div className="w-1.5 h-1.5 bg-tv-green rounded-full animate-pulse" />
                                            <p className="text-[10px] font-black uppercase tracking-widest text-tv-green">Active Signal</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2">
                                    <button
                                        onClick={handleSummarize}
                                        disabled={isSummarizing || messages.length === 0}
                                        className="flex items-center gap-2 px-3 py-1.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg transition-all text-[10px] font-black uppercase tracking-widest text-tv-green disabled:opacity-50 disabled:cursor-not-allowed group"
                                        title="AI Summarize Transmission"
                                    >
                                        <Sparkles className={`w-3.5 h-3.5 ${isSummarizing ? 'animate-spin' : 'group-hover:scale-110 transition-transform'}`} />
                                        {isSummarizing ? 'Processing...' : 'Summarize'}
                                    </button>
                                    <button className="p-2 hover:bg-white/10 rounded-lg transition-colors" title="Settings" aria-label="Settings">
                                        <MoreVertical className="w-5 h-5 text-gray-500" />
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
                                    className="mx-4 sm:mx-8 mt-4 overflow-hidden"
                                >
                                    <div className="p-4 bg-tv-green/10 border border-tv-green/20 rounded-xl relative group backdrop-blur-md">
                                        {/* Cinematic Scanline Effect */}
                                        <div className="absolute inset-0 pointer-events-none opacity-20 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%]" />

                                        <div className="flex items-start gap-3 relative z-10">
                                            <div className="w-8 h-8 rounded-lg bg-tv-green/20 flex items-center justify-center flex-shrink-0 border border-tv-green/30 shadow-glow-tv-green/20">
                                                <Sparkles className="w-4 h-4 text-tv-green" />
                                            </div>
                                            <div className="flex-1">
                                                <div className="flex items-center gap-2 mb-1">
                                                    <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-tv-green">AI Transmission Summary</h4>
                                                    <div className="h-[1px] flex-1 bg-tv-green/20" />
                                                </div>
                                                <p className="text-xs text-white/90 leading-relaxed font-medium">
                                                    {conversationSummary}
                                                </p>
                                            </div>
                                            <button
                                                onClick={() => setConversationSummary(null)}
                                                className="p-1.5 hover:bg-tv-green/20 rounded-lg text-tv-green flex-shrink-0 transition-colors"
                                                aria-label="Close summary"
                                                title="Close summary"
                                            >
                                                <CloseIcon className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {/* Messages */}
                        <div className="flex-1 overflow-y-auto p-4 sm:p-8 space-y-6 luxury-scroll bg-black/10">
                            {isLoadingMessages ? (
                                <div className="flex items-center justify-center h-full">
                                    <div className="w-8 h-8 border-2 border-tv-green border-t-transparent rounded-full animate-spin"></div>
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
                                                <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1.5 px-4">{message.senderName}</p>
                                            )}
                                            <div
                                                className={`px-4 sm:px-6 py-3 sm:py-4 rounded-2xl shadow-sm ${isOwnMessage
                                                    ? 'bg-tv-green text-black font-medium text-sm sm:text-base rounded-br-none'
                                                    : 'bg-white/5 text-white border border-white/10 rounded-bl-none'
                                                    }`}
                                            >
                                                <p className="text-sm sm:text-base leading-relaxed">{message.content}</p>
                                                {message.attachments && message.attachments.length > 0 && (
                                                    <div className="mt-3 space-y-2">
                                                        {message.attachments.map((attachment, idx) => (
                                                            <div key={idx} className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest">
                                                                <Paperclip className="w-3 h-3" />
                                                                <span>{attachment.name}</span>
                                                            </div>
                                                        ))}
                                                    </div>
                                                )}
                                            </div>
                                            <p className={`text-[10px] font-bold text-gray-600 mt-2 px-4 uppercase tracking-tighter ${isOwnMessage ? 'text-right' : 'text-left'}`}>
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
                                            <div className="h-[1px] w-8 bg-purple-500/30" />
                                            <Sparkles className="w-3 h-3 text-purple-400" />
                                            <span className="text-[9px] uppercase tracking-widest text-purple-400 font-bold">AI Response Signal</span>
                                        </div>
                                        {isGeneratingReplies ? (
                                            <motion.div
                                                animate={{ opacity: [0.4, 0.7, 0.4] }}
                                                transition={{ duration: 1.5, repeat: Infinity }}
                                                className="bg-purple-500/5 h-9 w-32 rounded-xl border border-purple-500/10 flex items-center justify-center"
                                            >
                                                <div className="flex gap-1">
                                                    <div className="w-1 h-1 bg-purple-400 rounded-full animate-bounce [animation-delay:-0.3s]" />
                                                    <div className="w-1 h-1 bg-purple-400 rounded-full animate-bounce [animation-delay:-0.15s]" />
                                                    <div className="w-1 h-1 bg-purple-400 rounded-full animate-bounce" />
                                                </div>
                                            </motion.div>
                                        ) : (
                                            smartReplies.map((reply, idx) => (
                                                <motion.button
                                                    key={idx}
                                                    initial={{ opacity: 0, scale: 0.9, x: 10 }}
                                                    animate={{ opacity: 1, scale: 1, x: 0 }}
                                                    transition={{ delay: idx * 0.1 }}
                                                    whileHover={{ scale: 1.05, backgroundColor: 'rgba(168, 85, 247, 0.2)' }}
                                                    whileTap={{ scale: 0.95 }}
                                                    onClick={() => handleSendMessage(reply)}
                                                    className="px-4 py-2.5 bg-purple-500/10 text-purple-200 border border-purple-500/20 rounded-xl text-xs font-bold transition-all backdrop-blur-sm flex items-center gap-2 group/reply"
                                                >
                                                    <span className="w-1 h-1 bg-purple-400 rounded-full group-hover/reply:animate-ping" />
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
                        <div className="p-4 sm:p-6 border-t border-white/10 bg-black/40 backdrop-blur-xl">
                            <div className="flex items-end gap-2 sm:gap-4">
                                <button className="p-3 hover:bg-white/5 rounded-xl transition-colors flex-shrink-0 border border-transparent hover:border-white/10" title="Attach file" aria-label="Attach file">
                                    <Paperclip className="w-5 h-5 text-gray-400" />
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
                                        placeholder="Transmit signal..."
                                        rows={1}
                                        className="w-full px-4 sm:px-6 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-600 focus:outline-none focus:border-tv-green focus:bg-white/10 transition-all resize-none text-sm sm:text-base"
                                    />
                                </div>
                                <button
                                    onClick={() => handleSendMessage()}
                                    disabled={!newMessage.trim()}
                                    className="p-3 sm:px-6 sm:py-3 bg-tv-green text-black font-black rounded-xl hover:bg-white transition-all disabled:opacity-30 disabled:cursor-not-allowed flex-shrink-0 shadow-glow-white active:scale-95"
                                >
                                    <Send className="w-5 h-5 sm:hidden" />
                                    <span className="hidden sm:inline uppercase tracking-widest text-xs">Transmit</span>
                                </button>
                            </div>
                        </div>
                    </>
                ) : (
                    <div className="flex-1 flex items-center justify-center bg-black/20">
                        <div className="text-center p-8">
                            <div className="w-20 h-20 bg-white/5 border border-white/10 rounded-full flex items-center justify-center mx-auto mb-6 shadow-glow-white/10">
                                <Send className="w-8 h-8 text-tv-green animate-pulse" />
                            </div>
                            <h3 className="text-xl sm:text-2xl font-display font-black text-white mb-2 uppercase tracking-tight">Vanguard Communications</h3>
                            <p className="text-gray-500 text-sm sm:text-base max-w-xs mx-auto italic font-medium">Select a secure channel to begin creative synchronization.</p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
