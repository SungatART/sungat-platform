import React, { memo } from 'react';
import { Flame, Trophy, Award } from 'lucide-react';
import { BorderBeam } from '../BorderBeam';

interface ConsistencyEngineProps {
    streak: {
        current: number;
        best: number;
        dedIndex: number;
        lastActive: string;
    };
}

export const ConsistencyEngine: React.FC<ConsistencyEngineProps> = memo(function ConsistencyEngine({ streak }) {
    return (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
            {/* Consistency Streak Tracker */}
            <div className="lg:col-span-8 card-glass p-6 sm:p-10 rounded-3xl border-white/5 relative group">
                <BorderBeam size={200} duration={8} colorFrom="#f97316" colorTo="#fbbf24" delay={2} />
                <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
                    <Flame className="w-48 h-48 text-orange-600" />
                </div>

                <div className="relative z-10 space-y-8">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div>
                            <h3 className="text-xl sm:text-2xl font-display font-black text-white flex items-center gap-3 uppercase tracking-tight mb-1">
                                Consistency Engine <Flame className="w-6 h-6 text-orange-500 animate-pulse" />
                            </h3>
                            <p className="text-script text-xs font-medium text-gray-400 italic">Maintaining high-frequency activity leads to priority placement.</p>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="bg-white/5 px-4 py-2 rounded-xl border border-white/10">
                                <p className="text-[8px] font-black text-gray-500 uppercase tracking-widest mb-1">Current Streak</p>
                                <p className="text-xl font-black text-white italic">{streak.current} Days</p>
                            </div>
                            <div className="bg-orange-500/10 px-4 py-2 rounded-xl border border-orange-500/20">
                                <p className="text-[8px] font-black text-orange-500 uppercase tracking-widest mb-1">Best Echo</p>
                                <p className="text-xl font-black text-orange-500 italic">{streak.best} Days</p>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-7 gap-2">
                        {[...Array(7)].map((_, i) => (
                            <div key={i} className="space-y-2">
                                <div className={`h-12 sm:h-16 rounded-xl border transition-all duration-500 ${i < streak.current % 7 ? 'bg-gradient-to-br from-orange-500 to-yellow-500 border-none shadow-[0_0_15px_rgba(249,115,22,0.3)]' : 'bg-white/5 border-white/5'}`} />
                                <p className="text-[8px] font-black text-center text-gray-500 uppercase">{['M', 'T', 'W', 'T', 'F', 'S', 'S'][i]}</p>
                            </div>
                        ))}
                    </div>

                    <div className="flex flex-col sm:flex-row items-center gap-6 p-6 bg-black/40 rounded-2xl border border-white/5">
                        <div className="flex-1 w-full space-y-3">
                            <div className="flex justify-between items-end">
                                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500">Dedication Index</span>
                                <span className="text-lg font-black text-white italic">{streak.dedIndex}%</span>
                            </div>
                            <div className="w-full bg-white/5 rounded-full h-1.5 overflow-hidden">
                                <div
                                    className="bg-gradient-to-r from-orange-500 via-tv-green to-white h-full rounded-full transition-all duration-1000 streak-bar-fill"
                                    style={{ "--streak-width": `${streak.dedIndex}%` } as React.CSSProperties}
                                />
                            </div>
                        </div>
                        <div className="w-full sm:w-auto bg-white text-black px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest whitespace-nowrap text-center shadow-glow-white">
                            Elite Status
                        </div>
                    </div>
                </div>
            </div>

            {/* Rising Star Status */}
            <div className="lg:col-span-4 card-glass p-8 sm:p-10 rounded-3xl border-white/5 relative flex flex-col justify-between group overflow-hidden">
                <div className="absolute -right-8 -top-8 p-12 bg-tv-green/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>

                <div className="relative z-10">
                    <h3 className="text-xl sm:text-2xl font-display font-black text-white flex items-center gap-3 uppercase tracking-tight mb-3">
                        Status <Trophy className="w-6 h-6 text-tv-green" />
                    </h3>
                    <p className="text-script text-sm font-medium italic leading-relaxed">System scan: You are in the top 10% of global performers this cycle.</p>
                </div>

                <div className="space-y-6 relative z-10 mt-10">
                    <div className="flex items-center gap-4 p-4 bg-white/5 rounded-2xl border border-white/10 group-hover:border-tv-green/30 transition-all">
                        <div className="w-12 h-12 rounded-xl bg-tv-green text-black flex items-center justify-center shadow-glow-tv-green">
                            <Award className="w-7 h-7" />
                        </div>
                        <div>
                            <p className="text-[8px] font-black text-gray-500 uppercase tracking-widest leading-none mb-1.5">Active Badge</p>
                            <p className="font-display font-black text-white text-lg uppercase italic tracking-tight">Consistent Hero</p>
                        </div>
                    </div>
                    <button className="w-full py-4 bg-white text-black font-black uppercase tracking-widest text-[10px] rounded-xl hover:scale-[1.02] active:scale-[0.98] transition-all shadow-glow-white">
                        Access Perks
                    </button>
                </div>
            </div>
        </div>
    );
});
