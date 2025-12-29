import React, { ButtonHTMLAttributes, InputHTMLAttributes, ReactNode } from 'react';
import { LucideIcon } from 'lucide-react';

// ============================================================================
// BUTTON COMPONENTS
// ============================================================================

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
    size?: 'sm' | 'md' | 'lg';
    loading?: boolean;
    icon?: LucideIcon;
    children: ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
    variant = 'primary',
    size = 'md',
    loading = false,
    disabled = false,
    icon: Icon,
    children,
    className = '',
    ...props
}) => {
    const variants = {
        primary: 'bg-tv-green text-black hover:shadow-glow-tv-green',
        secondary: 'bg-white/10 text-white hover:bg-white/20 border border-white/20',
        ghost: 'bg-transparent text-white hover:bg-white/5',
        danger: 'bg-red-500 text-white hover:shadow-[0_0_20px_rgba(239,68,68,0.5)]'
    };

    const sizes = {
        sm: 'px-4 py-2 text-xs',
        md: 'px-6 py-3 text-sm',
        lg: 'px-8 py-4 text-base'
    };

    return (
        <button
            className={`
        ${variants[variant]}
        ${sizes[size]}
        font-black uppercase tracking-widest
        rounded-xl
        transition-all duration-200
        hover:scale-[1.02] active:scale-[0.98]
        disabled:opacity-50 disabled:cursor-not-allowed
        disabled:hover:scale-100
        relative overflow-hidden
        group
        inline-flex items-center justify-center gap-2
        ${className}
      `}
            disabled={disabled || loading}
            {...props}
        >
            {/* Ripple effect */}
            <span className="absolute inset-0 bg-white/20 scale-0 group-active:scale-100 transition-transform rounded-xl" />

            <span className="relative flex items-center gap-2">
                {loading ? (
                    <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                ) : (
                    <>
                        {Icon && <Icon className="w-4 h-4" />}
                        {children}
                    </>
                )}
            </span>
        </button>
    );
};

// ============================================================================
// INPUT COMPONENTS
// ============================================================================

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
    icon?: LucideIcon;
    helperText?: string;
}

export const Input: React.FC<InputProps> = ({
    label,
    error,
    icon: Icon,
    helperText,
    className = '',
    ...props
}) => (
    <div className="space-y-2">
        {label && (
            <label className="text-xs font-black uppercase tracking-widest text-gray-400">
                {label}
            </label>
        )}
        <div className="relative">
            {Icon && (
                <Icon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            )}
            <input
                className={`
          w-full
          ${Icon ? 'pl-12' : 'pl-4'} pr-4 py-3
          bg-white/5 border-2 border-white/10
          rounded-xl
          text-white placeholder-gray-500
          font-medium
          transition-all duration-200
          focus:border-tv-green focus:bg-white/10
          focus:outline-none focus:ring-2 focus:ring-tv-green/20
          disabled:opacity-50 disabled:cursor-not-allowed
          ${error ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' : ''}
          ${className}
        `}
                {...props}
            />
        </div>
        {error && (
            <p className="text-xs text-red-400 font-medium flex items-center gap-2">
                <span>⚠</span> {error}
            </p>
        )}
        {helperText && !error && (
            <p className="text-xs text-gray-500 font-medium">
                {helperText}
            </p>
        )}
    </div>
);

// ============================================================================
// CARD COMPONENTS
// ============================================================================

export interface CardProps {
    children: ReactNode;
    interactive?: boolean;
    onClick?: () => void;
    className?: string;
}

export const Card: React.FC<CardProps> = ({
    children,
    interactive = false,
    onClick,
    className = ''
}) => (
    <div
        className={`
      card-glass p-6 rounded-3xl border-white/5
      transition-all duration-300
      ${interactive ? `
        cursor-pointer
        hover:border-tv-green/30
        hover:shadow-2xl
        hover:-translate-y-1
        active:translate-y-0
      ` : ''}
      ${className}
    `}
        onClick={onClick}
    >
        {children}
    </div>
);

// ============================================================================
// TOAST NOTIFICATION
// ============================================================================

export interface ToastProps {
    message: string;
    type?: 'success' | 'error' | 'warning' | 'info';
    onClose: () => void;
}

export const Toast: React.FC<ToastProps> = ({
    message,
    type = 'info',
    onClose
}) => {
    const icons = {
        success: '✓',
        error: '✕',
        warning: '⚠',
        info: 'ℹ'
    };

    const colors = {
        success: 'from-tv-green to-green-400',
        error: 'from-red-500 to-red-400',
        warning: 'from-yellow-500 to-yellow-400',
        info: 'from-blue-500 to-blue-400'
    };

    return (
        <div className="fixed top-4 right-4 z-50 animate-slide-in-right">
            <div className="card-glass p-4 rounded-2xl border-white/10 flex items-center gap-3 shadow-2xl">
                <div className={`
          w-10 h-10 rounded-xl
          bg-gradient-to-br ${colors[type]}
          flex items-center justify-center
          text-white font-black text-lg
        `}>
                    {icons[type]}
                </div>
                <p className="text-white font-medium">{message}</p>
                <button
                    onClick={onClose}
                    className="ml-4 text-gray-400 hover:text-white transition-colors"
                    aria-label="Close notification"
                >
                    ✕
                </button>
            </div>
        </div>
    );
};

// ============================================================================
// PROGRESS INDICATORS
// ============================================================================

export const ProgressBar: React.FC<{ progress: number }> = ({ progress }) => (
    <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
        <div
            className="h-full bg-gradient-to-r from-tv-green to-white transition-all duration-500"
            style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
        />
    </div>
);

export const CircularProgress: React.FC<{ size?: number }> = ({ size = 40 }) => (
    <div className="relative" style={{ width: size, height: size }}>
        <svg className="animate-spin" viewBox="0 0 24 24">
            <circle
                className="opacity-25 stroke-white/20"
                cx="12" cy="12" r="10"
                fill="none"
                strokeWidth="3"
            />
            <circle
                className="stroke-tv-green"
                cx="12" cy="12" r="10"
                fill="none"
                strokeWidth="3"
                strokeDasharray="60"
                strokeDashoffset="15"
                strokeLinecap="round"
            />
        </svg>
    </div>
);

// ============================================================================
// EMPTY STATE
// ============================================================================

export interface EmptyStateProps {
    icon?: LucideIcon;
    title: string;
    description: string;
    action?: () => void;
    actionLabel?: string;
    illustration?: string;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
    icon: Icon,
    title,
    description,
    action,
    actionLabel,
    illustration
}) => (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
        {illustration ? (
            <img src={illustration} alt="" className="w-64 h-64 mb-6 opacity-50" />
        ) : Icon ? (
            <div className="w-24 h-24 rounded-full bg-white/5 flex items-center justify-center mb-6">
                <Icon className="w-12 h-12 text-gray-500" />
            </div>
        ) : null}

        <h3 className="text-2xl font-black text-white mb-2 uppercase italic tracking-tight">
            {title}
        </h3>
        <p className="text-gray-400 max-w-md mb-8 font-medium leading-relaxed">
            {description}
        </p>

        {action && actionLabel && (
            <Button onClick={action} variant="primary">
                {actionLabel}
            </Button>
        )}
    </div>
);

// ============================================================================
// SKELETON LOADERS
// ============================================================================

export const DashboardSkeleton: React.FC = () => (
    <div className="space-y-6 animate-pulse">
        {/* Welcome Banner Skeleton */}
        <div className="h-64 bg-white/5 rounded-3xl" />

        {/* Quick Stats Skeleton */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
                <div key={i} className="h-32 bg-white/5 rounded-2xl" />
            ))}
        </div>

        {/* Content Grid Skeleton */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="h-96 bg-white/5 rounded-3xl" />
            <div className="h-96 bg-white/5 rounded-3xl" />
        </div>
    </div>
);

export const PortfolioSkeleton: React.FC = () => (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 animate-pulse">
        {[...Array(9)].map((_, i) => (
            <div key={i} className="aspect-square bg-white/5 rounded-xl" />
        ))}
    </div>
);

export const CardSkeleton: React.FC = () => (
    <div className="card-glass p-6 rounded-3xl border-white/5 animate-pulse">
        <div className="h-4 bg-white/10 rounded w-3/4 mb-4" />
        <div className="h-4 bg-white/10 rounded w-1/2 mb-2" />
        <div className="h-4 bg-white/10 rounded w-2/3" />
    </div>
);
