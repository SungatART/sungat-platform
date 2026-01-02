import React, { memo } from 'react';
import { Flame, Trophy } from 'lucide-react';
import { BorderBeam } from '../BorderBeam';
import { motion } from 'framer-motion';

interface ConsistencyEngineProps {
    streak: {
        current: number;
        best: number;
        dedIndex: number;
        lastActive: string;
    };
    compact?: boolean;
}

export const ConsistencyEngine: React.FC<ConsistencyEngineProps> = memo(function ConsistencyEngine({ streak, compact = false }) {
    return (
        <div className={`bg-zinc-900/40 backdrop-blur-xl rounded-[2.5rem] border border-white/5 shadow-2xl overflow-hidden relative group transition-all duration-700 hover:border-brand-gold/30 ${compact ? 'p-6' : 'p-8 sm:p-10'}`}>
            <BorderBeam size={200} duration={8} colorFrom="#D4AF37" colorTo="#EAB308" delay={2} />

            {/* Background Glow */}
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-brand-gold/5 blur-[80px] rounded-full group-hover:bg-brand-gold/10 transition-all duration-700" />

            <div className="relative z-10 space-y-10">
                <div className="flex items-center justify-between">
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <div className="w-8 h-8 rounded-xl bg-brand-gold/10 flex items-center justify-center">
                                <Flame className="w-4 h-4 text-brand-gold animate-pulse" />
                            </div>
                            <span className="text-[10px] font-black text-brand-gold uppercase tracking-[0.4em] italic leading-none">Neural Consistency</span>
                        </div>
                        <h3 className="text-2xl font-black text-white tracking-tighter uppercase italic leading-none">
                            Sync <span className="text-brand-gold not-italic">Streak</span>
                        </h3>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-brand-gold rounded-full shadow-[0_0_8px_#D4AF37]" />
                        <span className="text-[9px] font-black text-gray-500 uppercase tracking-widest italic">Node Active</span>
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="bg-zinc-950/50 p-6 rounded-3xl border border-white/5 shadow-inner">
                        <p className="text-[9px] font-black text-gray-600 uppercase tracking-[0.2em] mb-3 italic">Current Momentum</p>
                        <div className="flex items-baseline gap-2">
                            <p className="text-4xl font-black text-white italic tracking-tighter">{streak.current}</p>
                            <p className="text-xs font-black text-brand-gold uppercase italic">Days</p>
                        </div>
                    </div>
                    <div className="bg-zinc-950/50 p-6 rounded-3xl border border-white/5 shadow-inner">
                        <p className="text-[9px] font-black text-gray-600 uppercase tracking-[0.2em] mb-3 italic">Apex Performance</p>
                        <div className="flex items-baseline gap-2">
                            <p className="text-4xl font-black text-gray-400 italic tracking-tighter opacity-50">{streak.best}</p>
                            <p className="text-xs font-black text-gray-600 uppercase italic">Days</p>
                        </div>
                    </div>
                </div>

                {/* 7-Day Matrix */}
                <div className="space-y-4">
                    <div className="flex justify-between items-center">
                        <span className="text-[9px] font-black text-gray-600 uppercase tracking-[0.2em] italic">Weekly Protocol Matrix</span>
                        <span className="text-[9px] font-black text-brand-gold uppercase tracking-[0.2em] italic">Next Sync: 14h</span>
                    </div>
                    <div className="flex justify-between gap-2 sm:gap-4">
                        {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, i) => {
                            const isActive = i < streak.current % 7;
                            return (
                                <div key={i} className="flex-1 space-y-3 flex flex-col items-center group/day">
                                    <motion.div
                                        initial={false}
                                        animate={{
                                            backgroundColor: isActive ? '#D4AF37' : 'rgba(255,255,255,0.05)',
                                            scale: isActive ? 1 : 0.95,
                                            boxShadow: isActive ? '0 0 15px rgba(212,175,55,0.3)' : 'none'
                                        }}
                                        className="w-full aspect-[2/3] rounded-lg transition-all duration-500 relative overflow-hidden"
                                    >
                                        {isActive && (
                                            <motion.div
                                                className="absolute inset-0 bg-white/20"
                                                animate={{ x: ['100%', '-100%'] }}
                                                transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
                                            />
                                        )}
                                    </motion.div>
                                    <p className={`text-[8px] sm:text-[9px] font-black uppercase italic ${isActive ? 'text-brand-gold' : 'text-gray-700'}`}>{day}</p>
                                </div>
                            )
                        })}
                    </div>
                </div>

                <div className="space-y-4">
                    <div className="flex justify-between items-end">
                        <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest italic">System Reputation Index</span>
                        <span className="text-xl font-black text-brand-gold italic tracking-tighter">{streak.dedIndex}%</span>
                    </div>
                    <div className="w-full bg-zinc-950/80 rounded-full h-2 mb-6 overflow-hidden border border-white/5 relative">
                        <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${streak.dedIndex}%` }}
                            transition={{ duration: 1.5, ease: 'circOut' }}
                            className="bg-brand-gold h-full rounded-full shadow-[0_0_20px_rgba(212,175,55,0.4)]"
                        />
                    </div>
                </div>

                <div className="pt-6 border-t border-white/5">
                    <div className="flex items-center gap-4 p-5 bg-black/40 rounded-2xl border border-white/5 group-hover:border-brand-gold/20 transition-all shadow-xl">
                        <div className="w-12 h-12 rounded-xl bg-brand-gold text-black flex items-center justify-center shadow-lg shadow-brand-gold/20 flex-shrink-0">
                            <Trophy className="w-6 h-6" />
                        </div>
                        <div className="min-w-0">
                            <p className="text-[9px] font-black text-gray-600 uppercase tracking-wider mb-1 italic">Active Reputation Badge</p>
                            <p className="font-black text-white text-sm uppercase italic tracking-tight truncate">Consistent Operator • Tier 02</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
});
