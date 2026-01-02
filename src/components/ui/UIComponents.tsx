import React, { ButtonHTMLAttributes, InputHTMLAttributes, ReactNode } from 'react';
import { LucideIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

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
        primary: 'bg-brand-gold text-black shadow-lg shadow-brand-gold/20',
        secondary: 'bg-white/5 text-white border border-white/10 backdrop-blur-md hover:bg-white/10',
        ghost: 'bg-transparent text-white hover:bg-white/5',
        danger: 'bg-red-500 text-white shadow-lg shadow-red-500/20'
    };

    const sizes = {
        sm: 'px-5 py-2 text-[10px] font-black uppercase tracking-widest',
        md: 'px-8 py-3.5 text-xs font-black uppercase tracking-widest',
        lg: 'px-10 py-4.5 text-sm font-black uppercase tracking-widest'
    };

    // eslint-disable-next-line @typescript-eslint/no-explicit-any, @typescript-eslint/no-unused-vars
    const { onDrag: _onDrag, ...motionProps } = props as any;

    return (
        <motion.button
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98, y: 0 }}
            className={`
        ${variants[variant]}
        ${sizes[size]}
        rounded-2xl
        transition-all duration-300
        disabled:opacity-50 disabled:cursor-not-allowed
        disabled:hover:scale-100
        relative overflow-hidden
        group
        inline-flex items-center justify-center gap-3
        ${className}
      `}
            disabled={disabled || loading}
            {...motionProps}
        >
            {/* Magnetic Gloss Shine */}
            <motion.span
                initial={{ x: '-100%' }}
                whileHover={{ x: '100%' }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none"
            />

            <span className="relative flex items-center gap-2 z-10">
                {loading ? (
                    <motion.svg
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        className="h-4 w-4" viewBox="0 0 24 24"
                    >
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </motion.svg>
                ) : (
                    <>
                        {Icon && <Icon className="w-4 h-4" />}
                        {children}
                    </>
                )}
            </span>
        </motion.button>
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
    <div className="space-y-2.5">
        {label && (
            <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 ml-1 italic">
                {label}
            </label>
        )}
        <div className="relative group">
            {Icon && (
                <Icon className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600 group-focus-within:text-brand-gold transition-colors duration-300" />
            )}
            <input
                className={`
          w-full
          ${Icon ? 'pl-16' : 'pl-6'} pr-6 py-4.5
          bg-zinc-900/50 border border-white/5
          rounded-2xl
          text-white placeholder-gray-700
          font-bold text-sm
          transition-all duration-300
          focus:bg-black focus:border-brand-gold/40 focus:ring-8 focus:ring-brand-gold/5
          focus:outline-none 
          disabled:opacity-50 disabled:cursor-not-allowed
          shadow-inner
          ${error ? 'border-red-500/50 focus:border-red-500 focus:ring-red-500/5' : ''}
          ${className}
        `}
                {...props}
            />
        </div>
        <AnimatePresence>
            {error && (
                <motion.p
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="text-[10px] text-red-500 font-bold flex items-center gap-2 mt-1 ml-1 italic"
                >
                    <span>⚠</span> {error}
                </motion.p>
            )}
        </AnimatePresence>
        {helperText && !error && (
            <p className="text-[10px] text-gray-600 font-bold uppercase tracking-widest italic mt-1 ml-1">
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
    <motion.div
        whileHover={interactive ? { y: -8, scale: 1.01 } : {}}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className={`
      bg-zinc-900/40 backdrop-blur-xl p-10 rounded-[2.5rem] border border-white/10
      transition-all duration-500
      ${interactive ? `
        cursor-pointer
        hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.6)]
        hover:border-white/20
      ` : ''}
      ${className}
    `}
        onClick={onClick}
    >
        {children}
    </motion.div>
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
        success: 'from-brand-gold to-yellow-600',
        error: 'from-red-600 to-red-400',
        warning: 'from-orange-500 to-orange-400',
        info: 'from-blue-600 to-blue-400'
    };

    return (
        <motion.div
            initial={{ opacity: 0, x: 100, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
            className="fixed top-12 right-12 z-50"
        >
            <div className="bg-zinc-950/90 backdrop-blur-3xl p-7 rounded-[2.5rem] border border-white/15 flex items-center gap-6 shadow-2xl relative overflow-hidden">
                <div className={`
                  w-14 h-14 rounded-[1.25rem]
                  bg-gradient-to-br ${colors[type]}
                  flex items-center justify-center
                  text-black font-black text-2xl shadow-xl
                `}>
                    {icons[type]}
                </div>
                <div>
                    <p className="text-white font-bold text-base tracking-tight leading-none">{message}</p>
                    <p className="text-[10px] text-gray-500 font-black uppercase tracking-[0.2em] mt-2 italic">Platform Signal</p>
                </div>
                <button
                    onClick={onClose}
                    className="ml-8 w-12 h-12 flex items-center justify-center text-gray-600 hover:text-white hover:bg-white/5 rounded-full transition-all"
                    aria-label="Close notification"
                >
                    ✕
                </button>
                {/* Progress bar for auto-close visual */}
                <motion.div
                    initial={{ width: '100%' }}
                    animate={{ width: '0%' }}
                    transition={{ duration: 5, ease: "linear" }}
                    className="absolute bottom-0 left-0 h-1 bg-brand-gold/30"
                />
            </div>
        </motion.div>
    );
};

// ============================================================================
// PROGRESS INDICATORS
// ============================================================================

export const ProgressBar: React.FC<{ progress: number }> = ({ progress }) => (
    <div className="w-full h-2.5 bg-white/5 rounded-full overflow-hidden shadow-inner border border-white/5">
        <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
            transition={{ duration: 1, ease: "circOut" }}
            className="h-full bg-gradient-to-r from-brand-gold via-yellow-400 to-brand-gold shadow-[0_0_20px_rgba(212,175,55,0.4)]"
            style={{ backgroundSize: '200% 100%' }}
        />
    </div>
);

export const CircularProgress: React.FC<{ size?: number }> = ({ size = 56 }) => (
    <div className="relative" style={{ width: size, height: size }}>
        <motion.svg
            animate={{ rotate: 360 }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
            viewBox="0 0 24 24"
        >
            <circle
                className="opacity-10 stroke-white/5"
                cx="12" cy="12" r="10"
                fill="none"
                strokeWidth="2"
            />
            <motion.circle
                initial={{ strokeDashoffset: 60 }}
                animate={{ strokeDashoffset: [60, 20, 60] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="stroke-brand-gold"
                cx="12" cy="12" r="10"
                fill="none"
                strokeWidth="3"
                strokeDasharray="60"
                strokeLinecap="round"
                style={{ filter: 'drop-shadow(0 0 6px rgba(212,175,55,0.6))' }}
            />
        </motion.svg>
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
    <div className="flex flex-col items-center justify-center py-32 px-10 text-center relative overflow-hidden">
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative"
        >
            {illustration ? (
                <img src={illustration} alt="" className="w-96 h-96 mb-12 opacity-20 grayscale scale-110" />
            ) : Icon ? (
                <div className="w-40 h-40 rounded-[3rem] bg-zinc-900 border border-white/10 flex items-center justify-center mb-12 shadow-2xl relative group">
                    <div className="absolute inset-0 bg-brand-gold/5 blur-[50px] opacity-100 group-hover:bg-brand-gold/10 transition-colors" />
                    <Icon className="w-20 h-20 text-gray-700 group-hover:text-brand-gold transition-all duration-500 relative z-10" />
                </div>
            ) : null}

            <h3 className="text-4xl font-bold text-white mb-6 tracking-tight italic">
                {title}
            </h3>
            <p className="text-gray-500 max-w-sm mb-14 font-medium leading-relaxed">
                {description}
            </p>

            {action && actionLabel && (
                <Button onClick={action} variant="primary" size="lg">
                    {actionLabel}
                </Button>
            )}
        </motion.div>
    </div>
);

// ============================================================================
// SKELETON LOADERS
// ============================================================================

export const DashboardSkeleton: React.FC = () => (
    <div className="space-y-12">
        {/* Welcome Banner Skeleton */}
        <div className="h-96 bg-zinc-900/50 rounded-[4rem] border border-white/5 animate-pulse" />

        {/* Quick Stats Skeleton */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
            {[...Array(4)].map((_, i) => (
                <div key={i} className="h-48 bg-zinc-900/50 rounded-[2.5rem] border border-white/5 animate-pulse" />
            ))}
        </div>

        {/* Content Grid Skeleton */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div className="h-[600px] bg-zinc-900/50 rounded-[4rem] border border-white/5 animate-pulse" />
            <div className="h-[600px] bg-zinc-900/50 rounded-[4rem] border border-white/5 animate-pulse" />
        </div>
    </div>
);

export const PortfolioSkeleton: React.FC = () => (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
        {[...Array(9)].map((_, i) => (
            <div key={i} className="aspect-square bg-zinc-900/50 rounded-[3rem] border border-white/5 animate-pulse" />
        ))}
    </div>
);

export const CardSkeleton: React.FC = () => (
    <div className="bg-zinc-900/40 p-12 rounded-[3rem] border border-white/5 animate-pulse">
        <div className="h-5 bg-zinc-800 rounded-full w-3/4 mb-8" />
        <div className="h-3.5 bg-zinc-800 rounded-full w-1/2 mb-4" />
        <div className="h-3.5 bg-zinc-800 rounded-full w-2/3" />
    </div>
);
