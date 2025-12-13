import { useState } from 'react';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, Clock, MapPin, Users } from 'lucide-react';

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
}

export function Calendar({ events = [], onEventClick, onDateClick }: CalendarProps) {
    const [currentDate, setCurrentDate] = useState(new Date());
    const [view, setView] = useState<'month' | 'week' | 'day'>('month');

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
            const isToday = new Date().getDate() === day &&
                new Date().getMonth() === currentDate.getMonth() &&
                new Date().getFullYear() === currentDate.getFullYear();

            days.push(
                <div
                    key={day}
                    onClick={() => onDateClick?.(new Date(currentDate.getFullYear(), currentDate.getMonth(), day))}
                    className={`h-24 border border-gray-200 p-2 cursor-pointer hover:bg-gray-50 transition-colors ${isToday ? 'bg-blue-50 border-blue-300' : 'bg-white'
                        }`}
                >
                    <div className={`text-sm font-semibold mb-1 ${isToday ? 'text-blue-600' : 'text-gray-700'}`}>
                        {day}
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
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
            {/* Header */}
            <div className="bg-black text-white p-6">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-2xl font-black flex items-center gap-2">
                        <CalendarIcon className="w-6 h-6" />
                        Schedule
                    </h2>
                    <div className="flex gap-2">
                        <button
                            onClick={() => setView('month')}
                            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${view === 'month' ? 'bg-white text-black' : 'bg-white/10 hover:bg-white/20'
                                }`}
                        >
                            Month
                        </button>
                        <button
                            onClick={() => setView('week')}
                            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${view === 'week' ? 'bg-white text-black' : 'bg-white/10 hover:bg-white/20'
                                }`}
                        >
                            Week
                        </button>
                    </div>
                </div>

                <div className="flex items-center justify-between">
                    <button
                        onClick={previousMonth}
                        className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                    >
                        <ChevronLeft className="w-5 h-5" />
                    </button>
                    <h3 className="text-xl font-bold">
                        {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
                    </h3>
                    <button
                        onClick={nextMonth}
                        className="p-2 hover:bg-white/10 rounded-lg transition-colors"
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
                        <div key={day} className="text-center text-sm font-bold text-gray-600 py-2">
                            {day}
                        </div>
                    ))}
                </div>

                {/* Calendar days */}
                <div className="grid grid-cols-7 gap-0 border-t border-l border-gray-200">
                    {renderCalendarDays()}
                </div>
            </div>

            {/* Legend */}
            <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
                <div className="flex flex-wrap gap-4 text-xs">
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded bg-blue-500"></div>
                        <span className="text-gray-600">Audition</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded bg-green-500"></div>
                        <span className="text-gray-600">Shoot</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded bg-purple-500"></div>
                        <span className="text-gray-600">Meeting</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded bg-gray-500"></div>
                        <span className="text-gray-600">Available</span>
                    </div>
                </div>
            </div>
        </div>
    );
}

// Event Detail Modal Component
interface EventDetailProps {
    event: CalendarEvent;
    onClose: () => void;
}

export function EventDetail({ event, onClose }: EventDetailProps) {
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
            <div className="bg-white rounded-2xl max-w-lg w-full shadow-2xl">
                <div className={`${getEventColor(event.type)} text-white p-6 rounded-t-2xl`}>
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
                        onClick={onClose}
                        className="flex-1 px-4 py-3 bg-white border-2 border-gray-300 text-gray-700 font-semibold rounded-xl hover:bg-gray-50 transition-colors"
                    >
                        Close
                    </button>
                    <button className="flex-1 px-4 py-3 bg-black text-white font-semibold rounded-xl hover:bg-gray-900 transition-colors">
                        Edit Event
                    </button>
                </div>
            </div>
        </div>
    );
}
