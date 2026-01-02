import { useState, useRef, useEffect, useMemo } from 'react';
import { Bell, MessageSquare, Heart, Info, Calendar, Briefcase, Zap, Activity, Sparkles } from 'lucide-react';
import { useNotifications } from '../contexts/NotificationContext';
import { formatDistanceToNow } from 'date-fns';
import { motion, AnimatePresence } from 'framer-motion';

type FilterType = 'all' | 'priority' | 'activity';

export function NotificationCenter() {
    const { notifications, unreadCount, markAsRead, markAllAsRead } = useNotifications();
    const [isOpen, setIsOpen] = useState(false);
    const [activeFilter, setActiveFilter] = useState<FilterType>('all');
    const dropdownRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        }
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const filteredNotifications = useMemo(() => {
        switch (activeFilter) {
            case 'priority':
                // AI Heuristic: Bookings and Applications are priority
                return notifications.filter(n => n.type === 'booking' || n.type === 'application' || !n.read);
            case 'activity':
                return notifications.filter(n => n.type === 'like' || n.type === 'comment');
            default:
                return notifications;
        }
    }, [notifications, activeFilter]);

    const handleNotificationClick = async (id: string, link: string | null) => {
        await markAsRead(id);
        setIsOpen(false);
        if (link) {
            window.location.href = link;
        }
    };

    const getIcon = (type: string) => {
        switch (type) {
            case 'like': return <Heart className="w-4 h-4 text-pink-500" />;
            case 'comment': return <MessageSquare className="w-4 h-4 text-sky-500" />;
            case 'booking': return <Calendar className="w-4 h-4 text-brand-gold" />;
            case 'application': return <Briefcase className="w-4 h-4 text-purple-500" />;
            case 'system': return <Info className="w-4 h-4 text-gray-400" />;
            default: return <Info className="w-4 h-4 text-gray-400" />;
        }
    };

    return (
        <div className="relative" ref={dropdownRef}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className={`relative p-2.5 transition-all rounded-2xl group ${isOpen ? 'bg-brand-gold text-black shadow-lg shadow-brand-gold/20' : 'text-gray-400 hover:text-white hover:bg-white/5'
                    }`}
                aria-label="Notifications"
            >
                <Bell className={`w-5 h-5 transition-transform ${isOpen ? 'scale-110' : 'group-hover:rotate-12'}`} />
                {unreadCount > 0 && (
                    <span className={`absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-black border-2 ${isOpen ? 'bg-white text-black border-brand-gold' : 'bg-brand-gold text-black border-zinc-950'
                        } shadow-lg`}>
                        {unreadCount > 99 ? '99+' : unreadCount}
                    </span>
                )}
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.95, filter: 'blur(10px)' }}
                        animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
                        exit={{ opacity: 0, y: 10, scale: 0.95, filter: 'blur(10px)' }}
                        className="absolute right-0 mt-4 w-[calc(100vw-2rem)] sm:w-96 bg-zinc-950/90 border border-white/10 rounded-[2.5rem] shadow-2xl overflow-hidden z-[100] origin-top-right backdrop-blur-2xl"
                    >
                        {/* Header */}
                        <div className="p-8 border-b border-white/5 bg-gradient-to-b from-white/[0.03] to-transparent">
                            <div className="flex items-center justify-between mb-6">
                                <div>
                                    <h3 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
                                        Inbox
                                        <div className="w-1.5 h-1.5 bg-brand-gold rounded-full animate-pulse shadow-[0_0_8px_rgba(212,175,55,0.5)]" />
                                    </h3>
                                    <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mt-1">Smart Notification System</p>
                                </div>
                                {unreadCount > 0 && (
                                    <button
                                        onClick={markAllAsRead}
                                        className="px-3 py-1.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full text-[9px] font-black uppercase tracking-widest text-brand-gold transition-all"
                                    >
                                        Sweep All
                                    </button>
                                )}
                            </div>

                            {/* Smart Tabs */}
                            <div className="flex p-1 bg-white/5 rounded-2xl border border-white/5">
                                {(['all', 'priority', 'activity'] as FilterType[]).map((tab) => (
                                    <button
                                        key={tab}
                                        onClick={() => setActiveFilter(tab)}
                                        className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-xl text-[9px] font-black uppercase tracking-wider transition-all ${activeFilter === tab
                                            ? 'bg-brand-gold text-black shadow-lg shadow-brand-gold/10'
                                            : 'text-gray-500 hover:text-white'
                                            }`}
                                    >
                                        {tab === 'priority' && <Zap className="w-3 h-3" />}
                                        {tab === 'activity' && <Activity className="w-3 h-3" />}
                                        {tab}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Notifications List */}
                        <div className="max-h-[450px] overflow-y-auto custom-scrollbar">
                            {filteredNotifications.length === 0 ? (
                                <div className="p-16 text-center">
                                    <div className="w-16 h-16 rounded-3xl bg-white/5 flex items-center justify-center mx-auto mb-6 border border-white/5">
                                        <Bell className="w-8 h-8 text-gray-700" />
                                    </div>
                                    <p className="text-sm font-bold text-gray-500 uppercase tracking-widest">Clear Horizons</p>
                                    <p className="text-[10px] text-gray-600 mt-2">You're all caught up for now.</p>
                                </div>
                            ) : (
                                <div className="divide-y divide-white/5">
                                    {filteredNotifications.map((notification, index) => (
                                        <motion.div
                                            initial={{ opacity: 0, x: -10 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: index * 0.03 }}
                                            key={notification.id}
                                            onClick={() => handleNotificationClick(notification.id, notification.link)}
                                            className={`p-6 hover:bg-white/[0.03] transition-all cursor-pointer relative group ${!notification.read ? 'bg-white/[0.01]' : ''
                                                }`}
                                        >
                                            {!notification.read && (
                                                <div className="absolute left-0 top-6 bottom-6 w-1 bg-brand-gold rounded-r-full shadow-[2px_0_8px_rgba(212,175,55,0.4)]" />
                                            )}

                                            <div className="flex gap-4">
                                                <div className={`mt-1 p-3 rounded-2xl border transition-colors ${!notification.read ? 'bg-brand-gold/10 border-brand-gold/20' : 'bg-white/5 border-white/5 group-hover:bg-white/10'
                                                    }`}>
                                                    {getIcon(notification.type)}
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <div className="flex items-center justify-between mb-1">
                                                        <p className={`text-sm font-bold truncate transition-colors ${!notification.read ? 'text-white' : 'text-gray-400 group-hover:text-white'
                                                            }`}>
                                                            {notification.title}
                                                        </p>
                                                        {notification.type === 'booking' && (
                                                            <div className="flex items-center gap-1 text-[8px] font-black text-brand-gold uppercase tracking-tighter bg-brand-gold/10 px-1.5 py-0.5 rounded-full border border-brand-gold/20">
                                                                <Sparkles className="w-2 h-2" />
                                                                High Priority
                                                            </div>
                                                        )}
                                                    </div>
                                                    <p className="text-xs text-gray-500 mb-3 line-clamp-2 leading-relaxed">
                                                        {notification.message}
                                                    </p>
                                                    <div className="flex items-center justify-between">
                                                        <p className="text-[9px] text-gray-600 font-black uppercase tracking-[0.15em]">
                                                            {notification.created_at ? formatDistanceToNow(new Date(notification.created_at), { addSuffix: true }) : 'En Route'}
                                                        </p>
                                                        {!notification.read && (
                                                            <div className="w-1.5 h-1.5 bg-brand-gold rounded-full shadow-[0_0_8px_rgba(212,175,55,0.5)]" />
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Footer */}
                        <div className="p-6 bg-white/[0.02] border-t border-white/5 text-center">
                            <button className="text-[9px] font-black uppercase tracking-[0.2em] text-gray-600 hover:text-white transition-colors">
                                Archive Management
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
