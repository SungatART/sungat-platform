import { useState } from 'react';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, Clock, MapPin, Users, Plus, X } from 'lucide-react';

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
            days.push(<div key={`empty-${i}`} className="h-24 bg-gray-50"></div>);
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
                    className={`h-24 border border-gray-200 p-2 cursor-pointer hover:bg-gray-50 transition-colors group relative ${isToday ? 'bg-blue-50 border-blue-300' : 'bg-white'
                        }`}
                >
                    <div className="flex justify-between items-start">
                        <div className={`text-sm font-semibold mb-1 ${isToday ? 'text-blue-600' : 'text-gray-700'}`}>
                            {day}
                        </div>
                        <Plus className="w-4 h-4 text-gray-400 opacity-0 group-hover:opacity-100" />
                    </div>
                    <div className="space-y-1">
                        {dayEvents.slice(0, 2).map(event => (
                            <div
                                key={event.id}
                                onClick={(e) => {
                                    e.stopPropagation();
                                    onEventClick?.(event);
                                }}
                                className={`text-xs px-2 py-1 rounded text-white truncate ${getEventColor(event.type)} hover:opacity-80`}
                            >
                                {event.startTime} - {event.title}
                            </div>
                        ))}
                        {dayEvents.length > 2 && (
                            <div className="text-xs text-gray-500 px-2">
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
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden font-montserrat">
            {/* Header */}
            <div className="bg-black text-white p-6">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-black flex items-center gap-2">
                        <CalendarIcon className="w-6 h-6" />
                        Schedule
                    </h2>
                    <div className="flex gap-2">
                        <button
                            onClick={() => setIsAddingEvent(true)}
                            className="bg-white text-black px-4 py-2 rounded-lg text-sm font-bold hover:bg-gray-200 transition-colors flex items-center gap-2"
                        >
                            <Plus className="w-4 h-4" />
                            Add Event
                        </button>
                    </div>
                </div>

                <div className="flex items-center justify-between">
                    <button
                        onClick={previousMonth}
                        className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                        title="Previous Month"
                    >
                        <ChevronLeft className="w-5 h-5" />
                    </button>
                    <h3 className="text-xl font-bold flex gap-4">
                        <span className="opacity-50">{monthNames[currentDate.getMonth() === 0 ? 11 : currentDate.getMonth() - 1]}</span>
                        <span>{monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}</span>
                        <span className="opacity-50">{monthNames[currentDate.getMonth() === 11 ? 0 : currentDate.getMonth() + 1]}</span>
                    </h3>
                    <button
                        onClick={nextMonth}
                        className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                        title="Next Month"
                    >
                        <ChevronRight className="w-5 h-5" />
                    </button>
                </div>
            </div>

            {/* Calendar Grid */}
            <div className="p-4">
                {/* Day headers */}
                <div className="grid grid-cols-7 gap-0 mb-2">
                    {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                        <div key={day} className="text-center text-sm font-bold text-gray-600 py-2 uppercase tracking-wider">
                            {day}
                        </div>
                    ))}
                </div>

                {/* Calendar days */}
                <div className="grid grid-cols-7 gap-0 border-t border-l border-gray-200">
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
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4 transition-all"
            onClick={onClose}
        >
            <div
                className="bg-white rounded-t-[2.5rem] sm:rounded-3xl max-w-md w-full shadow-2xl max-h-[95vh] sm:max-h-none overflow-hidden flex flex-col animate-slide-up sm:animate-scale-in border-t-2 sm:border-2 border-black"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Mobile Pull Bar */}
                <div className="sm:hidden flex justify-center py-4 bg-gray-50 border-b border-gray-100">
                    <div className="w-12 h-1.5 bg-gray-300 rounded-full" />
                </div>

                <div className="p-6 sm:p-8 flex justify-between items-center bg-gray-50 border-b border-gray-200">
                    <div>
                        <h3 className="text-2xl font-black text-black tracking-tight uppercase">
                            {initialEvent ? 'Modify Entry' : 'New Schedule'}
                        </h3>
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mt-1">Calendar System v1.0</p>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-black hover:text-white transition-all rounded-full border-2 border-black hidden sm:flex"
                        aria-label="Close"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-6 overflow-y-auto">
                    <div className="space-y-4">
                        <div>
                            <label className="block text-[10px] font-black text-black mb-2 uppercase tracking-widest">Event Designation</label>
                            <input
                                type="text"
                                required
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                className="w-full px-5 py-4 border-2 border-gray-100 rounded-2xl focus:border-black focus:outline-none transition-all font-bold text-lg bg-gray-50 focus:bg-white"
                                placeholder="e.g. Lead Audition"
                                aria-label="Event Title"
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-[10px] font-black text-black mb-2 uppercase tracking-widest">Category</label>
                                <select
                                    value={type}
                                    onChange={(e) => setType(e.target.value as CalendarEvent['type'])}
                                    className="w-full px-5 py-4 border-2 border-gray-100 rounded-2xl focus:border-black focus:outline-none transition-all font-bold bg-gray-50 focus:bg-white"
                                    aria-label="Event Type"
                                >
                                    <option value="audition">Audition</option>
                                    <option value="shoot">Shoot</option>
                                    <option value="meeting">Meeting</option>
                                    <option value="availability">Availability</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-[10px] font-black text-black mb-2 uppercase tracking-widest">Set Date</label>
                                <div className="px-5 py-4 bg-gray-50 border-2 border-gray-100 rounded-2xl font-bold text-gray-400">
                                    {(initialEvent?.date || initialDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-[10px] font-black text-black mb-2 uppercase tracking-widest">Commencement</label>
                                <input
                                    type="time"
                                    required
                                    value={startTime}
                                    onChange={(e) => setStartTime(e.target.value)}
                                    className="w-full px-5 py-4 border-2 border-gray-100 rounded-2xl focus:border-black focus:outline-none transition-all font-bold bg-gray-50 focus:bg-white"
                                    aria-label="Start Time"
                                />
                            </div>
                            <div>
                                <label className="block text-[10px] font-black text-black mb-2 uppercase tracking-widest">Termination</label>
                                <input
                                    type="time"
                                    required
                                    value={endTime}
                                    onChange={(e) => setEndTime(e.target.value)}
                                    className="w-full px-5 py-4 border-2 border-gray-100 rounded-2xl focus:border-black focus:outline-none transition-all font-bold bg-gray-50 focus:bg-white"
                                    aria-label="End Time"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-[10px] font-black text-black mb-2 uppercase tracking-widest">Physical Venue</label>
                            <div className="relative group">
                                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300 group-focus-within:text-black transition-colors" />
                                <input
                                    type="text"
                                    value={location}
                                    onChange={(e) => setLocation(e.target.value)}
                                    className="w-full pl-12 pr-5 py-4 border-2 border-gray-100 rounded-2xl focus:border-black focus:outline-none transition-all font-bold bg-gray-50 focus:bg-white"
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
                            className="flex-1 py-4 bg-white border-2 border-black text-black font-black uppercase tracking-widest text-xs rounded-xl hover:bg-gray-100 transition-all shadow-brutal active:translate-y-0.5 active:shadow-none order-2 sm:order-1"
                        >
                            Discard
                        </button>
                        <button
                            type="submit"
                            className="flex-1 py-4 bg-black text-white font-black uppercase tracking-widest text-xs rounded-xl border-2 border-black hover:bg-gray-800 transition-all shadow-brutal active:translate-y-0.5 active:shadow-none order-1 sm:order-2"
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
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4 transition-all"
            onClick={onClose}
        >
            <div
                className="bg-white rounded-t-[2.5rem] sm:rounded-3xl max-w-lg w-full shadow-2xl max-h-[95vh] overflow-hidden flex flex-col animate-slide-up sm:animate-scale-in border-t-2 sm:border-2 border-black"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Mobile Pull Bar */}
                <div className={`${getEventColor(event.type)} sm:hidden flex justify-center py-4`}>
                    <div className="w-12 h-1.5 bg-white/40 rounded-full" />
                </div>

                <div className={`${getEventColor(event.type)} text-white p-8 sm:p-10 relative`}>
                    <button
                        onClick={onClose}
                        className="absolute top-6 right-6 p-2 bg-black/20 hover:bg-black/40 rounded-full transition-all text-white border border-white/20"
                        title="Close"
                    >
                        <X className="w-6 h-6" />
                    </button>
                    <div className="inline-block px-3 py-1 bg-black/20 backdrop-blur-md rounded-lg text-[10px] font-black uppercase tracking-[0.2em] mb-4 border border-white/10">
                        {event.type}
                    </div>
                    <h3 className="text-3xl sm:text-4xl font-black tracking-tighter uppercase leading-none">{event.title}</h3>
                </div>

                <div className="p-8 sm:p-10 space-y-8 overflow-y-auto flex-1">
                    <div className="space-y-6">
                        <div className="flex items-center gap-4 group">
                            <div className="w-12 h-12 rounded-2xl bg-gray-50 border-2 border-gray-100 flex items-center justify-center group-hover:bg-black group-hover:border-black transition-all">
                                <CalendarIcon className="w-6 h-6 text-gray-400 group-hover:text-white" />
                            </div>
                            <div>
                                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none mb-1">Schedule Date</p>
                                <p className="text-lg font-black text-black uppercase">
                                    {event.date.toLocaleDateString('en-US', { weekday: 'short', month: 'long', day: 'numeric' })}
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-4 group">
                            <div className="w-12 h-12 rounded-2xl bg-gray-50 border-2 border-gray-100 flex items-center justify-center group-hover:bg-black group-hover:border-black transition-all">
                                <Clock className="w-6 h-6 text-gray-400 group-hover:text-white" />
                            </div>
                            <div>
                                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none mb-1">Time Slot</p>
                                <p className="text-lg font-black text-black uppercase">
                                    {event.startTime} — {event.endTime}
                                </p>
                            </div>
                        </div>

                        {event.location && (
                            <div className="flex items-center gap-4 group">
                                <div className="w-12 h-12 rounded-2xl bg-gray-50 border-2 border-gray-100 flex items-center justify-center group-hover:bg-black group-hover:border-black transition-all">
                                    <MapPin className="w-6 h-6 text-gray-400 group-hover:text-white" />
                                </div>
                                <div>
                                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none mb-1">Location Venue</p>
                                    <p className="text-lg font-black text-black uppercase">{event.location}</p>
                                </div>
                            </div>
                        )}

                        {event.participants && event.participants.length > 0 && (
                            <div className="flex items-center gap-4 group">
                                <div className="w-12 h-12 rounded-2xl bg-gray-50 border-2 border-gray-100 flex items-center justify-center group-hover:bg-black group-hover:border-black transition-all">
                                    <Users className="w-6 h-6 text-gray-400 group-hover:text-white" />
                                </div>
                                <div>
                                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none mb-1">Confirmed Guests</p>
                                    <p className="text-lg font-black text-black uppercase">{event.participants.join(', ')}</p>
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="pt-6 border-t border-gray-100 flex items-center justify-between">
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Tracking Status</p>
                        <span className={`px-4 py-1.5 rounded-lg text-xs font-black uppercase tracking-widest border-2 ${event.status === 'confirmed' ? 'bg-green-50 border-green-500 text-green-700' :
                            event.status === 'pending' ? 'bg-yellow-50 border-yellow-500 text-yellow-700' :
                                'bg-red-50 border-red-500 text-red-700'
                            }`}>
                            {event.status}
                        </span>
                    </div>
                </div>

                <div className="p-8 sm:p-10 bg-gray-50 border-t-2 border-black flex flex-col sm:flex-row gap-4">
                    <button
                        onClick={onDelete}
                        className="flex-1 py-4 bg-white border-2 border-red-500 text-red-500 font-black uppercase tracking-widest text-xs rounded-xl hover:bg-red-50 transition-all shadow-brutal active:translate-y-0.5 active:shadow-none order-2 sm:order-1"
                        disabled={!onDelete}
                    >
                        Remove Event
                    </button>
                    <button
                        onClick={onEdit}
                        className="flex-1 py-4 bg-black text-white font-black uppercase tracking-widest text-xs rounded-xl border-2 border-black hover:bg-gray-800 transition-all shadow-brutal active:translate-y-0.5 active:shadow-none order-1 sm:order-2"
                        disabled={!onEdit}
                    >
                        Edit Details
                    </button>
                </div>
            </div>
        </div>
    );
}
