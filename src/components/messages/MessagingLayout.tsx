import { useMessaging } from '../../contexts/MessagingContext';
import { ConversationList } from './ConversationList';
import { ChatWindow } from './ChatWindow';
import { useAuth } from '../../contexts/AuthContext';
import { MessageSquare, Sparkles } from 'lucide-react';

export function MessagingLayout() {
    const { activeConversationId } = useMessaging();
    const { user } = useAuth();

    if (!user) return null;

    return (
        <div className="h-[calc(100vh-64px)] bg-zinc-950 flex overflow-hidden font-body">
            {/* Sidebar - Hidden on mobile if chat is open */}
            <div className={`
                w-full md:w-80 lg:w-96 bg-zinc-950 border-r border-white/5 flex flex-col z-20
                ${activeConversationId ? 'hidden md:flex' : 'flex'}
            `}>
                <ConversationList />
            </div>

            {/* Main Chat Area - Hidden on mobile if no chat open */}
            <div className={`
                flex-1 flex flex-col bg-zinc-950 relative
                ${!activeConversationId ? 'hidden md:flex' : 'flex'}
            `}>
                {activeConversationId ? (
                    <ChatWindow />
                ) : (
                    <div className="flex-1 flex flex-col items-center justify-center p-8 text-center animate-fade-in">
                        <div className="relative mb-10">
                            <div className="w-24 h-24 bg-white/5 border border-white/10 rounded-[2.5rem] flex items-center justify-center shadow-2xl relative z-10">
                                <MessageSquare className="h-10 w-10 text-brand-gold" />
                            </div>
                            <div className="absolute -top-4 -right-4 w-8 h-8 bg-brand-gold/20 rounded-full blur-xl animate-pulse" />
                        </div>
                        <h3 className="text-3xl font-bold text-white mb-4 tracking-tight">Messenger Inbox</h3>
                        <p className="max-w-xs mx-auto text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500 italic flex items-center justify-center gap-2">
                            <Sparkles className="w-3 h-3 text-brand-gold" />
                            Select a conversation to begin synchronization
                        </p>

                        {/* Ambient background effect for empty state */}
                        <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-20">
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-gold/10 blur-[120px] rounded-full" />
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
