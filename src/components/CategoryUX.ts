/**
 * Category UX System - Main Export
 * Centralized exports for all category-related components
 */

// Main Components
export { CategoryUXManager } from "./CategoryUXManager";
export { useCategoryStyle } from "../hooks/useCategoryStyle";
export type { CategoryType } from "../types/category";

export {
  CategoryBadge,
  CategoryIcon,
  getCategoryGradient,
  getCategoryTextClass,
} from "./CategoryBadge";

export { ProfileCompletionTracker } from "./ProfileCompletionTracker";

// Profile Editors (re-export for convenience)
export { TalentProfileEditor } from "./TalentProfileEditor";
export { LocationProfileEditor } from "./LocationProfileEditor";
export { ProductionProfileEditor } from "./ProductionProfileEditor";
