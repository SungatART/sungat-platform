import { useMessaging } from '../../contexts/MessagingContext';
import { useAuth } from '../../contexts/AuthContext';
import { Search } from 'lucide-react';
import { useState } from 'react';
import { formatDistanceToNow } from 'date-fns';

export function ConversationList() {
    const { conversations, activeConversationId, setActiveConversationId, loading } = useMessaging();
    const { user } = useAuth();
    const [searchTerm, setSearchTerm] = useState('');

    const filteredConversations = conversations.filter(conv => {
        // Find the other participant's name
        const otherParticipant = conv.participants.find(p => p.user.id !== user?.id)?.user;
        const name = otherParticipant?.full_name || 'Unknown User';
        return name.toLowerCase().includes(searchTerm.toLowerCase());
    });

    if (loading && conversations.length === 0) {
        return (
            <div className="flex-1 p-4 space-y-4">
                {[1, 2, 3].map(i => (
                    <div key={i} className="flex gap-3 animate-pulse">
                        <div className="w-12 h-12 bg-gray-200 rounded-full" />
                        <div className="flex-1 space-y-2">
                            <div className="h-4 bg-gray-200 rounded w-3/4" />
                            <div className="h-3 bg-gray-200 rounded w-1/2" />
                        </div>
                    </div>
                ))}
            </div>
        );
    }

    return (
        <div className="flex flex-col h-full">
            <div className="p-4 border-b border-gray-100">
                <h2 className="text-xl font-bold mb-4">Messages</h2>
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search conversations..."
                        className="w-full pl-9 pr-4 py-2 bg-gray-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-black/5"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            <div className="flex-1 overflow-y-auto">
                {filteredConversations.length === 0 ? (
                    <div className="p-8 text-center text-gray-500 text-sm">
                        No conversations found.
                    </div>
                ) : (
                    <div className="divide-y divide-gray-50">
                        {filteredConversations.map(conv => {
                            const otherParticipant = conv.participants.find(p => p.user.id !== user?.id)?.user;
                            const isActive = conv.id === activeConversationId;
                            const lastMessage = conv.last_message;
                            const isUnread = (conv.unread_count || 0) > 0;

                            return (
                                <button
                                    key={conv.id}
                                    onClick={() => setActiveConversationId(conv.id)}
                                    className={`w-full p-4 flex items-start gap-3 hover:bg-gray-50 transition-colors text-left
                            ${isActive ? 'bg-blue-50 border-r-2 border-blue-500' : ''}
                        `}
                                >
                                    <div className="relative">
                                        {otherParticipant?.avatar_url ? (
                                            <img src={otherParticipant.avatar_url} alt={otherParticipant.full_name} className="w-12 h-12 rounded-full object-cover border border-gray-200" />
                                        ) : (
                                            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center text-white font-bold text-lg">
                                                {otherParticipant?.full_name?.[0] || '?'}
                                            </div>
                                        )}
                                        {/* Online status indicator could go here */}
                                    </div>

                                    <div className="flex-1 min-w-0">
                                        <div className="flex justify-between items-baseline mb-1">
                                            <span className={`font-semibold truncate ${isUnread ? 'text-black' : 'text-gray-700'}`}>
                                                {otherParticipant?.full_name || 'Unknown User'}
                                            </span>
                                            {lastMessage && (
                                                <span className={`text-xs whitespace-nowrap ml-2 ${isUnread ? 'text-blue-600 font-bold' : 'text-gray-400'}`}>
                                                    {formatDistanceToNow(new Date(lastMessage.created_at), { addSuffix: false }).replace('about ', '')}
                                                </span>
                                            )}
                                        </div>
                                        <div className="flex justify-between gap-2">
                                            <p className={`text-sm truncate ${isUnread ? 'text-black font-medium' : 'text-gray-500'}`}>
                                                {lastMessage?.sender_id === user?.id && <span className="text-gray-400 font-normal">You: </span>}
                                                {lastMessage?.content || 'Started a conversation'}
                                            </p>
                                            {isUnread && (
                                                <span className="w-2.5 h-2.5 bg-blue-600 rounded-full flex-shrink-0 mt-1.5" />
                                            )}
                                        </div>
                                    </div>
                                </button>
                            );
                        })}
                    </div>
                )}
            </div>
        </div>
    );
}
