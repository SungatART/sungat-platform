import { ReactNode } from 'react';
import { Search, Inbox, Users, Calendar, MessageSquare, FileText, AlertCircle } from 'lucide-react';

interface EmptyStateProps {
    type?: 'search' | 'inbox' | 'users' | 'calendar' | 'messages' | 'documents' | 'generic';
    title: string;
    description: string;
    action?: {
        label: string;
        onClick: () => void;
    };
    icon?: ReactNode;
    className?: string;
}

const iconMap = {
    search: Search,
    inbox: Inbox,
    users: Users,
    calendar: Calendar,
    messages: MessageSquare,
    documents: FileText,
    generic: AlertCircle,
};

export function EmptyState({
    type = 'generic',
    title,
    description,
    action,
    icon,
    className = '',
}: EmptyStateProps) {
    const IconSource = icon || iconMap[type];

    const renderIcon = () => {
        if (!IconSource) return null;

        // If it's a function (component)
        if (typeof IconSource === 'function') {
            const IconComp = IconSource as React.ElementType;
            return <IconComp className="w-8 h-8 text-gray-400" />;
        }

        // If it's an object
        if (typeof IconSource === 'object') {
            // Check if it's a React element
            if ('$$typeof' in IconSource) {
                return IconSource as ReactNode;
            }
            // Otherwise assume it's a component object (Memo/ForwardRef)
            const IconComp = IconSource as unknown as React.ElementType;
            return <IconComp className="w-8 h-8 text-gray-400" />;
        }

        return null;
    };

    return (
        <div className={`flex flex-col items-center justify-center py-12 px-4 text-center ${className}`}>
            <div className="w-16 h-16 mb-4 rounded-full bg-gray-100 flex items-center justify-center">
                {renderIcon()}
            </div>

            <h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3>
            <p className="text-gray-600 max-w-md mb-6">{description}</p>

            {action && (
                <button
                    onClick={action.onClick}
                    className="px-6 py-3 bg-black text-white rounded-lg font-semibold hover:bg-gray-800 transition-all duration-200"
                >
                    {action.label}
                </button>
            )}
        </div>
    );
}

/**
 * Pre-configured empty states for common scenarios
 */

export function NoResultsFound({ searchQuery, onClear }: { searchQuery?: string; onClear?: () => void }) {
    return (
        <EmptyState
            type="search"
            title="No Results Found"
            description={
                searchQuery
                    ? `We couldn't find anything matching "${searchQuery}". Try adjusting your search or filters.`
                    : "No results match your current filters. Try adjusting your criteria."
            }
            action={onClear ? { label: 'Clear Filters', onClick: onClear } : undefined}
        />
    );
}

export function NoOpportunities({ onCreate }: { onCreate?: () => void }) {
    return (
        <EmptyState
            type="inbox"
            title="No Opportunities Yet"
            description="There are no opportunities available at the moment. Check back soon or create your own!"
            action={onCreate ? { label: 'Create Opportunity', onClick: onCreate } : undefined}
        />
    );
}

export function NoTalent({ onInvite }: { onInvite?: () => void }) {
    return (
        <EmptyState
            type="users"
            title="No Talent Found"
            description="Start building your talent pool by inviting talented individuals to join the platform."
            action={onInvite ? { label: 'Invite Talent', onClick: onInvite } : undefined}
        />
    );
}

export function NoMessages() {
    return (
        <EmptyState
            type="messages"
            title="No Messages"
            description="Your inbox is empty. Start a conversation to connect with talent or clients."
        />
    );
}

export function NoApplications() {
    return (
        <EmptyState
            type="documents"
            title="No Applications Yet"
            description="You haven't applied to any opportunities yet. Browse available opportunities and apply to get started!"
        />
    );
}

export function NoPortfolioItems({ onAdd }: { onAdd?: () => void }) {
    return (
        <EmptyState
            type="documents"
            title="No Portfolio Items"
            description="Showcase your work by adding photos, videos, or documents to your portfolio."
            action={onAdd ? { label: 'Add Portfolio Item', onClick: onAdd } : undefined}
        />
    );
}

export function NoBookings() {
    return (
        <EmptyState
            type="calendar"
            title="No Bookings"
            description="You don't have any bookings yet. When you get booked, they'll appear here."
        />
    );
}

export function ErrorState({ onRetry }: { onRetry?: () => void }) {
    return (
        <EmptyState
            type="generic"
            title="Something Went Wrong"
            description="We encountered an error loading this content. Please try again."
            action={onRetry ? { label: 'Try Again', onClick: onRetry } : undefined}
        />
    );
}
