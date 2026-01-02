/**
 * Category Utility Functions
 * Helper functions for category-specific styling aligned with Sungat's brutalist design
 *
 * Note: All functions return consistent values across categories to maintain
 * the brutalist aesthetic (black, white, gold color scheme with hard shadows)
 */

/**
 * Get gradient classes for category backgrounds
 * Returns consistent black gradient for brutalist design
 */
export const getCategoryGradient = (): string => {
  // All categories use black with gold accent in brutalist design
  return "from-black to-gray-900";
};

/**
 * Get primary color for category
 * Returns black as the primary brand color
 */
export const getCategoryColor = (): string => {
  // Primary brand color is black, accent is gold
  return "#000000"; // Black
};

/**
 * Get accent color for category
 * Returns gold accent for all categories
 */
export const getCategoryAccentColor = (): string => {
  // Gold accent for all categories
  return "#D4AF37"; // Gold
};

/**
 * Get text color class for category
 * Returns black text class for brutalist design
 */
export const getCategoryTextClass = (): string => {
  // Black text for brutalist design
  return "text-black";
};

/**
 * Get border class for category
 * Returns 2px black border for brutalist aesthetic
 */
export const getCategoryBorderClass = (): string => {
  // 2px black borders for brutalist aesthetic
  return "border-2 border-black";
};

/**
 * Get shadow class for category
 * Returns hard shadow with no blur - brutalist style
 */
export const getCategoryShadowClass = (): string => {
  // Hard shadows with no blur - brutalist style
  return "shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]";
};
