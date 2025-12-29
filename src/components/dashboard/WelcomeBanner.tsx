import React, { memo } from 'react';
import { ShieldCheck, ArrowRight, Trophy } from 'lucide-react';
import { BorderBeam } from '../BorderBeam';

import { Profile } from '../../contexts/AuthContext';

type DashboardTab = 'overview' | 'calendar' | 'applications' | 'messages' | 'opportunities' | 'roster' | 'community' | 'contracts';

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
    const greeting = (() => {
        const hour = new Date().getHours();
        if (hour < 12) return 'Good Morning';
        if (hour < 17) return 'Good Afternoon';
        return 'Good Evening';
    })();

    return (
        <div className="card-glass p-8 sm:p-12 rounded-3xl border-white/5 overflow-hidden relative group">
            <BorderBeam size={400} duration={20} colorFrom="#22c55e" colorTo="#ffffff" />

            {/* Abstract visual elements */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-tv-green/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2 group-hover:bg-tv-green/10 transition-colors duration-1000"></div>

            <div className="relative z-10 flex flex-col lg:flex-row gap-8 lg:items-center">
                <div className="flex-1 space-y-4">
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full">
                        <div className="w-1.5 h-1.5 bg-tv-green rounded-full animate-pulse" />
                        <span className="text-[10px] font-black text-tv-green uppercase tracking-widest">
                            {userType === 'producer' ? 'Executive Uplink Active' : 'Talent Record Active'}
                        </span>
                    </div>

                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-black text-white leading-[0.9] tracking-tighter uppercase italic">
                        {greeting}, <br className="sm:hidden" />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">{userName}</span>
                        {profile?.is_verified && (
                            <span className="inline-flex ml-4 align-middle">
                                <ShieldCheck className="w-8 h-8 text-tv-green" />
                            </span>
                        )}
                    </h1>

                    <div className="flex flex-wrap gap-4 pt-2">
                        {!profile?.is_verified && (
                            <button
                                onClick={() => setIsIdentityModalOpen(true)}
                                className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-tv-green hover:text-white transition-all group/btn"
                            >
                                <ShieldCheck className="w-4 h-4" />
                                Initialize Verification
                                <ArrowRight className="w-3 h-3 group-hover/btn:translate-x-1 transition-transform" />
                            </button>
                        )}
                        <div className="hidden sm:flex items-center gap-2 bg-tv-green text-black px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">
                            <Trophy className="w-3 h-3" />
                            {profileReadyScore >= 80 ? 'Elite Status' : 'Rising Star'}
                        </div>
                    </div>

                    <p className="text-script text-base sm:text-lg max-w-2xl font-medium leading-relaxed italic">
                        {userType === 'producer'
                            ? 'Your productions are currently in high demand. Review new applications and finalize contracts.'
                            : 'The media landscape is evolving. Your profile is trending in the top 5% of active creators.'}
                    </p>

                    {/* Quick Actions */}
                    <div className="flex flex-wrap gap-3 pt-6 border-t border-white/5">
                        {userType === 'producer' ? (
                            <>
                                <button
                                    onClick={() => onTabChange('opportunities')}
                                    className="px-6 py-2 bg-white text-black rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-tv-green transition-all shadow-glow-white hover:shadow-glow-tv-green"
                                >
                                    Post Casting Call
                                </button>
                                <button
                                    onClick={() => onTabChange('contracts')}
                                    className="px-6 py-2 bg-white/5 border border-white/10 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-white/10 transition-all"
                                >
                                    Draft Protocol
                                </button>
                            </>
                        ) : (
                            <>
                                <button
                                    onClick={() => onViewChange?.('profiles')}
                                    className="px-6 py-2 bg-white text-black rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-tv-green transition-all shadow-glow-white hover:shadow-glow-tv-green"
                                >
                                    Update Portfolio
                                </button>
                                <button
                                    onClick={() => onTabChange('opportunities')}
                                    className="px-6 py-2 bg-white/5 border border-white/10 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-white/10 transition-all"
                                >
                                    Scout Opportunities
                                </button>
                            </>
                        )}
                    </div>
                </div>

                {/* Profile Readiness Gauge */}
                <div className="w-full lg:w-48 flex flex-col items-center gap-4 p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md">
                    <div className="relative w-28 h-28">
                        <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                            <circle
                                cx="18" cy="18" r="16"
                                fill="none"
                                className="stroke-white/5"
                                strokeWidth="2.5"
                            />
                            <circle
                                cx="18" cy="18" r="16"
                                fill="none"
                                className="stroke-tv-green transition-all duration-1000"
                                strokeWidth="2.5"
                                strokeDasharray={`${profileReadyScore}, 100`}
                                strokeLinecap="round"
                            />
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                            <span className="text-3xl font-display font-black text-white leading-none">{profileReadyScore}%</span>
                        </div>
                    </div>
                    <div className="text-center">
                        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-tv-green">Core Integrity</p>
                        <p className="text-[8px] font-bold text-gray-500 uppercase tracking-widest mt-1">Profile Strength Index</p>
                    </div>
                </div>
            </div>
        </div>
    );
});
