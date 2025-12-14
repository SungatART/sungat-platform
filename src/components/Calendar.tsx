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
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl max-w-md w-full shadow-2xl animate-scale-in">
                <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                    <h3 className="text-xl font-bold">{initialEvent ? 'Edit Event' : 'Add New Event'}</h3>
                    <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg" title="Close">
                        <X className="w-5 h-5" />
                    </button>
                </div>
                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-1">Event Title</label>
                        <input
                            type="text"
                            required
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            className="w-full px-4 py-2 border-2 border-gray-200 rounded-xl focus:border-black focus:outline-none transition-colors"
                            placeholder="e.g. Audition for Label"
                            aria-label="Event Title"
                        />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-1">Type</label>
                            <select
                                value={type}
                                onChange={(e) => setType(e.target.value as CalendarEvent['type'])}
                                className="w-full px-4 py-2 border-2 border-gray-200 rounded-xl focus:border-black focus:outline-none transition-colors"
                                aria-label="Event Type"
                            >
                                <option value="audition">Audition</option>
                                <option value="shoot">Shoot</option>
                                <option value="meeting">Meeting</option>
                                <option value="availability">Availability</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-1">Date</label>
                            <div className="px-4 py-2 bg-gray-50 border-2 border-gray-100 rounded-xl text-gray-500">
                                {(initialEvent?.date || initialDate).toLocaleDateString()}
                            </div>
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-1">Start Time</label>
                            <input
                                type="time"
                                required
                                value={startTime}
                                onChange={(e) => setStartTime(e.target.value)}
                                className="w-full px-4 py-2 border-2 border-gray-200 rounded-xl focus:border-black focus:outline-none transition-colors"
                                aria-label="Start Time"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-1">End Time</label>
                            <input
                                type="time"
                                required
                                value={endTime}
                                onChange={(e) => setEndTime(e.target.value)}
                                className="w-full px-4 py-2 border-2 border-gray-200 rounded-xl focus:border-black focus:outline-none transition-colors"
                                aria-label="End Time"
                            />
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-1">Location</label>
                        <input
                            type="text"
                            value={location}
                            onChange={(e) => setLocation(e.target.value)}
                            className="w-full px-4 py-2 border-2 border-gray-200 rounded-xl focus:border-black focus:outline-none transition-colors"
                            placeholder="e.g. Studio 5, Lahore"
                            aria-label="Location"
                        />
                    </div>
                    <div className="pt-4 flex gap-3">
                        <button type="button" onClick={onClose} className="flex-1 px-4 py-3 bg-gray-100 font-bold rounded-xl hover:bg-gray-200 transition-colors">
                            Cancel
                        </button>
                        <button type="submit" className="flex-1 px-4 py-3 bg-black text-white font-bold rounded-xl hover:bg-gray-800 transition-colors">
                            {initialEvent ? 'Save Changes' : 'Create Event'}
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
            case 'audition': return 'bg-blue-500';
            case 'shoot': return 'bg-green-500';
            case 'meeting': return 'bg-purple-500';
            case 'availability': return 'bg-gray-500';
            default: return 'bg-gray-500';
        }
    };

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl max-w-lg w-full shadow-2xl animate-scale-in">
                <div className={`${getEventColor(event.type)} text-white p-6 rounded-t-2xl relative`}>
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 p-2 hover:bg-white/20 rounded-lg transition-colors"
                        title="Close"
                    >
                        <X className="w-5 h-5" />
                    </button>
                    <h3 className="text-2xl font-black mb-2">{event.title}</h3>
                    <p className="text-sm opacity-90 capitalize">{event.type}</p>
                </div>

                <div className="p-6 space-y-4">
                    <div className="flex items-start gap-3">
                        <CalendarIcon className="w-5 h-5 text-gray-400 mt-0.5" />
                        <div>
                            <p className="font-semibold text-gray-900">
                                {event.date.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                            </p>
                        </div>
                    </div>

                    <div className="flex items-start gap-3">
                        <Clock className="w-5 h-5 text-gray-400 mt-0.5" />
                        <div>
                            <p className="font-semibold text-gray-900">
                                {event.startTime} - {event.endTime}
                            </p>
                        </div>
                    </div>

                    {event.location && (
                        <div className="flex items-start gap-3">
                            <MapPin className="w-5 h-5 text-gray-400 mt-0.5" />
                            <div>
                                <p className="text-gray-900">{event.location}</p>
                            </div>
                        </div>
                    )}

                    {event.participants && event.participants.length > 0 && (
                        <div className="flex items-start gap-3">
                            <Users className="w-5 h-5 text-gray-400 mt-0.5" />
                            <div>
                                <p className="text-gray-900">{event.participants.join(', ')}</p>
                            </div>
                        </div>
                    )}

                    <div className="pt-4 border-t border-gray-200">
                        <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${event.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                            event.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                                'bg-red-100 text-red-800'
                            }`}>
                            {event.status.charAt(0).toUpperCase() + event.status.slice(1)}
                        </span>
                    </div>
                </div>

                <div className="p-6 bg-gray-50 rounded-b-2xl flex gap-3">
                    <button
                        onClick={onDelete}
                        className="flex-1 px-4 py-3 bg-white border-2 border-gray-300 text-red-600 font-semibold rounded-xl hover:bg-red-50 hover:border-red-200 transition-colors"
                        disabled={!onDelete}
                    >
                        Delete
                    </button>
                    <button
                        onClick={onEdit}
                        className="flex-1 px-4 py-3 bg-black text-white font-semibold rounded-xl hover:bg-gray-900 transition-colors"
                        disabled={!onEdit}
                    >
                        Edit Event
                    </button>
                </div>
            </div>
        </div>
    );
}
