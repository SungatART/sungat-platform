import React, { memo } from 'react';
import { Zap, Sparkles, TrendingUp, Info } from 'lucide-react';
import { motion } from 'framer-motion';

interface AIInsightProps {
    userType: 'talent' | 'producer';
}

export const AIInsight: React.FC<AIInsightProps> = memo(function AIInsight({ userType }) {
    return (
        <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="card-glass p-8 rounded-3xl border-tv-green/20 relative overflow-hidden group"
        >
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                <Sparkles className="w-16 h-16 text-tv-green animate-pulse" />
            </div>

            <div className="relative z-10">
                <div className="flex items-center gap-3 mb-6">
                    <motion.div
                        whileHover={{ rotate: 15, scale: 1.1 }}
                        className="w-10 h-10 rounded-xl bg-tv-green text-black flex items-center justify-center shadow-glow-tv-green"
                    >
                        <Zap className="w-6 h-6" />
                    </motion.div>
                    <div>
                        <h3 className="text-xl font-display font-black text-white italic uppercase tracking-tighter">AI Pulse Insight</h3>
                        <p className="text-[10px] font-black text-tv-green uppercase tracking-widest">Predictive Analytics Online</p>
                    </div>
                </div>

                <div className="space-y-6">
                    <motion.div
                        whileHover={{ x: 5 }}
                        className="p-5 bg-white/5 rounded-2xl border border-white/10 group-hover:border-tv-green/30 transition-all"
                    >
                        <div className="flex items-start gap-4">
                            <div className="mt-1">
                                <TrendingUp className="w-5 h-5 text-tv-green" />
                            </div>
                            <div>
                                <p className="text-sm font-bold text-white mb-1 uppercase italic tracking-tight">Market Velocity Alert</p>
                                <p className="text-xs text-gray-400 leading-relaxed font-medium">
                                    {userType === 'producer'
                                        ? "There is a 15% increase in talent availability for 'Drama' projects today. Recommend initiating the 'Dastaan-e-Ishq' screen tests now."
                                        : "Your profile visibility increased by 22% in the last 24 hours. High-profile producers from 'Hum TV' are currently browsing your category."}
                                </p>
                            </div>
                        </div>
                    </motion.div>

                    <div className="flex items-center gap-4">
                        <div className="flex-1 h-[2px] bg-white/5 relative overflow-hidden">
                            <motion.div
                                animate={{ x: ['-100%', '200%'] }}
                                transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                                className="absolute top-0 left-0 h-full bg-tv-green w-1/3"
                            />
                        </div>
                        <div className="flex items-center gap-2 text-[10px] font-black text-gray-500 uppercase tracking-widest">
                            <Info className="w-3 h-3" />
                            98% Accuracy
                        </div>
                    </div>

                    <button className="w-full py-4 bg-white/5 border border-white/10 hover:border-tv-green hover:text-tv-green rounded-xl text-[10px] font-black uppercase tracking-widest transition-all hover:bg-tv-green/5">
                        Deep Diver Analysis
                    </button>
                </div>
            </div>
        </motion.div>
    );
});
