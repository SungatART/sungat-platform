
import { useEffect } from 'react';
import { useMessaging } from '../../contexts/MessagingContext';
import { ConversationList } from './ConversationList';
import { ChatWindow } from './ChatWindow';
import { useAuth } from '../../contexts/AuthContext';

export function MessagingLayout() {
    const { activeConversationId, setActiveConversationId } = useMessaging();
    const { user } = useAuth();

    // Mobile responsive logic
    // If activeConversationId is set, show ChatWindow (on mobile).
    // Otherwise show ConversationList.
    // On desktop, show both.

    // Clean up active conversation when unmounting or navigating away?
    // Maybe not, persistence is nice.

    if (!user) return null;

    return (
        <div className="h-[calc(100vh-64px)] bg-gray-50 flex overflow-hidden">
            {/* Sidebar - Hidden on mobile if chat is open */}
            <div className={`
        w-full md:w-80 lg:w-96 bg-white border-r border-gray-200 flex flex-col z-20
        ${activeConversationId ? 'hidden md:flex' : 'flex'}
      `}>
                <ConversationList />
            </div>

            {/* Main Chat Area - Hidden on mobile if no chat open */}
            <div className={`
        flex-1 flex flex-col bg-gray-50 relative
        ${!activeConversationId ? 'hidden md:flex' : 'flex'}
      `}>
                {activeConversationId ? (
                    <ChatWindow />
                ) : (
                    <div className="flex-1 flex flex-col items-center justify-center text-gray-400 p-8 text-center animate-fade-in">
                        <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mb-4">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-bold text-gray-700 mb-2">Your Messages</h3>
                        <p className="max-w-xs mx-auto">Select a conversation to start chatting or connect with someone new.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
