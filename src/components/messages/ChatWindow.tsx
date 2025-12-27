
import { useEffect, useRef } from 'react';
import { useMessaging } from '../../contexts/MessagingContext';
import { useAuth } from '../../contexts/AuthContext';
import { MessageInput } from './MessageInput';
import { ArrowLeft, MoreVertical, Phone, Video } from 'lucide-react';
import { format } from 'date-fns';

export function ChatWindow() {
    const { messages, activeConversationId, conversations, setActiveConversationId, sendMessage } = useMessaging();
    const { user } = useAuth();
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const conversation = conversations.find(c => c.id === activeConversationId);
    const otherParticipant = conversation?.participants.find(p => p.user.id !== user?.id)?.user;

    // Scroll to bottom on new messages
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    if (!conversation || !otherParticipant) {
        return <div className="flex-1 flex items-center justify-center">Loading...</div>;
    }

    // Group messages by date
    const groupedMessages: { [date: string]: typeof messages } = {};
    messages.forEach(msg => {
        const dateKey = format(new Date(msg.created_at), 'yyyy-MM-dd');
        if (!groupedMessages[dateKey]) {
            groupedMessages[dateKey] = [];
        }
        groupedMessages[dateKey].push(msg);
    });

    return (
        <div className="flex flex-col h-full bg-white md:bg-gray-50">
            {/* Header */}
            <div className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 flex-shrink-0 z-10 shadow-sm">
                <div className="flex items-center gap-3">
                    <button
                        onClick={() => setActiveConversationId(null)}
                        className="md:hidden p-2 -ml-2 text-gray-600 hover:bg-gray-100 rounded-full"
                        aria-label="Back to conversations"
                    >
                        <ArrowLeft className="w-5 h-5" />
                    </button>

                    <div className="relative">
                        {otherParticipant.avatar_url ? (
                            <img src={otherParticipant.avatar_url} alt={otherParticipant.full_name} className="w-10 h-10 rounded-full object-cover border border-gray-100" />
                        ) : (
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center text-white font-bold">
                                {otherParticipant.full_name?.[0]}
                            </div>
                        )}
                        <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
                    </div>

                    <div>
                        <h3 className="font-bold text-gray-900 leading-tight">{otherParticipant.full_name}</h3>
                        <p className="text-xs text-green-600 font-medium">Online</p>
                    </div>
                </div>

                <div className="flex items-center gap-1 text-gray-400">
                    <button className="p-2 hover:text-blue-600 hover:bg-gray-100 rounded-full transition-colors" aria-label="Call">
                        <Phone className="w-5 h-5" />
                    </button>
                    <button className="p-2 hover:text-blue-600 hover:bg-gray-100 rounded-full transition-colors" aria-label="Video Call">
                        <Video className="w-5 h-5" />
                    </button>
                    <button className="p-2 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors" aria-label="More options">
                        <MoreVertical className="w-5 h-5" />
                    </button>
                </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-6">
                {Object.keys(groupedMessages).map(dateKey => (
                    <div key={dateKey}>
                        <div className="flex justify-center mb-4">
                            <span className="bg-gray-200 text-gray-600 text-xs py-1 px-3 rounded-full font-medium">
                                {format(new Date(dateKey), 'MMMM d, yyyy')}
                            </span>
                        </div>
                        <div className="space-y-4">
                            {groupedMessages[dateKey].map((msg, index) => {
                                const isMe = msg.sender_id === user?.id;
                                const isContinuous = index > 0 && groupedMessages[dateKey][index - 1].sender_id === msg.sender_id;

                                return (
                                    <div key={msg.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                                        <div className={`flex max-w-[75%] md:max-w-[60%] ${isMe ? 'flex-row-reverse' : 'flex-row'} items-end gap-2`}>
                                            {!isMe && !isContinuous && (
                                                otherParticipant.avatar_url ? (
                                                    <img src={otherParticipant.avatar_url} alt="" className="w-6 h-6 rounded-full mb-1 object-cover" />
                                                ) : (
                                                    <div className="w-6 h-6 rounded-full bg-gray-300 flex items-center justify-center text-[10px] mb-1 font-bold text-gray-600">
                                                        {otherParticipant.full_name[0]}
                                                    </div>
                                                )
                                            )}
                                            {!isMe && isContinuous && <div className="w-6" />} {/* spacer */}

                                            <div className={`
                                        px-4 py-2 rounded-2xl shadow-sm relative group
                                        ${isMe
                                                    ? 'bg-blue-600 text-white rounded-br-none'
                                                    : 'bg-white text-gray-900 border border-gray-200 rounded-bl-none'
                                                }
                                        ${isContinuous ? (isMe ? 'rounded-br-2xl mt-1' : 'rounded-bl-2xl mt-1') : ''}
                                    `}>
                                                <p className="text-sm md:text-base leading-relaxed whitespace-pre-wrap">{msg.content}</p>
                                                <div className={`text-[10px] mt-1 opacity-70 flex items-center justify-end gap-1
                                            ${isMe ? 'text-blue-100' : 'text-gray-400'}
                                        `}>
                                                    {format(new Date(msg.created_at), 'h:mm a')}
                                                    {isMe && (
                                                        <span>
                                                            {msg.is_read ? (
                                                                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                                                </svg>
                                                            ) : (
                                                                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h.01M12 12h.01M19 12h.01M6 12a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0z" />
                                                                </svg>
                                                            )}
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                ))}
                <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <MessageInput onSendMessage={sendMessage} />
        </div>
    );
}
