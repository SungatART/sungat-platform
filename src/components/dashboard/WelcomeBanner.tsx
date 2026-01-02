import React, { memo, useState, useEffect } from 'react';
import { ShieldCheck, Trophy, Zap, Sparkles, Activity, TrendingUp } from 'lucide-react';
import { BorderBeam } from '../BorderBeam';
import { Profile } from '../../contexts/AuthContext';
import { analytics } from '../../services/analyticsService';

type DashboardTab = 'overview' | 'calendar' | 'applications' | 'messages' | 'opportunities' | 'roster' | 'community' | 'contracts' | 'pulse';

interface WelcomeBannerProps {
    userType: 'talent' | 'producer';
    userName: string;
    profile: Profile | null;
    profileReadyScore: number;
    setIsIdentityModalOpen: (open: boolean) => void;
    onTabChange: (tab: DashboardTab) => void;
    onViewChange?: (view: string) => void;
}

export const WelcomeBanner: React.FC<WelcomeBannerProps> = memo(function WelcomeBanner({
    userType,
    userName,
    profile,
    profileReadyScore,
    setIsIdentityModalOpen,
    onTabChange,
    onViewChange
}) {
    const [views, setViews] = useState<number>(0);

    useEffect(() => {
        const fetchStats = async () => {
            const stats = await analytics.getUserStats();
            if (stats) setViews(stats.totalViews);
        };
        fetchStats();
    }, []);

    const greeting = (() => {
        const hour = new Date().getHours();
        if (hour < 12) return 'Good Morning';
        if (hour < 17) return 'Good Afternoon';
        return 'Good Evening';
    })();

    return (
        <div className="bg-zinc-900/40 backdrop-blur-3xl p-10 sm:p-14 border border-white/5 rounded-[3rem] overflow-hidden relative group shadow-2xl transition-all duration-700">
            {/* Subtle Gradient Glow */}
            <div className="absolute -top-24 -left-24 w-96 h-96 bg-brand-gold/10 blur-[100px] rounded-full pointer-events-none group-hover:bg-brand-gold/20 transition-all duration-1000" />

            <BorderBeam size={600} duration={15} colorFrom="#D4AF37" colorTo="transparent" />

            <div className="relative z-10 flex flex-col xl:flex-row gap-16 xl:items-center">
                <div className="flex-1 space-y-8">
                    <div className="flex flex-wrap items-center gap-4">
                        <div className="inline-flex items-center gap-3 px-5 py-2 bg-white/5 backdrop-blur-3xl text-white/80 border border-white/10 rounded-2xl shadow-sm">
                            <div className="w-1.5 h-1.5 bg-tv-green rounded-full animate-pulse shadow-[0_0_10px_#22C55E]" />
                            <span className="text-[10px] font-black uppercase tracking-[0.2em] italic">
                                {userType === 'producer' ? 'Producer Access Protocol' : 'Talent Node Optimized'}
                            </span>
                        </div>

                        <button
                            onClick={() => onTabChange('pulse')}
                            className="inline-flex items-center gap-3 px-5 py-2 bg-zinc-950/80 backdrop-blur-3xl text-brand-gold border border-brand-gold/20 rounded-2xl hover:bg-brand-gold hover:text-black transition-all group/pulse"
                        >
                            <TrendingUp className="w-3.5 h-3.5 group-hover/pulse:scale-125 transition-transform" />
                            <span className="text-[10px] font-black uppercase tracking-[0.2em] italic">{views} Pulse Views</span>
                        </button>

                        {profile?.is_verified && (
                            <div className="inline-flex items-center gap-3 px-5 py-2 bg-brand-gold/10 backdrop-blur-3xl text-brand-gold border border-brand-gold/20 rounded-2xl">
                                <ShieldCheck className="w-3.5 h-3.5" />
                                <span className="text-[10px] font-black uppercase tracking-[0.2em] italic">Verified Entity</span>
                            </div>
                        )}
                    </div>

                    <div className="space-y-4">
                        <h1 className="text-5xl sm:text-7xl font-light text-white leading-[1.1] tracking-tighter">
                            {greeting}, <br />
                            <span className="font-black italic uppercase text-transparent bg-clip-text bg-gradient-to-br from-brand-gold via-yellow-400 to-yellow-600">
                                {userName || 'Agent'}
                            </span>
                        </h1>
                        <p className="text-gray-500 text-lg sm:text-xl max-w-2xl font-medium leading-relaxed border-l-2 border-brand-gold/20 pl-8">
                            {userType === 'producer'
                                ? 'Coordinate your cinematic assets, review live transmissions, and deploy casting protocols.'
                                : 'Your digital twin is currently broadcasting to the grid. Maintain high availability for optimal leads.'}
                        </p>
                    </div>

                    {/* Action Hub */}
                    <div className="flex flex-wrap gap-5 pt-4">
                        {userType === 'producer' ? (
                            <>
                                <button
                                    onClick={() => onTabChange('opportunities')}
                                    className="px-10 py-5 bg-brand-gold text-black rounded-[1.5rem] font-black text-xs uppercase tracking-[0.2em] hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center gap-3 shadow-2xl shadow-brand-gold/20 italic"
                                >
                                    <Zap className="w-4 h-4 fill-black" />
                                    Post Casting Call
                                </button>
                                <button
                                    onClick={() => onTabChange('contracts')}
                                    className="px-10 py-5 bg-white/5 text-white border border-white/10 rounded-[1.5rem] font-black text-xs uppercase tracking-[0.2em] hover:bg-white/10 transition-all active:scale-98 italic"
                                >
                                    Draft Agreement
                                </button>
                            </>
                        ) : (
                            <>
                                <button
                                    onClick={() => onViewChange?.('profiles')}
                                    className="px-10 py-5 bg-brand-gold text-black rounded-[1.5rem] font-black text-xs uppercase tracking-[0.2em] hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center gap-3 shadow-2xl shadow-brand-gold/20 italic"
                                >
                                    <Sparkles className="w-4 h-4 fill-black" />
                                    Calibrate Identity
                                </button>
                                <button
                                    onClick={() => onTabChange('opportunities')}
                                    className="px-10 py-5 bg-white/5 text-white border border-white/10 rounded-[1.5rem] font-black text-xs uppercase tracking-[0.2em] hover:bg-white/10 transition-all active:scale-98 italic"
                                >
                                    Scan Grid
                                </button>
                            </>
                        )}
                        {!profile?.is_verified && (
                            <button
                                onClick={() => setIsIdentityModalOpen(true)}
                                className="px-10 py-5 bg-record-red/10 border border-record-red/20 text-record-red text-[10px] font-black uppercase tracking-[0.2em] rounded-[1.5rem] hover:bg-record-red/20 transition-all flex items-center gap-3 italic"
                            >
                                <Activity className="w-4 h-4" />
                                Urgent: Verify Identity
                            </button>
                        )}
                    </div>
                </div>

                {/* Readiness Telemetry */}
                <div className="w-full xl:w-auto flex flex-col items-center gap-8 p-10 rounded-[2.5rem] bg-zinc-950/50 border border-white/5 backdrop-blur-3xl relative overflow-hidden group/gauge shadow-inner">
                    <div className="absolute inset-0 bg-brand-gold/5 opacity-0 group-hover/gauge:opacity-100 transition-opacity" />
                    <div className="relative w-44 h-44">
                        <svg className="w-full h-full -rotate-90 drop-shadow-[0_0_15px_rgba(212,175,55,0.2)]" viewBox="0 0 36 36">
                            <circle
                                cx="18" cy="18" r="16"
                                fill="none"
                                className="stroke-white/5"
                                strokeWidth="3"
                            />
                            <circle
                                cx="18" cy="18" r="16"
                                fill="none"
                                className="stroke-brand-gold transition-all duration-[1.5s] ease-out"
                                strokeWidth="3"
                                strokeDasharray={`${profileReadyScore}, 100`}
                                strokeLinecap="round"
                            />
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                            <span className="text-5xl font-black text-white italic tracking-tighter">{profileReadyScore}%</span>
                            <div className="w-8 h-[2px] bg-brand-gold mt-1 opacity-50" />
                        </div>
                    </div>
                    <div className="text-center relative z-10">
                        <p className="text-[10px] font-black text-gray-400 tracking-[0.3em] uppercase italic">Node Health</p>
                        <div className="mt-3 flex items-center justify-center gap-2">
                            <Trophy className={`w-4 h-4 ${profileReadyScore >= 80 ? 'text-brand-gold' : 'text-gray-600'}`} />
                            <span className="text-[11px] font-bold text-white uppercase tracking-wider">
                                {profileReadyScore >= 80 ? 'Protocol: Elite' : 'Protocol: Standard'}
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
});
