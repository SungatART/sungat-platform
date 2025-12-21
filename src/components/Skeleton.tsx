/**
 * Loading Skeleton Components
 * 
 * Provides beautiful loading states while content is being fetched.
 * Improves perceived performance and user experience.
 */

interface SkeletonProps {
    className?: string;
    style?: React.CSSProperties;
}

/**
 * Base Skeleton component with shimmer animation
 */
export function Skeleton({ className = '' }: SkeletonProps) {
    return (
        <div
            className={`animate-pulse bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%] rounded animate-shimmer ${className}`}
        />
    );
}

/**
 * Text line skeleton
 */
export function SkeletonText({ className = '', lines = 1 }: SkeletonProps & { lines?: number }) {
    return (
        <div className={`space-y-2 ${className}`}>
            {Array.from({ length: lines }).map((_, i) => (
                <Skeleton
                    key={i}
                    className={`h-4 ${i === lines - 1 && lines > 1 ? 'w-3/4' : 'w-full'}`}
                />
            ))}
        </div>
    );
}

/**
 * Title skeleton
 */
export function SkeletonTitle({ className = '' }: SkeletonProps) {
    return <Skeleton className={`h-8 w-2/3 ${className}`} />;
}

/**
 * Avatar/Circle skeleton
 */
export function SkeletonAvatar({ size = 'md', className = '' }: SkeletonProps & { size?: 'sm' | 'md' | 'lg' }) {
    const sizes = {
        sm: 'w-8 h-8',
        md: 'w-12 h-12',
        lg: 'w-16 h-16',
    };

    return <Skeleton className={`${sizes[size]} rounded-full ${className}`} />;
}

/**
 * Image skeleton
 */
export function SkeletonImage({ aspectRatio = '16/9', className = '' }: SkeletonProps & { aspectRatio?: string }) {
    return (
        <Skeleton
            className={`w-full ${className}`}
            style={{ aspectRatio }}
        />
    );
}

/**
 * Card skeleton
 */
export function SkeletonCard({ className = '' }: SkeletonProps) {
    return (
        <div className={`border border-gray-200 rounded-2xl p-6 ${className}`}>
            <SkeletonImage aspectRatio="16/9" className="mb-4" />
            <SkeletonTitle className="mb-3" />
            <SkeletonText lines={3} />
        </div>
    );
}

/**
 * Profile skeleton
 */
export function SkeletonProfile({ className = '' }: SkeletonProps) {
    return (
        <div className={`flex items-center gap-4 ${className}`}>
            <SkeletonAvatar size="lg" />
            <div className="flex-1">
                <Skeleton className="h-5 w-32 mb-2" />
                <Skeleton className="h-4 w-48" />
            </div>
        </div>
    );
}

/**
 * List skeleton
 */
export function SkeletonList({ items = 3, className = '' }: SkeletonProps & { items?: number }) {
    return (
        <div className={`space-y-4 ${className}`}>
            {Array.from({ length: items }).map((_, i) => (
                <div key={i} className="flex items-center gap-4">
                    <SkeletonAvatar />
                    <div className="flex-1">
                        <Skeleton className="h-4 w-3/4 mb-2" />
                        <Skeleton className="h-3 w-1/2" />
                    </div>
                </div>
            ))}
        </div>
    );
}

/**
 * Table skeleton
 */
export function SkeletonTable({ rows = 5, columns = 4, className = '' }: SkeletonProps & { rows?: number; columns?: number }) {
    return (
        <div className={`space-y-3 ${className}`}>
            {/* Header */}
            <div className={`grid gap-4 grid-cols-${columns}`}>
                {Array.from({ length: columns }).map((_, i) => (
                    <Skeleton key={i} className="h-4" />
                ))}
            </div>

            {/* Rows */}
            {Array.from({ length: rows }).map((_, rowIndex) => (
                <div key={rowIndex} className={`grid gap-4 grid-cols-${columns}`}>
                    {Array.from({ length: columns }).map((_, colIndex) => (
                        <Skeleton key={colIndex} className="h-4" />
                    ))}
                </div>
            ))}
        </div>
    );
}

/**
 * Talent Card Skeleton (specific to your app)
 */
export function SkeletonTalentCard({ className = '' }: SkeletonProps) {
    return (
        <div className={`bg-white rounded-2xl border border-gray-200 overflow-hidden ${className}`}>
            <SkeletonImage aspectRatio="3/4" />
            <div className="p-4">
                <Skeleton className="h-6 w-3/4 mb-2" />
                <Skeleton className="h-4 w-1/2 mb-3" />
                <div className="flex gap-2">
                    <Skeleton className="h-6 w-16 rounded-full" />
                    <Skeleton className="h-6 w-20 rounded-full" />
                </div>
            </div>
        </div>
    );
}

/**
 * Opportunity Card Skeleton
 */
export function SkeletonOpportunityCard({ className = '' }: SkeletonProps) {
    return (
        <div className={`bg-white rounded-2xl border border-gray-200 p-6 ${className}`}>
            <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                    <Skeleton className="h-6 w-3/4 mb-2" />
                    <Skeleton className="h-4 w-1/2" />
                </div>
                <Skeleton className="h-8 w-8 rounded-full" />
            </div>
            <SkeletonText lines={2} className="mb-4" />
            <div className="flex gap-2">
                <Skeleton className="h-8 w-24 rounded-lg" />
                <Skeleton className="h-8 w-20 rounded-lg" />
            </div>
        </div>
    );
}

/**
 * Page Loading Skeleton
 */
export function SkeletonPage({ className = '' }: SkeletonProps) {
    return (
        <div className={`max-w-7xl mx-auto px-4 py-8 ${className}`}>
            {/* Header */}
            <div className="mb-8">
                <Skeleton className="h-12 w-1/3 mb-4" />
                <Skeleton className="h-6 w-1/2" />
            </div>

            {/* Grid of cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {Array.from({ length: 6 }).map((_, i) => (
                    <SkeletonCard key={i} />
                ))}
            </div>
        </div>
    );
}

export function SkeletonLocationLoader() {
    return <SkeletonCard />;
}

export function SkeletonProfileLoader() {
    return (
        <div className="animate-fade-in space-y-8">
            <div className="text-center mb-12">
                <Skeleton className="h-8 w-48 mx-auto mb-4 rounded-full" />
                <Skeleton className="h-12 w-3/4 mx-auto mb-4" />
                <Skeleton className="h-6 w-1/2 mx-auto" />
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {Array.from({ length: 3 }).map((_, i) => (
                    <div key={i} className="border border-gray-200 rounded-2xl p-8">
                        <div className="flex justify-between mb-6">
                            <Skeleton className="w-16 h-16 rounded-2xl" />
                            <Skeleton className="w-10 h-10 rounded-lg" />
                        </div>
                        <Skeleton className="h-8 w-3/4 mb-3" />
                        <SkeletonText lines={2} className="mb-6" />
                        <div className="space-y-3 mb-6">
                            {Array.from({ length: 4 }).map((_, j) => (
                                <Skeleton key={j} className="h-4 w-full" />
                            ))}
                        </div>
                        <Skeleton className="h-12 w-full rounded-lg" />
                    </div>
                ))}
            </div>
        </div>
    );
}
