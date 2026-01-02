import React, { memo, useState, useEffect } from 'react';
import { Zap, Sparkles, TrendingUp, ArrowUpRight, Activity } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { analytics } from '../../services/analyticsService';
import { analyticsAI, AnalyticsInsight } from '../../lib/ai/analyticsAI';
import { logger } from '../../lib/logger';

interface AIInsightProps {
    userType: 'talent' | 'producer';
}

export const AIInsight: React.FC<AIInsightProps> = memo(function AIInsight() {
    const [insight, setInsight] = useState<AnalyticsInsight | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchInsight = async () => {
            try {
                const data = await analytics.getUserStats();
                if (data) {
                    const insights = await analyticsAI.generateInsights(data);
                    if (insights.length > 0) {
                        setInsight(insights[0]);
                    }
                }
            } catch (error) {
                logger.error('Failed to fetch AI insight', error, 'AIInsight');
            } finally {
                setLoading(false);
            }
        };

        fetchInsight();
    }, []);

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-zinc-950 rounded-[2.5rem] overflow-hidden relative group shadow-2xl border border-white/10"
        >
            {/* Background Effects */}
            <div className="absolute inset-0 bg-gradient-to-br from-zinc-900 via-zinc-950 to-black z-0" />
            <div className="absolute top-0 right-0 p-12 opacity-5 group-hover:opacity-10 transition-opacity z-0">
                <Sparkles className="w-32 h-32 text-brand-gold blur-sm" />
            </div>

            <div className="relative z-10 p-10">
                <div className="flex items-center justify-between mb-10">
                    <div className="flex items-center gap-5">
                        <div className="w-14 h-14 rounded-2xl bg-brand-gold/10 backdrop-blur-xl border border-brand-gold/20 flex items-center justify-center text-brand-gold shadow-[0_0_20px_rgba(212,175,55,0.2)]">
                            <Activity className="w-7 h-7 animate-pulse" />
                        </div>
                        <div>
                            <h3 className="text-xl font-black text-white uppercase italic tracking-tighter italic">Market <span className="text-brand-gold">Intelligence</span></h3>
                            <p className="text-[10px] text-gray-500 font-bold uppercase tracking-[0.3em]">AI Pulse Active</p>
                        </div>
                    </div>
                </div>

                <AnimatePresence mode="wait">
                    {loading ? (
                        <div className="py-6 space-y-4">
                            <div className="h-4 bg-white/5 rounded-full w-3/4 animate-pulse" />
                            <div className="h-4 bg-white/5 rounded-full w-1/2 animate-pulse" />
                        </div>
                    ) : (
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="space-y-8"
                        >
                            <div className="p-6 bg-zinc-900/50 rounded-3xl border border-white/5 hover:border-brand-gold/30 transition-all group/card">
                                <div className="flex items-start gap-4">
                                    <TrendingUp className="w-6 h-6 text-brand-gold shrink-0 mt-1" />
                                    <div>
                                        <p className="text-sm font-black text-white mb-2 uppercase italic tracking-wider">{insight?.title || 'Signal detected'}</p>
                                        <p className="text-xs text-gray-400 leading-relaxed font-medium">
                                            {insight?.description || 'Synchronizing with global market trends to provide personalized growth metrics.'}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center gap-4">
                                <div className="flex-1 h-1 bg-zinc-900 rounded-full overflow-hidden">
                                    <motion.div
                                        animate={{ x: ['-100%', '300%'] }}
                                        transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                                        className="h-full w-1/4 bg-brand-gold shadow-[0_0_10px_rgba(212,175,55,0.8)] opacity-50"
                                    />
                                </div>
                                <div className="flex items-center gap-2 text-[9px] font-black text-gray-600 uppercase tracking-widest italic">
                                    <Zap className="w-2.5 h-2.5 text-brand-gold" />
                                    <span>Real-time Neural Sync</span>
                                </div>
                            </div>

                            <button className="w-full py-5 bg-white text-black font-black text-[10px] uppercase tracking-[0.2em] rounded-2xl hover:bg-brand-gold hover:text-white transition-all shadow-xl active:scale-95 group/btn">
                                Access Full Pulse <ArrowUpRight className="inline-block ml-2 w-4 h-4 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                            </button>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </motion.div>
    );
});
