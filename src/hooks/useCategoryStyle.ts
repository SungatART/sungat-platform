import { CATEGORY_CONFIGS, CategoryType } from "../types/category";

/**
 * Hook to get category-specific styling
 * Separated from components to comply with React Fast Refresh rules
 */
export function useCategoryStyle(category: CategoryType) {
  const config = CATEGORY_CONFIGS[category];

  return {
    gradient: "from-black to-gray-900",
    icon: config.icon,
    label: config.label,
    getGradientClass: () => `bg-gradient-to-br from-black to-gray-900`,
    getTextClass: () => "text-black",
    getBorderClass: () => "border-2 border-black",
    getShadowClass: () => "shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]",
    getAccentColor: () => "#D4AF37",
  };
}
