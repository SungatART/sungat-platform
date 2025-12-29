import React, { memo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, MessageSquare, ArrowRight, X } from 'lucide-react';

interface Transmission {
    id: string;
    sender: string;
    summary: string;
    unreadCount: number;
    project?: string;
}

interface AITransmissionSummaryProps {
    transmissions: Transmission[];
    onAction: (id: string) => void;
}

export const AITransmissionSummary: React.FC<AITransmissionSummaryProps> = memo(function AITransmissionSummary({
    transmissions,
    onAction
}) {
    const [hidden, setHidden] = React.useState<string[]>([]);

    const visibleTransmissions = transmissions.filter(t => !hidden.includes(t.id));

    if (visibleTransmissions.length === 0) return null;

    return (
        <div className="space-y-4">
            <div className="flex items-center gap-2 px-2">
                <Sparkles className="w-3 h-3 text-tv-green animate-pulse" />
                <h3 className="text-[10px] font-black text-tv-green uppercase tracking-[0.2em]">AI Transmission Pulse</h3>
            </div>

            <div className="space-y-3">
                <AnimatePresence>
                    {visibleTransmissions.map((t) => (
                        <motion.div
                            key={t.id}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="card-glass p-1 border-tv-green/20 relative group overflow-hidden"
                        >
                            {/* Cinematic Scanline */}
                            <div className="absolute inset-x-0 h-[2px] bg-tv-green/10 animate-scan-y top-0 pointer-events-none" />

                            <div className="flex items-center gap-4 p-4">
                                <div className="w-12 h-12 rounded-xl bg-tv-green text-black flex items-center justify-center flex-shrink-0 shadow-glow-tv-green">
                                    <MessageSquare className="w-6 h-6" />
                                    {t.unreadCount > 0 && (
                                        <div className="absolute -top-1 -right-1 w-5 h-5 bg-record-red text-white text-[10px] font-black rounded-full flex items-center justify-center border-2 border-void">
                                            {t.unreadCount}
                                        </div>
                                    )}
                                </div>

                                <div className="flex-1 min-w-0 pr-8">
                                    <div className="flex items-center gap-2 mb-1">
                                        <h4 className="text-xs font-black text-white uppercase italic tracking-tight truncate">
                                            {t.sender}
                                        </h4>
                                        {t.project && (
                                            <span className="text-[9px] font-black text-gray-500 uppercase tracking-tighter truncate">
                                                // {t.project}
                                            </span>
                                        )}
                                    </div>
                                    <p className="text-[11px] text-tv-green font-medium leading-relaxed line-clamp-1 italic">
                                        "{t.summary}"
                                    </p>
                                </div>

                                <div className="flex items-center gap-2">
                                    <button
                                        onClick={() => onAction(t.id)}
                                        className="p-3 bg-white/5 hover:bg-white text-gray-400 hover:text-black rounded-xl transition-all border border-white/10 hover:border-white shadow-glow-white/10"
                                        aria-label="View Transmission"
                                        title="View Transmission"
                                    >
                                        <ArrowRight className="w-4 h-4" />
                                    </button>
                                    <button
                                        onClick={() => setHidden(prev => [...prev, t.id])}
                                        className="absolute top-2 right-2 p-1 text-gray-700 hover:text-gray-400 transition-colors"
                                        aria-label="Dismiss"
                                        title="Dismiss"
                                    >
                                        <X className="w-3 h-3" />
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>
        </div>
    );
});
