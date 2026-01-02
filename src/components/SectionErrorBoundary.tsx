import { ReactNode } from 'react';
import { AlertTriangle } from 'lucide-react';
import { ErrorBoundary } from './ErrorBoundary';

interface SectionErrorBoundaryProps {
    children: ReactNode;
}

/**
 * Lightweight error boundary for specific dashboard sections
 */
export function SectionErrorBoundary({ children }: SectionErrorBoundaryProps) {
    return (
        <ErrorBoundary
            fallback={
                <div className="bg-red-500/10 border-2 border-red-500/20 rounded-3xl p-8 text-center backdrop-blur-xl">
                    <AlertTriangle className="w-10 h-10 text-red-500 mx-auto mb-4 animate-pulse" />
                    <h3 className="text-red-500 font-display font-black uppercase italic tracking-tighter text-lg leading-none mb-2">
                        Frequency Interrupted
                    </h3>
                    <p className="text-red-400/60 text-xs font-medium italic">
                        The neural link for this section has been severed. Recalibrate (reload) to restore connection.
                    </p>
                </div>
            }
        >
            {children}
        </ErrorBoundary>
    );
}
