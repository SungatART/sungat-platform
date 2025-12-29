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
        { id: 'applications', label: 'Active Apps', icon: Briefcase, count: displayApplications.filter(a => ['pending', 'reviewing', 'shortlisted'].includes(a.status)).length },
        { id: 'calendar', label: 'Schedule', icon: CalendarIcon, count: displayEvents.length },
        { id: 'messages', label: 'Transmissions', icon: MessageCircle, count: conversations.reduce((sum, conv) => sum + conv.unreadCount, 0) },
        { id: 'opportunities', label: userType === 'producer' ? 'Projects' : 'Hiring Now', icon: TrendingUp, count: displayCastingCalls.length }
    ], [userType, displayApplications, displayEvents, conversations, displayCastingCalls]);

    return (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {stats.map(stat => {
                const Icon = stat.icon;
                return (
                    <button
                        key={stat.id}
                        onClick={() => setActiveTab(stat.id as 'overview' | 'calendar' | 'applications' | 'messages' | 'opportunities' | 'roster' | 'community' | 'contracts')}
                        className="card-glass p-5 sm:p-6 rounded-2xl border-white/5 hover:border-tv-green/30 transition-all text-left group"
                    >
                        <div className="flex items-center justify-between mb-3">
                            <Icon className="w-5 h-5 text-gray-500 group-hover:text-tv-green transition-colors" />
                            <div className="w-1.5 h-1.5 bg-white/10 rounded-full group-hover:bg-tv-green transition-colors" />
                        </div>
                        <p className="text-[28px] sm:text-3xl font-display font-black text-white leading-none">{stat.count}</p>
                        <p className="text-[9px] font-black text-gray-500 uppercase tracking-widest mt-2">{stat.label}</p>
                    </button>
                );
            })}
        </div>
    );
});
