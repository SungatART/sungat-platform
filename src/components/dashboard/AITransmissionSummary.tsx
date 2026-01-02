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
            <div className="flex items-center gap-2 px-1">
                <Sparkles className="w-3.5 h-3.5 text-brand-gold animate-pulse" />
                <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest">Incoming Transmissions</h3>
            </div>

            <div className="space-y-3">
                <AnimatePresence>
                    {visibleTransmissions.map((t) => (
                        <motion.div
                            key={t.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                            className="bg-zinc-900/40 backdrop-blur-xl rounded-2xl border border-white/5 hover:border-brand-gold/30 transition-all duration-500 overflow-hidden group relative shadow-xl"
                        >
                            <div className="flex items-start gap-4 p-5">
                                <div className="relative">
                                    <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-gray-400 group-hover:bg-brand-gold group-hover:text-black transition-all duration-300">
                                        <MessageSquare className="w-6 h-6" />
                                    </div>
                                    {t.unreadCount > 0 && (
                                        <div className="absolute -top-1 -right-1 w-5 h-5 bg-record-red text-white text-[10px] font-black rounded-lg flex items-center justify-center shadow-lg border-2 border-zinc-900">
                                            {t.unreadCount}
                                        </div>
                                    )}
                                </div>

                                <div className="flex-1 min-w-0 pt-0.5">
                                    <div className="flex items-center justify-between mb-2">
                                        <h4 className="text-sm font-bold text-white truncate pr-2 group-hover:text-brand-gold transition-colors">
                                            {t.sender}
                                        </h4>
                                        {t.project && (
                                            <span className="text-[10px] font-black text-brand-gold/80 bg-brand-gold/10 px-3 py-1 rounded-full border border-brand-gold/20 max-w-[120px] truncate uppercase tracking-tighter">
                                                {t.project}
                                            </span>
                                        )}
                                    </div>
                                    <p className="text-xs text-gray-400 line-clamp-2 leading-relaxed font-medium">
                                        {t.summary}
                                    </p>
                                </div>

                                <div className="flex flex-col gap-1 opacity-0 group-hover:opacity-100 transition-all duration-300 absolute right-3 top-3">
                                    <button
                                        onClick={() => setHidden(prev => [...prev, t.id])}
                                        className="p-1.5 text-gray-500 hover:text-white rounded-lg hover:bg-white/5 transition-all"
                                        title="Dismiss"
                                    >
                                        <X className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>

                            <div className="px-5 pb-4 pt-0">
                                <button
                                    onClick={() => onAction(t.id)}
                                    className="text-[10px] font-black text-brand-gold uppercase tracking-[0.1em] hover:text-white transition-all flex items-center gap-2 group/btn"
                                >
                                    <span>Decrypt Transmission</span>
                                    <ArrowRight className="w-3 h-3 group-hover/btn:translate-x-1 transition-transform" />
                                </button>
                            </div>

                            {/* Decorative Edge Glow */}
                            <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-brand-gold/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>
        </div>
    );
});
