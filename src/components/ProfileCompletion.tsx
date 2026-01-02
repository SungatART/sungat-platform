/* eslint-disable react-refresh/only-export-components */
import { useMemo } from 'react';
import { CheckCircle, Circle, TrendingUp, Sparkles, ChevronRight } from 'lucide-react';
import { logger } from '../lib/logger';

interface ProfileData {
    full_name?: string | null;
    avatar_url?: string | null;
    bio?: string | null;
    location?: string | null;
    city?: string | null;
    phone?: string | null;
    skills?: string[] | null;
    experience?: string | null;
    portfolio_items?: unknown[] | null;
    portfolio_images?: string[] | null;
    social_links?: {
        instagram?: string | null;
        twitter?: string | null;
        linkedin?: string | null;
    } | null;
    email_verified?: boolean | null;
    role?: string | null;
}

interface ProfileCompletionProps {
    profile: ProfileData;
    userType?: 'talent' | 'client' | 'production_house' | 'location_provider' | 'admin';
    onEdit?: () => void;
}

export function ProfileCompletion({ profile, userType = 'talent', onEdit }: ProfileCompletionProps) {
    const completion = useProfileCompletion(profile, userType, onEdit);

    return (
        <div className="bg-zinc-900/40 backdrop-blur-xl rounded-[2.5rem] border border-white/5 p-10 shadow-2xl font-body relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                <Sparkles className="w-12 h-12 text-brand-gold" />
            </div>

            {/* Header */}
            <div className="flex items-center justify-between mb-10 relative z-10">
                <div className="flex items-center gap-5">
                    <div className="w-14 h-14 bg-brand-gold/10 text-brand-gold rounded-2xl flex items-center justify-center border border-brand-gold/20 shadow-lg">
                        <TrendingUp className="w-7 h-7" />
                    </div>
                    <div>
                        <h3 className="font-bold text-2xl text-white tracking-tight">Profile Strength</h3>
                        <p className="text-sm text-gray-500 font-medium">
                            {completion.percentage}% of your potential unlocked
                        </p>
                    </div>
                </div>
            </div>

            {/* Progress Bar */}
            <div className="mb-12 relative">
                <div className="h-4 bg-zinc-950 rounded-full overflow-hidden p-1 shadow-inner border border-white/5">
                    <div
                        className="h-full bg-gradient-to-r from-brand-gold to-yellow-500 transition-all duration-1000 ease-out rounded-full shadow-[0_0_15px_rgba(212,175,55,0.4)]"
                        style={{ width: `${completion.percentage}%` }}
                    />
                </div>
            </div>

            {/* Completion Items */}
            <div className="space-y-4 relative z-10">
                {completion.items.map((item, index) => (
                    <div
                        key={index}
                        className={`flex items-center gap-5 p-5 rounded-[1.5rem] transition-all duration-300 border ${item.completed
                            ? 'bg-zinc-950/50 border-white/5'
                            : 'bg-white/5 border-white/10 hover:border-brand-gold/30'
                            }`}
                    >
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${item.completed ? 'bg-green-500/10 text-green-500' : 'bg-white/5 text-gray-600'}`}>
                            {item.completed ? (
                                <CheckCircle className="w-5 h-5" />
                            ) : (
                                <Circle className="w-5 h-5" />
                            )}
                        </div>
                        <div className="flex-1 min-w-0">
                            <p
                                className={`font-bold text-sm tracking-tight ${item.completed ? 'text-white' : 'text-gray-400'}`}
                            >
                                {item.label}
                            </p>
                            {!item.completed && item.description && (
                                <p className="text-[11px] text-gray-600 mt-0.5 font-medium">{item.description}</p>
                            )}
                        </div>
                        {!item.completed && item.action && (
                            <button
                                onClick={item.action}
                                className="text-[10px] font-bold uppercase tracking-widest bg-white text-black px-5 py-2.5 rounded-xl hover:bg-brand-gold hover:text-white transition-all shadow-lg active:scale-95 flex items-center gap-2 group/btn"
                            >
                                Optimize
                                <ChevronRight className="w-3 h-3 group-hover/btn:translate-x-1 transition-transform" />
                            </button>
                        )}
                    </div>
                ))}
            </div>

            {/* Incentive Message */}
            {completion.percentage < 100 && (
                <div className="mt-12 p-8 bg-zinc-950/80 rounded-[2rem] border border-brand-gold/20 shadow-xl relative overflow-hidden group/inc">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-brand-gold/5 blur-[40px] rounded-full group-hover/inc:bg-brand-gold/10 transition-all" />
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-gold mb-6 flex items-center gap-2">
                        <Sparkles className="w-3.5 h-3.5" />
                        Platform Privileges:
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {[
                            "Increase Visibility",
                            "Access Premium Bids",
                            "Verified Credibility",
                            "Elite Network Status"
                        ].map((text, i) => (
                            <li key={i} className="flex items-center gap-3 text-xs font-semibold text-gray-400">
                                <div className="w-1.5 h-1.5 bg-brand-gold rounded-full shadow-[0_0_8px_rgba(212,175,55,0.6)]" />
                                {text}
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
}

export function ProfileCompletionWidget({ profile, userType = 'talent', onEdit }: ProfileCompletionProps) {
    const completion = useProfileCompletion(profile, userType, onEdit);

    return (
        <div className="bg-zinc-900/50 backdrop-blur-xl rounded-[2.5rem] border border-white/5 p-8 shadow-2xl font-body group hover:border-brand-gold/20 transition-all">
            <div className="flex items-center justify-between mb-5">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500">Security Strength</span>
                <span className="text-2xl font-bold text-brand-gold tracking-tight">{completion.percentage}%</span>
            </div>
            <div className="h-3 bg-zinc-950 rounded-full overflow-hidden p-0.5 border border-white/5">
                <div
                    className="h-full bg-gradient-to-r from-brand-gold to-yellow-500 transition-all duration-1000 ease-out rounded-full"
                    style={{ width: `${completion.percentage}%` }}
                />
            </div>
            <p className="text-[10px] font-bold uppercase tracking-widest text-gray-600 mt-5 flex items-center gap-2">
                <CheckCircle className="w-3.5 h-3.5 text-brand-gold/40" />
                {completion.completedCount} / {completion.totalCount} Optimized
            </p>
        </div>
    );
}

export function ProfileCompletionBar({ profile, userType = 'talent' }: ProfileCompletionProps) {
    const completion = useProfileCompletion(profile, userType);

    if (completion.percentage === 100) return null;

    return (
        <div className="bg-zinc-900 border-b border-white/5 py-3 px-6 shadow-2xl">
            <div className="max-w-7xl mx-auto">
                <div className="flex items-center gap-6">
                    <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                            <span className="text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
                                <Sparkles className="w-3 h-3 text-brand-gold" />
                                Optimize Profile ({completion.percentage}%)
                            </span>
                            <span className="text-[10px] font-bold text-gray-500">
                                {completion.completedCount}/{completion.totalCount} completed
                            </span>
                        </div>
                        <div className="h-1.5 bg-zinc-950 rounded-full overflow-hidden border border-white/5">
                            <div
                                className="h-full bg-brand-gold transition-all duration-500"
                                style={{ width: `${completion.percentage}%` }}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export function useProfileCompletion(profile: ProfileData, userType: string = 'talent', onEdit?: () => void) {
    return useMemo(() => {
        const items = getCompletionItems(profile, userType, onEdit);
        const completedCount = items.filter((item) => item.completed).length;
        const totalCount = items.length;
        const percentage = Math.round((completedCount / totalCount) * 100);

        return {
            items,
            completedCount,
            totalCount,
            percentage,
        };
    }, [profile, userType, onEdit]);
}

function getCompletionItems(profile: ProfileData, userType: string, onEdit?: () => void) {
    const handleAction = () => {
        if (onEdit) onEdit();
        else logger.debug('Edit action triggered, but no handler provided', undefined, 'ProfileCompletion');
    };

    const baseItems = [
        {
            label: 'Profile Photo',
            description: 'Add a professional photo',
            completed: !!profile.avatar_url,
            action: handleAction,
        },
        {
            label: 'Full Name',
            description: 'Add your full name',
            completed: !!profile.full_name,
            action: handleAction,
        },
        {
            label: 'Bio',
            description: 'Tell us about yourself',
            completed: !!profile.bio && profile.bio.length > 20,
            action: handleAction,
        },
        {
            label: 'Location',
            description: 'Add your city/region',
            completed: !!profile.location,
            action: handleAction,
        },
        {
            label: 'Contact Number',
            description: 'Add your phone number',
            completed: !!profile.phone,
            action: handleAction,
        },
        {
            label: 'Email Verified',
            description: 'Verify your email address',
            completed: !!profile.email_verified,
            action: handleAction,
        },
    ];

    if (userType === 'talent') {
        const hasPortfolio = (profile.portfolio_items && profile.portfolio_items.length >= 3) ||
            (profile.portfolio_images && profile.portfolio_images.length >= 3);

        return [
            ...baseItems,
            {
                label: 'Skills',
                description: 'Add at least 3 skills',
                completed: !!profile.skills && profile.skills.length >= 3,
                action: handleAction,
            },
            {
                label: 'Experience',
                description: 'Add your experience level',
                completed: !!profile.experience,
                action: handleAction,
            },
            {
                label: 'Portfolio',
                description: 'Add at least 3 portfolio items',
                completed: !!hasPortfolio,
                action: handleAction,
            },
            {
                label: 'Social Links',
                description: 'Connect at least one social account',
                completed: !!(
                    profile.social_links?.instagram ||
                    profile.social_links?.twitter ||
                    profile.social_links?.linkedin
                ),
                action: handleAction,
            },
        ];
    }

    if (userType === 'client' || userType === 'production_house') {
        return [
            ...baseItems,
            {
                label: 'Company Info',
                description: 'Add company details',
                completed: !!profile.bio && profile.bio.length > 50,
                action: handleAction,
            },
            {
                label: 'Website',
                description: 'Add your website URL',
                completed: !!profile.social_links?.linkedin,
                action: handleAction,
            },
        ];
    }

    return baseItems;
}

export function calculateProfileCompletion(profile: ProfileData, userType: string = 'talent'): number {
    const items = getCompletionItems(profile, userType);
    const completedCount = items.filter((item) => item.completed).length;
    return Math.round((completedCount / items.length) * 100);
}
