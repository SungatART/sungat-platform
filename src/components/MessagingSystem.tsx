import { useState, useRef, useEffect } from 'react';
import { Send, Paperclip, Image as ImageIcon, Smile, MoreVertical, Search, ArrowLeft } from 'lucide-react';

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
    onSendMessage?: (conversationId: string, content: string) => void;
    onLoadMessages?: (conversationId: string) => Message[];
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
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        if (selectedConversation && onLoadMessages) {
            const loadedMessages = onLoadMessages(selectedConversation.id);
            setMessages(loadedMessages);
            scrollToBottom();
        }
    }, [selectedConversation, onLoadMessages]);

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSendMessage = () => {
        if (!newMessage.trim() || !selectedConversation) return;

        const message: Message = {
            id: Date.now().toString(),
            senderId: currentUserId,
            senderName: 'You',
            content: newMessage,
            timestamp: new Date(),
            read: true,
        };

        setMessages([...messages, message]);
        onSendMessage?.(selectedConversation.id, newMessage);
        setNewMessage('');
    };

    const filteredConversations = conversations.filter(conv =>
        conv.participantName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        conv.projectContext?.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="flex h-[600px] min-h-[500px] max-h-[calc(100vh-160px)] bg-white rounded-2xl shadow-lg border-2 border-gray-200 overflow-hidden font-montserrat">
            {/* Conversations List */}
            <div className={`w-full md:w-96 border-r-2 border-gray-200 flex-col ${selectedConversation ? 'hidden md:flex' : 'flex'}`}>
                {/* Header */}
                <div className="p-6 border-b-2 border-gray-200 bg-black text-white">
                    <h2 className="text-2xl font-black mb-4">Messages</h2>
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search conversations..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-10 pr-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-white/40 transition-colors"
                        />
                    </div>
                </div>

                {/* Conversations */}
                <div className="flex-1 overflow-y-auto">
                    {filteredConversations.length === 0 ? (
                        <div className="p-8 text-center text-gray-500">
                            <p>No conversations found</p>
                        </div>
                    ) : (
                        filteredConversations.map(conversation => (
                            <div
                                key={conversation.id}
                                onClick={() => setSelectedConversation(conversation)}
                                className={`p-4 border-b border-gray-200 cursor-pointer transition-colors hover:bg-gray-50 ${selectedConversation?.id === conversation.id ? 'bg-gray-100' : ''
                                    }`}
                            >
                                <div className="flex items-start gap-3">
                                    <div className="relative flex-shrink-0">
                                        {conversation.participantAvatar ? (
                                            <img
                                                src={conversation.participantAvatar}
                                                alt={conversation.participantName}
                                                className="w-12 h-12 rounded-full object-cover"
                                            />
                                        ) : (
                                            <div className="w-12 h-12 rounded-full bg-black text-white flex items-center justify-center font-bold">
                                                {conversation.participantName.charAt(0)}
                                            </div>
                                        )}
                                        {conversation.unreadCount > 0 && (
                                            <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
                                                {conversation.unreadCount}
                                            </div>
                                        )}
                                    </div>

                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-start justify-between mb-1">
                                            <h3 className="font-bold text-gray-900 truncate">
                                                {conversation.participantName}
                                            </h3>
                                            {conversation.lastMessage && (
                                                <span className="text-xs text-gray-500 flex-shrink-0 ml-2">
                                                    {conversation.lastMessage.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                </span>
                                            )}
                                        </div>
                                        {conversation.participantRole && (
                                            <p className="text-xs text-gray-500 mb-1">{conversation.participantRole}</p>
                                        )}
                                        {conversation.projectContext && (
                                            <p className="text-xs text-blue-600 font-semibold mb-1">
                                                Re: {conversation.projectContext}
                                            </p>
                                        )}
                                        {conversation.lastMessage && (
                                            <p className={`text-sm truncate ${conversation.unreadCount > 0 ? 'font-semibold text-gray-900' : 'text-gray-600'}`}>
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
            <div className={`flex-1 flex-col ${!selectedConversation ? 'hidden md:flex' : 'flex'}`}>
                {selectedConversation ? (
                    <>
                        {/* Chat Header */}
                        <div className="p-6 border-b-2 border-gray-200 bg-gray-50">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <button
                                        onClick={() => setSelectedConversation(null)}
                                        className="md:hidden p-2 -ml-2 hover:bg-gray-200 rounded-lg transition-colors"
                                        title="Back to conversations"
                                        aria-label="Back to conversations"
                                    >
                                        <ArrowLeft className="w-5 h-5 text-gray-600" />
                                    </button>
                                    {selectedConversation.participantAvatar ? (
                                        <img
                                            src={selectedConversation.participantAvatar}
                                            alt={selectedConversation.participantName}
                                            className="w-12 h-12 rounded-full object-cover"
                                        />
                                    ) : (
                                        <div className="w-12 h-12 rounded-full bg-black text-white flex items-center justify-center font-bold text-lg">
                                            {selectedConversation.participantName.charAt(0)}
                                        </div>
                                    )}
                                    <div>
                                        <h3 className="font-black text-gray-900">{selectedConversation.participantName}</h3>
                                        {selectedConversation.participantRole && (
                                            <p className="text-sm text-gray-600">{selectedConversation.participantRole}</p>
                                        )}
                                        {selectedConversation.projectContext && (
                                            <p className="text-xs text-blue-600 font-semibold">
                                                Re: {selectedConversation.projectContext}
                                            </p>
                                        )}
                                    </div>
                                </div>
                                <button className="p-2 hover:bg-gray-200 rounded-lg transition-colors">
                                    <MoreVertical className="w-5 h-5 text-gray-600" />
                                </button>
                            </div>
                        </div>

                        {/* Messages */}
                        <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gray-50">
                            {messages.map(message => {
                                const isOwnMessage = message.senderId === currentUserId;
                                return (
                                    <div
                                        key={message.id}
                                        className={`flex ${isOwnMessage ? 'justify-end' : 'justify-start'}`}
                                    >
                                        <div className={`max-w-[70%] ${isOwnMessage ? 'order-2' : 'order-1'}`}>
                                            {!isOwnMessage && (
                                                <p className="text-xs text-gray-500 mb-1 px-4">{message.senderName}</p>
                                            )}
                                            <div
                                                className={`px-4 py-3 rounded-2xl ${isOwnMessage
                                                    ? 'bg-black text-white rounded-br-none'
                                                    : 'bg-white text-gray-900 border-2 border-gray-200 rounded-bl-none'
                                                    }`}
                                            >
                                                <p className="text-sm leading-relaxed">{message.content}</p>
                                                {message.attachments && message.attachments.length > 0 && (
                                                    <div className="mt-2 space-y-2">
                                                        {message.attachments.map((attachment, idx) => (
                                                            <div key={idx} className="flex items-center gap-2 text-xs">
                                                                <Paperclip className="w-3 h-3" />
                                                                <span>{attachment.name}</span>
                                                            </div>
                                                        ))}
                                                    </div>
                                                )}
                                            </div>
                                            <p className={`text-xs text-gray-500 mt-1 px-4 ${isOwnMessage ? 'text-right' : 'text-left'}`}>
                                                {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                            </p>
                                        </div>
                                    </div>
                                );
                            })}
                            <div ref={messagesEndRef} />
                        </div>

                        {/* Input Area */}
                        <div className="p-6 border-t-2 border-gray-200 bg-white">
                            <div className="flex items-end gap-3">
                                <button className="p-3 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0">
                                    <Paperclip className="w-5 h-5 text-gray-600" />
                                </button>
                                <button className="p-3 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0">
                                    <ImageIcon className="w-5 h-5 text-gray-600" />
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
                                        placeholder="Type a message..."
                                        rows={1}
                                        className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:border-black transition-colors resize-none"
                                    />
                                </div>
                                <button className="p-3 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0">
                                    <Smile className="w-5 h-5 text-gray-600" />
                                </button>
                                <button
                                    onClick={handleSendMessage}
                                    disabled={!newMessage.trim()}
                                    className="px-6 py-3 bg-black text-white font-semibold rounded-xl hover:bg-gray-900 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex-shrink-0"
                                >
                                    <Send className="w-5 h-5" />
                                </button>
                            </div>
                        </div>
                    </>
                ) : (
                    <div className="flex-1 flex items-center justify-center bg-gray-50">
                        <div className="text-center">
                            <div className="w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Send className="w-10 h-10 text-gray-400" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-2">Select a Conversation</h3>
                            <p className="text-gray-600">Choose a conversation from the list to start messaging</p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
