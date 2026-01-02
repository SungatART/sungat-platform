import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, Clock, MapPin, Users, Plus, X, AlertTriangle, Sparkles } from 'lucide-react';
import { calendarService } from '../services/calendarService';
import { useAuth } from '../contexts/AuthContext';

export interface CalendarEvent {
    id: string;
    title: string;
    date: Date;
    startTime: string;
    endTime: string;
    type: 'audition' | 'shoot' | 'meeting' | 'availability';
    location?: string;
    participants?: string[];
    status: 'confirmed' | 'pending' | 'cancelled';
}

interface CalendarProps {
    events?: CalendarEvent[];
    onEventClick?: (event: CalendarEvent) => void;
    onDateClick?: (date: Date) => void;
    onAddEvent?: (event: Omit<CalendarEvent, 'id'>) => void;
}

export function Calendar({ events = [], onEventClick, onDateClick, onAddEvent }: CalendarProps) {
    const [currentDate, setCurrentDate] = useState(new Date());
    const [isAddingEvent, setIsAddingEvent] = useState(false);
    const [selectedDateForAdd, setSelectedDateForAdd] = useState<Date>(new Date());

    const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'];

    const daysInMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate();
    const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay();

    const previousMonth = () => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1));
    };

    const nextMonth = () => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1));
    };

    const getEventsForDate = (day: number) => {
        const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
        return events.filter(event =>
            event.date.getDate() === date.getDate() &&
            event.date.getMonth() === date.getMonth() &&
            event.date.getFullYear() === date.getFullYear()
        );
    };

    const getEventColor = (type: CalendarEvent['type']) => {
        switch (type) {
            case 'audition': return 'bg-blue-500';
            case 'shoot': return 'bg-green-500';
            case 'meeting': return 'bg-purple-500';
            case 'availability': return 'bg-gray-500';
            default: return 'bg-gray-500';
        }
    };

    const renderCalendarDays = () => {
        const days = [];

        // Empty cells for days before month starts
        for (let i = 0; i < firstDayOfMonth; i++) {
            days.push(<div key={`empty-${i}`} className="h-28 bg-zinc-900/30"></div>);
        }

        // Days of the month
        for (let day = 1; day <= daysInMonth; day++) {
            const dayEvents = getEventsForDate(day);
            const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
            const isToday = new Date().getDate() === day &&
                new Date().getMonth() === currentDate.getMonth() &&
                new Date().getFullYear() === currentDate.getFullYear();

            days.push(
                <div
                    key={day}
                    onClick={() => {
                        onDateClick?.(date);
                        setSelectedDateForAdd(date);
                        if (onAddEvent) setIsAddingEvent(true);
                    }}
                    className={`h-28 p-3 cursor-pointer transition-all group relative border-b border-r border-white/5 ${isToday
                        ? 'bg-brand-gold/10'
                        : 'bg-zinc-900/50 hover:bg-white/5'
                        }`}
                >
                    <div className="flex justify-between items-start mb-2">
                        <div className={`text-sm font-bold ${isToday ? 'text-brand-gold' : 'text-gray-400 group-hover:text-white'}`}>
                            {day}
                        </div>
                        <Plus className="w-3 h-3 text-brand-gold opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <div className="space-y-1.5">
                        {dayEvents.slice(0, 2).map(event => (
                            <div
                                key={event.id}
                                onClick={(e) => {
                                    e.stopPropagation();
                                    onEventClick?.(event);
                                }}
                                className={`text-[10px] px-2 py-1 rounded-md text-white font-medium truncate ${getEventColor(event.type)} hover:brightness-110 shadow-sm`}
                            >
                                {event.startTime} • {event.title}
                            </div>
                        ))}
                        {dayEvents.length > 2 && (
                            <div className="text-[10px] text-gray-500 px-1 font-bold">
                                +{dayEvents.length - 2} more
                            </div>
                        )}
                    </div>
                </div>
            );
        }

        return days;
    };

    return (
        <div className="bg-zinc-900/40 backdrop-blur-xl rounded-[2.5rem] shadow-2xl border border-white/5 overflow-hidden font-montserrat">
            {/* Header */}
            <div className="bg-zinc-900/80 border-b border-white/5 text-white p-8">
                <div className="flex items-center justify-between mb-8">
                    <h2 className="text-3xl font-bold flex items-center gap-3 tracking-tight">
                        <CalendarIcon className="w-8 h-8 text-brand-gold" />
                        Production Schedule
                    </h2>
                    <div className="flex gap-2">
                        <button
                            onClick={() => setIsAddingEvent(true)}
                            className="bg-white text-black px-6 py-3 rounded-2xl text-xs font-bold uppercase tracking-widest hover:bg-brand-gold hover:text-white transition-all shadow-lg flex items-center gap-2"
                        >
                            <Plus className="w-4 h-4" />
                            Add Event
                        </button>
                    </div>
                </div>

                <div className="flex items-center justify-between px-4">
                    <button
                        onClick={previousMonth}
                        className="p-3 hover:bg-white/10 rounded-xl transition-colors text-gray-400 hover:text-white"
                        title="Previous Month"
                    >
                        <ChevronLeft className="w-6 h-6" />
                    </button>
                    <h3 className="text-2xl font-bold flex gap-4 tracking-tight">
                        <span className="opacity-30 text-gray-400">{monthNames[currentDate.getMonth() === 0 ? 11 : currentDate.getMonth() - 1]}</span>
                        <span className="text-brand-gold">{monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}</span>
                        <span className="opacity-30 text-gray-400">{monthNames[currentDate.getMonth() === 11 ? 0 : currentDate.getMonth() + 1]}</span>
                    </h3>
                    <button
                        onClick={nextMonth}
                        className="p-3 hover:bg-white/10 rounded-xl transition-colors text-gray-400 hover:text-white"
                        title="Next Month"
                    >
                        <ChevronRight className="w-6 h-6" />
                    </button>
                </div>
            </div>

            {/* Calendar Grid */}
            <div className="p-6">
                {/* Day headers */}
                <div className="grid grid-cols-7 gap-4 mb-4">
                    {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                        <div key={day} className="text-center text-[10px] font-bold text-gray-500 uppercase tracking-widest">
                            {day}
                        </div>
                    ))}
                </div>

                {/* Calendar days */}
                <div className="grid grid-cols-7 gap-1 bg-white/5 rounded-2xl overflow-hidden border border-white/5">
                    {renderCalendarDays()}
                </div>
            </div>

            {/* Add/Edit Event Modal */}
            {isAddingEvent && (
                <EventEditorModal
                    onClose={() => setIsAddingEvent(false)}
                    onSave={(event) => {
                        onAddEvent?.(event);
                        setIsAddingEvent(false);
                    }}
                    initialDate={selectedDateForAdd}
                />
            )}
        </div>
    );
}

// Event Editor Modal Component
export interface EventEditorModalProps {
    onClose: () => void;
    onSave: (event: Omit<CalendarEvent, 'id'>) => void;
    initialDate?: Date;
    initialEvent?: CalendarEvent;
}

export function EventEditorModal({ onClose, onSave, initialDate = new Date(), initialEvent }: EventEditorModalProps) {
    const [title, setTitle] = useState(initialEvent?.title || '');
    const [type, setType] = useState<CalendarEvent['type']>(initialEvent?.type || 'audition');
    const [startTime, setStartTime] = useState(initialEvent?.startTime || '09:00');
    const [endTime, setEndTime] = useState(initialEvent?.endTime || '10:00');
    const [location, setLocation] = useState(initialEvent?.location || '');
    const [conflict, setConflict] = useState<CalendarEvent | null>(null);
    const { user } = useAuth();

    useEffect(() => {
        const check = async () => {
            if (user && title && startTime && endTime) {
                const conf = await calendarService.checkConflict(user.id, initialDate, startTime, endTime);
                if (conf && conf.id !== initialEvent?.id) {
                    setConflict(conf);
                } else {
                    setConflict(null);
                }
            }
        };
        check();
    }, [startTime, endTime, initialDate, user, title, initialEvent]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave({
            title,
            date: initialEvent ? initialEvent.date : initialDate,
            type,
            startTime,
            endTime,
            location,
            status: initialEvent ? initialEvent.status : 'confirmed'
        });
    };

    return (
        <div
            className="fixed inset-0 bg-black/80 backdrop-blur-md z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4 transition-all"
            onClick={onClose}
        >
            <div
                className="bg-zinc-950 rounded-t-[2.5rem] sm:rounded-[2.5rem] max-w-md w-full shadow-2xl max-h-[95vh] sm:max-h-none overflow-hidden flex flex-col animate-slide-up sm:animate-scale-in border border-white/10"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Mobile Pull Bar */}
                <div className="sm:hidden flex justify-center py-4 bg-white/5 border-b border-white/5">
                    <div className="w-12 h-1.5 bg-white/20 rounded-full" />
                </div>

                <div className="p-6 sm:p-8 flex justify-between items-center bg-white/5 border-b border-white/5">
                    <div>
                        <h3 className="text-2xl font-bold text-white tracking-tight uppercase">
                            {initialEvent ? 'Modify Entry' : 'New Schedule'}
                        </h3>
                        <div className="flex items-center gap-4 mt-2">
                            <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Calendar System v1.0</p>
                            {!initialEvent && (
                                <button
                                    type="button"
                                    onClick={() => {
                                        setTitle('Magic Audition: ' + ['Netflix', 'Amazon', 'HBO', 'Local Project'][Math.floor(Math.random() * 4)]);
                                        setStartTime('11:00');
                                        setEndTime('13:00');
                                    }}
                                    className="flex items-center gap-1.5 px-3 py-1 bg-brand-gold/10 hover:bg-brand-gold/20 border border-brand-gold/20 rounded-full transition-all text-[9px] font-bold uppercase tracking-widest text-brand-gold group"
                                >
                                    <Sparkles className="w-3 h-3 group-hover:scale-110 transition-transform" />
                                    AI Suggest
                                </button>
                            )}
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-white/10 rounded-full border border-white/10 hidden sm:flex text-gray-400 hover:text-white transition-all"
                        aria-label="Close"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-6 overflow-y-auto">
                    <div className="space-y-4">
                        <div>
                            <label className="block text-[10px] font-bold text-gray-400 mb-2 uppercase tracking-widest">Event Designation</label>
                            <input
                                type="text"
                                required
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                className="w-full px-5 py-4 border border-white/10 rounded-2xl focus:border-brand-gold/50 focus:outline-none transition-all font-bold text-lg bg-zinc-900 focus:bg-zinc-800 text-white placeholder-gray-600"
                                placeholder="e.g. Lead Audition"
                                aria-label="Event Title"
                            />
                        </div>

                        <AnimatePresence>
                            {conflict && (
                                <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: 'auto' }}
                                    exit={{ opacity: 0, height: 0 }}
                                    className="p-4 bg-red-500/10 border border-red-500/20 rounded-2xl flex items-start gap-3"
                                >
                                    <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                                    <div>
                                        <p className="text-xs font-bold text-red-500 uppercase tracking-widest">Scheduling Conflict</p>
                                        <p className="text-[10px] text-red-400 font-medium mt-1">
                                            This overlaps with "{conflict.title}" at {conflict.startTime}.
                                        </p>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-[10px] font-bold text-gray-400 mb-2 uppercase tracking-widest">Category</label>
                                <select
                                    value={type}
                                    onChange={(e) => setType(e.target.value as CalendarEvent['type'])}
                                    className="w-full px-5 py-4 border border-white/10 rounded-2xl focus:border-brand-gold/50 focus:outline-none transition-all font-bold bg-zinc-900 focus:bg-zinc-800 text-white"
                                    aria-label="Event Type"
                                >
                                    <option value="audition">Audition</option>
                                    <option value="shoot">Shoot</option>
                                    <option value="meeting">Meeting</option>
                                    <option value="availability">Availability</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-[10px] font-bold text-gray-400 mb-2 uppercase tracking-widest">Set Date</label>
                                <div className="px-5 py-4 bg-zinc-900 border border-white/10 rounded-2xl font-bold text-gray-400">
                                    {(initialEvent?.date || initialDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-[10px] font-bold text-gray-400 mb-2 uppercase tracking-widest">Commencement</label>
                                <input
                                    type="time"
                                    required
                                    value={startTime}
                                    onChange={(e) => setStartTime(e.target.value)}
                                    className="w-full px-5 py-4 border border-white/10 rounded-2xl focus:border-brand-gold/50 focus:outline-none transition-all font-bold bg-zinc-900 focus:bg-zinc-800 text-white"
                                    aria-label="Start Time"
                                />
                            </div>
                            <div>
                                <label className="block text-[10px] font-bold text-gray-400 mb-2 uppercase tracking-widest">Termination</label>
                                <input
                                    type="time"
                                    required
                                    value={endTime}
                                    onChange={(e) => setEndTime(e.target.value)}
                                    className="w-full px-5 py-4 border border-white/10 rounded-2xl focus:border-brand-gold/50 focus:outline-none transition-all font-bold bg-zinc-900 focus:bg-zinc-800 text-white"
                                    aria-label="End Time"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-[10px] font-bold text-gray-400 mb-2 uppercase tracking-widest">Physical Venue</label>
                            <div className="relative group">
                                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 group-focus-within:text-brand-gold transition-colors" />
                                <input
                                    type="text"
                                    value={location}
                                    onChange={(e) => setLocation(e.target.value)}
                                    className="w-full pl-12 pr-5 py-4 border border-white/10 rounded-2xl focus:border-brand-gold/50 focus:outline-none transition-all font-bold bg-zinc-900 focus:bg-zinc-800 text-white placeholder-gray-600"
                                    placeholder="e.g. Studio 5, Karachi"
                                    aria-label="Location"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="pt-4 flex flex-col sm:flex-row gap-4">
                        <button
                            type="button"
                            onClick={onClose}
                            className="flex-1 py-4 bg-zinc-900 border border-white/10 text-gray-400 font-bold uppercase tracking-widest text-xs rounded-xl hover:bg-zinc-800 hover:text-white transition-all order-2 sm:order-1"
                        >
                            Discard
                        </button>
                        <button
                            type="submit"
                            className="flex-1 py-4 bg-white text-black font-bold uppercase tracking-widest text-xs rounded-xl hover:bg-brand-gold hover:text-white transition-all shadow-xl active:scale-95 order-1 sm:order-2"
                        >
                            {initialEvent ? 'Commit Changes' : 'Confirm Event'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

// Event Detail Modal Component
interface EventDetailProps {
    event: CalendarEvent;
    onClose: () => void;
    onEdit?: () => void;
    onDelete?: () => void;
}

export function EventDetail({ event, onClose, onEdit, onDelete }: EventDetailProps) {
    const getEventColor = (type: CalendarEvent['type']) => {
        switch (type) {
            case 'audition': return 'bg-blue-600';
            case 'shoot': return 'bg-green-600';
            case 'meeting': return 'bg-purple-600';
            case 'availability': return 'bg-gray-600';
            default: return 'bg-black';
        }
    };

    return (
        <div
            className="fixed inset-0 bg-black/80 backdrop-blur-md z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4 transition-all"
            onClick={onClose}
        >
            <div
                className="bg-zinc-950 rounded-t-[2.5rem] sm:rounded-[2.5rem] max-w-lg w-full shadow-2xl max-h-[95vh] overflow-hidden flex flex-col animate-slide-up sm:animate-scale-in border border-white/10"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Mobile Pull Bar */}
                <div className={`${getEventColor(event.type)} sm:hidden flex justify-center py-4 opacity-50`}>
                    <div className="w-12 h-1.5 bg-white rounded-full" />
                </div>

                <div className={`${getEventColor(event.type)} text-white p-8 sm:p-10 relative saturate-[.75]`}>
                    <button
                        onClick={onClose}
                        className="absolute top-6 right-6 p-2 bg-black/20 hover:bg-black/40 rounded-full transition-all text-white border border-white/20"
                        title="Close"
                    >
                        <X className="w-6 h-6" />
                    </button>
                    <div className="inline-block px-3 py-1 bg-black/20 backdrop-blur-md rounded-lg text-[10px] font-bold uppercase tracking-[0.2em] mb-4 border border-white/10">
                        {event.type}
                    </div>
                    <h3 className="text-3xl sm:text-4xl font-black tracking-tighter uppercase leading-none">{event.title}</h3>
                </div>

                <div className="p-8 sm:p-10 space-y-8 overflow-y-auto flex-1 bg-zinc-950">
                    <div className="space-y-6">
                        <div className="flex items-center gap-4 group">
                            <div className="w-12 h-12 rounded-2xl bg-zinc-900 border border-white/10 flex items-center justify-center group-hover:bg-brand-gold group-hover:text-white transition-all">
                                <CalendarIcon className="w-6 h-6 text-gray-400 group-hover:text-white" />
                            </div>
                            <div>
                                <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest leading-none mb-1">Schedule Date</p>
                                <p className="text-lg font-bold text-white uppercase">
                                    {event.date.toLocaleDateString('en-US', { weekday: 'short', month: 'long', day: 'numeric' })}
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-4 group">
                            <div className="w-12 h-12 rounded-2xl bg-zinc-900 border border-white/10 flex items-center justify-center group-hover:bg-brand-gold group-hover:text-white transition-all">
                                <Clock className="w-6 h-6 text-gray-400 group-hover:text-white" />
                            </div>
                            <div>
                                <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest leading-none mb-1">Time Slot</p>
                                <p className="text-lg font-bold text-white uppercase">
                                    {event.startTime} — {event.endTime}
                                </p>
                            </div>
                        </div>

                        {event.location && (
                            <div className="flex items-center gap-4 group">
                                <div className="w-12 h-12 rounded-2xl bg-zinc-900 border border-white/10 flex items-center justify-center group-hover:bg-brand-gold group-hover:text-white transition-all">
                                    <MapPin className="w-6 h-6 text-gray-400 group-hover:text-white" />
                                </div>
                                <div>
                                    <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest leading-none mb-1">Location Venue</p>
                                    <p className="text-lg font-bold text-white uppercase">{event.location}</p>
                                </div>
                            </div>
                        )}

                        {event.participants && event.participants.length > 0 && (
                            <div className="flex items-center gap-4 group">
                                <div className="w-12 h-12 rounded-2xl bg-zinc-900 border border-white/10 flex items-center justify-center group-hover:bg-brand-gold group-hover:text-white transition-all">
                                    <Users className="w-6 h-6 text-gray-400 group-hover:text-white" />
                                </div>
                                <div>
                                    <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest leading-none mb-1">Confirmed Guests</p>
                                    <p className="text-lg font-bold text-white uppercase">{event.participants.join(', ')}</p>
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="pt-6 border-t border-white/10 flex items-center justify-between">
                        <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Tracking Status</p>
                        <span className={`px-4 py-1.5 rounded-lg text-xs font-bold uppercase tracking-widest border ${event.status === 'confirmed' ? 'bg-green-500/10 border-green-500/30 text-green-500' :
                            event.status === 'pending' ? 'bg-yellow-500/10 border-yellow-500/30 text-yellow-500' :
                                'bg-red-500/10 border-red-500/30 text-red-500'
                            }`}>
                            {event.status}
                        </span>
                    </div>
                </div>

                <div className="p-8 sm:p-10 bg-white/5 border-t border-white/5 flex flex-col sm:flex-row gap-4">
                    <button
                        onClick={onDelete}
                        className="flex-1 py-4 bg-transparent border border-white/10 text-red-500 font-bold uppercase tracking-widest text-xs rounded-xl hover:bg-red-500/10 transition-all active:scale-95 order-2 sm:order-1"
                        disabled={!onDelete}
                    >
                        Remove Event
                    </button>
                    <button
                        onClick={onEdit}
                        className="flex-1 py-4 bg-white text-black font-bold uppercase tracking-widest text-xs rounded-xl border-none hover:bg-brand-gold hover:text-white transition-all shadow-xl active:scale-95 order-1 sm:order-2"
                        disabled={!onEdit}
                    >
                        Edit Details
                    </button>
                </div>
            </div>
        </div>
    );
}
