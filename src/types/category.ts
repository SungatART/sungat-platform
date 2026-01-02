import { LucideIcon, User, MapPin, Film } from "lucide-react";

export type CategoryType = "talent" | "location" | "production";

export interface CategoryConfig {
  type: CategoryType;
  label: string;
  icon: LucideIcon;
  gradient: string;
  description: string;
}

export const CATEGORY_CONFIGS: Record<CategoryType, CategoryConfig> = {
  talent: {
    type: "talent",
    label: "Talent Profile",
    icon: User,
    gradient: "from-gray-900 to-gray-600",
    description: "Showcase your skills, portfolio, and experience",
  },
  location: {
    type: "location",
    label: "Location Profile",
    icon: MapPin,
    gradient: "from-gray-900 to-gray-600",
    description: "List your filming locations and facilities",
  },
  production: {
    type: "production",
    label: "Production House Profile",
    icon: Film,
    gradient: "from-gray-900 to-gray-600",
    description: "Highlight your services and past projects",
  },
};

export const CATEGORY_BADGE_CONFIG = {
  talent: {
    label: "Talent",
    icon: User,
    colors: {
      solid: "bg-brand-gold text-white border border-brand-gold shadow-sm",
      outline: "border border-brand-gold text-brand-gold bg-transparent",
      glass:
        "bg-brand-gold/10 border border-brand-gold/20 text-brand-gold backdrop-blur-sm",
    },
  },
  location: {
    label: "Location",
    icon: MapPin,
    colors: {
      solid: "bg-blue-600 text-white border border-blue-600 shadow-sm",
      outline: "border border-blue-600 text-blue-600 bg-transparent",
      glass:
        "bg-blue-600/10 border border-blue-600/20 text-blue-600 backdrop-blur-sm",
    },
  },
  production: {
    label: "Production",
    icon: Film,
    colors: {
      solid: "bg-purple-600 text-white border border-purple-600 shadow-sm",
      outline: "border border-purple-600 text-purple-600 bg-transparent",
      glass:
        "bg-purple-600/10 border border-purple-600/20 text-purple-600 backdrop-blur-sm",
    },
  },
};

export const SIZE_CONFIG = {
  sm: {
    container: "px-2 py-1 rounded-lg text-xs gap-1",
    icon: "w-3 h-3",
    text: "font-medium",
  },
  md: {
    container: "px-3 py-1.5 rounded-xl text-sm gap-1.5",
    icon: "w-4 h-4",
    text: "font-medium",
  },
  lg: {
    container: "px-4 py-2 rounded-xl text-base gap-2",
    icon: "w-5 h-5",
    text: "font-medium",
  },
};

export const ICON_SIZE_CONFIG = {
  sm: { container: "w-8 h-8", icon: "w-4 h-4" },
  md: { container: "w-10 h-10", icon: "w-5 h-5" },
  lg: { container: "w-12 h-12", icon: "w-6 h-6" },
  xl: { container: "w-16 h-16", icon: "w-8 h-8" },
};
