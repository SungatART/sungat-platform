/* eslint-disable react-refresh/only-export-components */
import { useMemo } from 'react';
import { CheckCircle, Circle, TrendingUp } from 'lucide-react';
import { logger } from '../lib/logger';

interface ProfileData {
    full_name?: string | null;
    avatar_url?: string | null;
    bio?: string | null;
    location?: string | null;
    city?: string | null; // Added alias for location
    phone?: string | null;
    skills?: string[] | null;
    experience?: string | null;
    portfolio_items?: unknown[] | null;
    portfolio_images?: string[] | null; // Added support for portfolio_images
    social_links?: {
        instagram?: string | null;
        twitter?: string | null;
        linkedin?: string | null;
    } | null;
    email_verified?: boolean | null;
    role?: string | null; // Added role
}

interface ProfileCompletionProps {
    profile: ProfileData;
    userType?: 'talent' | 'client' | 'production_house' | 'location_provider' | 'admin';
    onEdit?: () => void;
}

export function ProfileCompletion({ profile, userType = 'talent', onEdit }: ProfileCompletionProps) {
    const completion = useProfileCompletion(profile, userType, onEdit);

    return (
        <div className="bg-white rounded-2xl border-2 border-gray-200 p-6">
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-blue-100 rounded-lg">
                        <TrendingUp className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                        <h3 className="font-bold text-lg">Profile Completion</h3>
                        <p className="text-sm text-gray-600">
                            {completion.percentage}% Complete
                        </p>
                    </div>
                </div>
                <div className="text-right">
                    <div className="text-3xl font-bold text-blue-600">
                        {completion.percentage}%
                    </div>
                </div>
            </div>

            {/* Progress Bar */}
            <div className="mb-6">
                <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                    <div
                        className="h-full bg-gradient-to-r from-blue-500 to-blue-600 transition-all duration-500 ease-out w-[var(--progress)]"
                        style={{ '--progress': `${completion.percentage}%` } as React.CSSProperties}
                    />
                </div>
            </div>

            {/* Completion Items */}
            <div className="space-y-3">
                {completion.items.map((item, index) => (
                    <div
                        key={index}
                        className={`flex items-start gap-3 p-3 rounded-lg transition-all duration-200 ${item.completed
                            ? 'bg-green-50 border border-green-200'
                            : 'bg-gray-50 border border-gray-200 hover:border-blue-300'
                            }`}
                    >
                        {item.completed ? (
                            <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                        ) : (
                            <Circle className="w-5 h-5 text-gray-400 flex-shrink-0 mt-0.5" />
                        )}
                        <div className="flex-1 min-w-0">
                            <p
                                className={`font-medium ${item.completed ? 'text-green-900' : 'text-gray-900'
                                    }`}
                            >
                                {item.label}
                            </p>
                            {!item.completed && item.description && (
                                <p className="text-sm text-gray-600 mt-0.5">{item.description}</p>
                            )}
                        </div>
                        {!item.completed && item.action && (
                            <button
                                onClick={item.action}
                                className="text-sm text-blue-600 hover:text-blue-700 font-medium whitespace-nowrap"
                            >
                                Add
                            </button>
                        )}
                    </div>
                ))}
            </div>

            {/* Incentive Message */}
            {completion.percentage < 100 && (
                <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                    <p className="text-sm text-blue-800">
                        <strong>💡 Complete your profile to:</strong>
                    </p>
                    <ul className="text-sm text-blue-700 mt-2 space-y-1 list-disc list-inside">
                        <li>Increase visibility by up to 5x</li>
                        <li>Get more opportunities</li>
                        <li>Build trust with clients</li>
                        <li>Stand out from the competition</li>
                    </ul>
                </div>
            )}

            {/* Completion Badge */}
            {completion.percentage === 100 && (
                <div className="mt-6 p-4 bg-gradient-to-r from-green-50 to-blue-50 border-2 border-green-200 rounded-lg text-center">
                    <div className="inline-flex items-center justify-center w-12 h-12 bg-green-100 rounded-full mb-2">
                        <CheckCircle className="w-6 h-6 text-green-600" />
                    </div>
                    <p className="font-bold text-green-900">Profile Complete! 🎉</p>
                    <p className="text-sm text-green-700 mt-1">
                        Your profile is now fully optimized
                    </p>
                </div>
            )}
        </div>
    );
}

/**
 * Compact Profile Completion Widget
 */
export function ProfileCompletionWidget({ profile, userType = 'talent', onEdit }: ProfileCompletionProps) {
    const completion = useProfileCompletion(profile, userType, onEdit);

    return (
        <div className="bg-white rounded-lg border border-gray-200 p-4">
            <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">Profile Strength</span>
                <span className="text-sm font-bold text-blue-600">{completion.percentage}%</span>
            </div>
            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                <div
                    className="h-full bg-blue-600 transition-all duration-500 w-[var(--progress)]"
                    style={{ '--progress': `${completion.percentage}%` } as React.CSSProperties}
                />
            </div>
            <p className="text-xs text-gray-600 mt-2">
                {completion.completedCount} of {completion.totalCount} items complete
            </p>
        </div>
    );
}

/**
 * Profile Completion Progress Bar (Minimal)
 */
export function ProfileCompletionBar({ profile, userType = 'talent' }: ProfileCompletionProps) {
    const completion = useProfileCompletion(profile, userType);

    if (completion.percentage === 100) return null;

    return (
        <div className="bg-yellow-50 border-b border-yellow-200 py-3 px-4">
            <div className="max-w-7xl mx-auto">
                <div className="flex items-center gap-4">
                    <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                            <span className="text-sm font-medium text-yellow-900">
                                Complete your profile ({completion.percentage}%)
                            </span>
                            <span className="text-xs text-yellow-700">
                                {completion.completedCount}/{completion.totalCount} done
                            </span>
                        </div>
                        <div className="h-2 bg-yellow-200 rounded-full overflow-hidden">
                            <div
                                className="h-full bg-yellow-600 transition-all duration-500 w-[var(--progress)]"
                                style={{ '--progress': `${completion.percentage}%` } as React.CSSProperties}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

/**
 * Hook to calculate profile completion
 */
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

/**
 * Get completion items based on user type
 */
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

    // Talent-specific items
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

    // Client/Production House items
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

/**
 * Calculate profile completion percentage (utility function)
 */
export function calculateProfileCompletion(profile: ProfileData, userType: string = 'talent'): number {
    const items = getCompletionItems(profile, userType);
    const completedCount = items.filter((item) => item.completed).length;
    return Math.round((completedCount / items.length) * 100);
}
