import React, { useMemo, memo } from 'react';
import { Briefcase, Calendar as CalendarIcon, MessageCircle, TrendingUp } from 'lucide-react';

import { Application } from '../ApplicationTracker';
import { CalendarEvent } from '../Calendar';
import { Conversation } from '../MessagingSystem';
import { CastingCall } from '../CastingCallBoard';

interface QuickStatsProps {
    userType: 'talent' | 'producer';
    displayApplications: Application[];
    displayEvents: CalendarEvent[];
    conversations: Conversation[];
    displayCastingCalls: CastingCall[];
    setActiveTab: (tab: 'overview' | 'calendar' | 'applications' | 'messages' | 'opportunities' | 'roster' | 'community' | 'contracts') => void;
}

export const QuickStats: React.FC<QuickStatsProps> = memo(function QuickStats({
    userType,
    displayApplications,
    displayEvents,
    conversations,
    displayCastingCalls,
    setActiveTab,
}) {
    // Memoize stats calculation to prevent recalculation on every render
    const stats = useMemo(() => [
        { id: 'applications', label: 'Active Applications', icon: Briefcase, count: displayApplications.filter(a => ['pending', 'reviewing', 'shortlisted'].includes(a.status)).length },
        { id: 'calendar', label: 'Upcoming Events', icon: CalendarIcon, count: displayEvents.length },
        { id: 'messages', label: 'Unread Messages', icon: MessageCircle, count: conversations.reduce((sum, conv) => sum + conv.unreadCount, 0) },
        { id: 'opportunities', label: userType === 'producer' ? 'Active Listings' : 'New Opportunities', icon: TrendingUp, count: displayCastingCalls.length }
    ], [userType, displayApplications, displayEvents, conversations, displayCastingCalls]);

    return (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {stats.map(stat => {
                const Icon = stat.icon;
                return (
                    <button
                        key={stat.id}
                        onClick={() => setActiveTab(stat.id as 'overview' | 'calendar' | 'applications' | 'messages' | 'opportunities' | 'roster' | 'community' | 'contracts')}
                        className="p-6 bg-white rounded-2xl border border-gray-100 hover:border-brand-gold/50 shadow-sm hover:shadow-xl transition-all text-left group relative overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                            <Icon className="w-16 h-16 text-brand-gold transform rotate-12" />
                        </div>

                        <div className="flex items-center justify-between mb-4 relative z-10">
                            <div className="w-10 h-10 bg-brand-gold/10 rounded-full flex items-center justify-center group-hover:bg-brand-gold group-hover:text-white transition-colors">
                                <Icon className="w-5 h-5 text-brand-gold group-hover:text-white transition-colors" />
                            </div>
                        </div>

                        <div className="relative z-10">
                            <p className="text-3xl font-bold text-gray-900 group-hover:text-brand-gold transition-colors">{stat.count}</p>
                            <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mt-1 group-hover:text-gray-700 transition-colors">{stat.label}</p>
                        </div>
                    </button>
                );
            })}
        </div>
    );
});
