import React, { memo } from 'react';
import { motion } from 'framer-motion';
import { Calendar as CalendarIcon, Clock, ChevronRight } from 'lucide-react';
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
        <div className="bg-zinc-900/50 backdrop-blur-xl p-8 rounded-[2.5rem] border border-white/5 shadow-xl flex flex-col h-full group">
            <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-brand-gold/10 flex items-center justify-center">
                        <CalendarIcon className="w-5 h-5 text-brand-gold" />
                    </div>
                    <div>
                        <h3 className="text-xl font-bold text-white tracking-tight">Today's Slate</h3>
                        <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Production Schedule</p>
                    </div>
                </div>
                <button
                    onClick={() => setActiveTab('calendar')}
                    className="p-2 hover:bg-white/5 rounded-xl transition-colors text-gray-400 hover:text-brand-gold flex items-center gap-1 text-xs font-bold uppercase tracking-widest"
                >
                    All Events
                    <ChevronRight className="w-4 h-4" />
                </button>
            </div>

            <div className="space-y-4 flex-1 overflow-y-auto pr-2 custom-scrollbar">
                {filteredEvents.length > 0 ? filteredEvents.slice(0, 3).map((event, idx) => (
                    <motion.div
                        key={event.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className="flex items-center gap-4 p-4 bg-white/5 rounded-2xl border border-white/5 hover:border-brand-gold/30 hover:bg-white/10 cursor-pointer transition-all group/item"
                        onClick={() => setSelectedEvent(event)}
                    >
                        <div className="w-14 h-14 bg-zinc-950 rounded-2xl border border-white/10 flex flex-col items-center justify-center flex-shrink-0 group-hover/item:border-brand-gold/50 transition-colors shadow-xl">
                            <p className="text-[9px] font-bold text-brand-gold uppercase tracking-tighter leading-none mb-1">
                                {event.date.toLocaleDateString('en-US', { month: 'short' })}
                            </p>
                            <p className="text-xl font-black text-white leading-none">{event.date.getDate()}</p>
                        </div>
                        <div className="flex-1 min-w-0 pt-0.5">
                            <div className="flex items-center gap-2 mb-1">
                                <span className={`w-1.5 h-1.5 rounded-full ${event.type === 'audition' ? 'bg-blue-500' :
                                        event.type === 'shoot' ? 'bg-green-500' :
                                            'bg-purple-500'
                                    } shadow-[0_0_8px_currentColor]`} />
                                <p className="text-[9px] font-bold text-gray-500 uppercase tracking-[0.2em]">{event.type}</p>
                            </div>
                            <p className="font-bold text-white truncate text-sm group-hover/item:text-brand-gold transition-colors">{event.title}</p>
                            <div className="flex items-center gap-1.5 mt-1 opacity-60">
                                <Clock className="w-3 h-3 text-gray-400" />
                                <p className="text-[10px] font-medium text-gray-400 uppercase tracking-wide">{event.startTime}</p>
                            </div>
                        </div>
                    </motion.div>
                )) : (
                    <div className="flex flex-col items-center justify-center py-12 opacity-30 text-center">
                        <div className="w-16 h-16 rounded-full border border-dashed border-white/20 flex items-center justify-center mb-4">
                            <CalendarIcon className="w-8 h-8 text-gray-500" />
                        </div>
                        <p className="text-xs font-bold uppercase tracking-widest text-gray-500">No slate for today</p>
                    </div>
                )}
            </div>

            <div className="mt-6 pt-6 border-t border-white/5">
                <div className="flex items-center justify-between text-gray-500">
                    <span className="text-[10px] font-bold uppercase tracking-widest">Active Bookings</span>
                    <span className="text-xs font-black text-white">{filteredEvents.length}</span>
                </div>
            </div>
        </div>
    );
});
