/**
 * Category Badge Component
 * Visual indicator for user categories with consistent color coding
 */

import { CategoryType, CATEGORY_BADGE_CONFIG, CATEGORY_CONFIGS, SIZE_CONFIG, ICON_SIZE_CONFIG } from '../types/category';

interface CategoryBadgeProps {
    category: CategoryType;
    size?: 'sm' | 'md' | 'lg';
    showIcon?: boolean;
    showLabel?: boolean;
    variant?: 'solid' | 'outline' | 'glass';
    className?: string;
}

export function CategoryBadge({
    category,
    size = 'md',
    showIcon = true,
    showLabel = true,
    variant = 'glass',
    className = ''
}: CategoryBadgeProps) {
    const config = CATEGORY_BADGE_CONFIG[category];
    const sizeConfig = SIZE_CONFIG[size];
    const Icon = config.icon;

    return (
        <div
            className={`
                inline-flex items-center font-black uppercase
                ${sizeConfig.container}
                ${config.colors[variant]}
                ${className}
            `}
        >
            {showIcon && <Icon className={sizeConfig.icon} />}
            {showLabel && (
                <span className={sizeConfig.text}>
                    {config.label}
                </span>
            )}
        </div>
    );
}

/**
 * Category Icon Component
 * Standalone icon with category-specific styling
 */
interface CategoryIconProps {
    category: CategoryType;
    size?: 'sm' | 'md' | 'lg' | 'xl';
    variant?: 'solid' | 'outline' | 'glass';
    className?: string;
}

export function CategoryIcon({
    category,
    size = 'md',
    variant = 'solid',
    className = ''
}: CategoryIconProps) {
    const config = CATEGORY_BADGE_CONFIG[category];
    const sizeConfig = ICON_SIZE_CONFIG[size];
    const Icon = config.icon;

    return (
        <div
            className={`
                flex items-center justify-center rounded-lg
                ${sizeConfig.container}
                ${config.colors[variant]}
                ${className}
            `}
        >
            <Icon className={sizeConfig.icon} />
        </div>
    );
}

/**
 * Utility function to get category-specific gradient classes
 */
export function getCategoryGradient(category: CategoryType): string {
    return CATEGORY_CONFIGS[category]?.gradient || "from-gray-900 to-black";
}

/**
 * Utility function to get category-specific text color classes
 */
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function getCategoryTextClass(_category: CategoryType): string {
    // For Sungat's premium theme, we primarily use brand-gold for all active category highlights
    return "text-brand-gold";
}
