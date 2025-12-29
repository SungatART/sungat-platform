import React, { memo } from 'react';

import { CalendarEvent } from '../Calendar';

interface SchedulePanelProps {
    filteredEvents: CalendarEvent[];
    setActiveTab: (tab: 'overview' | 'calendar' | 'applications' | 'messages' | 'opportunities' | 'roster' | 'community' | 'contracts') => void;
    setSelectedEvent: (event: CalendarEvent) => void;
}

export const SchedulePanel: React.FC<SchedulePanelProps> = memo(function SchedulePanel({
    filteredEvents,
    setActiveTab,
    setSelectedEvent,
}) {
    return (
        <div className="card-glass p-6 rounded-2xl border border-white/10 hover:border-white/20 transition-all">
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-black text-white italic uppercase tracking-tighter">Schedule</h3>
                <button
                    onClick={() => setActiveTab('calendar')}
                    className="text-[10px] font-black text-gray-500 hover:text-white transition-colors uppercase tracking-widest"
                >
                    View Uplink
                </button>
            </div>
            <div className="space-y-3">
                {filteredEvents.length > 0 ? filteredEvents.slice(0, 3).map(event => (
                    <div
                        key={event.id}
                        className="flex items-start gap-3 p-3 bg-white/5 rounded-lg border border-white/5 hover:bg-white/10 cursor-pointer transition-colors group"
                        onClick={() => setSelectedEvent(event)}
                    >
                        <div className="w-12 h-12 bg-white text-black rounded-lg flex flex-col items-center justify-center flex-shrink-0 shadow-[0_0_15px_rgba(255,255,255,0.15)] group-hover:shadow-[0_0_20px_rgba(255,255,255,0.3)] transition-all">
                            <p className="text-[10px] font-black uppercase tracking-widest">{event.date.toLocaleDateString('en-US', { month: 'short' })}</p>
                            <p className="text-lg font-black">{event.date.getDate()}</p>
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="font-bold text-white truncate">{event.title}</p>
                            <p className="text-[10px] font-black uppercase text-gray-500 group-hover:text-tv-green transition-colors">{event.startTime}</p>
                        </div>
                    </div>
                )) : (
                    <div className="text-center py-6 text-gray-600 font-bold text-[10px] uppercase tracking-widest bg-white/5 rounded-xl border border-dashed border-white/10">
                        No Matches Found
                    </div>
                )}
            </div>
        </div>
    );
});
