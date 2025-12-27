import { cn } from "../lib/utils";

function Skeleton({
    className,
    ...props
}: React.HTMLAttributes<HTMLDivElement>) {
    return (
        <div
            className={cn("animate-pulse rounded-md bg-white/10", className)}
            {...props}
        />
    )
}

export { Skeleton };

export function SkeletonTalentCard() {
    return (
        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
            <div className="aspect-[3/4] bg-gray-100 animate-pulse" />
            <div className="p-6">
                <div className="h-6 w-3/4 bg-gray-100 rounded mb-4 animate-pulse" />
                <div className="h-4 w-1/2 bg-gray-100 rounded mb-4 animate-pulse" />
                <div className="flex gap-2 mb-4">
                    <div className="h-4 w-16 bg-gray-100 rounded animate-pulse" />
                    <div className="h-4 w-16 bg-gray-100 rounded animate-pulse" />
                </div>
                <div className="pt-4 border-t border-gray-100 flex justify-between">
                    <div className="h-6 w-20 bg-gray-100 rounded animate-pulse" />
                    <div className="h-6 w-12 bg-gray-100 rounded animate-pulse" />
                </div>
            </div>
        </div>
    );
}

export function SkeletonOpportunityCard() {
    return (
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
            <div className="flex justify-between mb-4">
                <div className="h-6 w-1/2 bg-gray-100 rounded animate-pulse" />
                <div className="h-6 w-6 bg-gray-100 rounded-full animate-pulse" />
            </div>
            <div className="h-4 w-full bg-gray-100 rounded mb-2 animate-pulse" />
            <div className="h-4 w-3/4 bg-gray-100 rounded mb-6 animate-pulse" />
            <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="h-4 w-full bg-gray-100 rounded animate-pulse" />
                <div className="h-4 w-full bg-gray-100 rounded animate-pulse" />
            </div>
            <div className="pt-4 border-t border-gray-100 flex justify-between">
                <div className="h-4 w-24 bg-gray-100 rounded animate-pulse" />
                <div className="h-10 w-24 bg-gray-100 rounded-lg animate-pulse" />
            </div>
        </div>
    );
}

export function SkeletonProfileLoader() {
    return (
        <div className="max-w-4xl mx-auto space-y-8 animate-pulse">
            <div className="text-center space-y-4">
                <div className="h-8 w-48 bg-gray-100 rounded-full mx-auto" />
                <div className="h-12 w-96 bg-gray-100 rounded-lg mx-auto" />
                <div className="h-6 w-64 bg-gray-100 rounded-lg mx-auto" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[1, 2, 3].map(i => (
                    <div key={i} className="h-64 bg-gray-100 rounded-3xl" />
                ))}
            </div>
        </div>
    );
}
