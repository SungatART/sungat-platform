import React, { Component, ErrorInfo, ReactNode } from 'react';
import { AlertTriangle, RefreshCw, Home, ArrowLeft } from 'lucide-react';
import { Button } from '../components/ui/UIComponents';
import { logger } from '../lib/logger';

interface Props {
    children: ReactNode;
    fallback?: ReactNode;
    onError?: (error: Error, errorInfo: ErrorInfo) => void;
}

interface State {
    hasError: boolean;
    error: Error | null;
    errorInfo: ErrorInfo | null;
}

export class EnhancedErrorBoundary extends Component<Props, State> {
    constructor(props: Props) {
        super(props);
        this.state = {
            hasError: false,
            error: null,
            errorInfo: null
        };
    }

    static getDerivedStateFromError(error: Error): State {
        return {
            hasError: true,
            error,
            errorInfo: null
        };
    }

    componentDidCatch(error: Error, errorInfo: ErrorInfo) {
        // Log error to our logging service
        logger.error('Error Boundary caught an error', {
            error: error.toString(),
            componentStack: errorInfo.componentStack,
            errorInfo
        }, 'ErrorBoundary');

        // Call custom error handler if provided
        this.props.onError?.(error, errorInfo);

        this.setState({
            error,
            errorInfo
        });
    }

    handleReset = () => {
        this.setState({
            hasError: false,
            error: null,
            errorInfo: null
        });
    };

    handleReload = () => {
        window.location.reload();
    };

    handleGoHome = () => {
        window.location.href = '/';
    };

    handleGoBack = () => {
        window.history.back();
    };

    render() {
        if (this.state.hasError) {
            // Use custom fallback if provided
            if (this.props.fallback) {
                return this.props.fallback;
            }

            // Default error UI
            return (
                <div className="min-h-screen flex items-center justify-center bg-black p-4">
                    <div className="card-glass p-8 sm:p-12 rounded-3xl max-w-2xl w-full text-center border-red-500/20">
                        {/* Error Icon */}
                        <div className="w-24 h-24 rounded-full bg-red-500/20 flex items-center justify-center mx-auto mb-6 animate-pulse">
                            <AlertTriangle className="w-12 h-12 text-red-500" />
                        </div>

                        {/* Error Title */}
                        <h1 className="text-3xl sm:text-4xl font-display font-black text-white mb-4 uppercase italic tracking-tight">
                            Something Went Wrong
                        </h1>

                        {/* Error Description */}
                        <p className="text-gray-400 mb-6 font-medium leading-relaxed">
                            We encountered an unexpected error. Our team has been automatically notified and is working on a fix.
                        </p>

                        {/* Error Details (Development Only) */}
                        {process.env.NODE_ENV === 'development' && this.state.error && (
                            <details className="mb-8 text-left">
                                <summary className="cursor-pointer text-sm font-black uppercase tracking-widest text-tv-green hover:text-white transition-colors mb-2">
                                    Error Details (Dev Only)
                                </summary>
                                <div className="bg-black/50 p-4 rounded-xl border border-white/10 overflow-auto max-h-64">
                                    <p className="text-red-400 font-mono text-xs mb-2">
                                        {this.state.error.toString()}
                                    </p>
                                    {this.state.errorInfo && (
                                        <pre className="text-gray-500 font-mono text-xs whitespace-pre-wrap">
                                            {this.state.errorInfo.componentStack}
                                        </pre>
                                    )}
                                </div>
                            </details>
                        )}

                        {/* Action Buttons */}
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Button onClick={this.handleReload} icon={RefreshCw}>
                                Reload Page
                            </Button>
                            <Button onClick={this.handleGoHome} variant="secondary" icon={Home}>
                                Go Home
                            </Button>
                            <Button onClick={this.handleGoBack} variant="ghost" icon={ArrowLeft}>
                                Go Back
                            </Button>
                        </div>

                        {/* Support Info */}
                        <div className="mt-8 pt-8 border-t border-white/10">
                            <p className="text-xs text-gray-500 font-medium">
                                Need help? Contact support at{' '}
                                <a href="mailto:support@sungat.com" className="text-tv-green hover:text-white transition-colors">
                                    support@sungat.com
                                </a>
                            </p>
                        </div>
                    </div>
                </div>
            );
        }

        return this.props.children;
    }
}

/**
 * HOC to wrap components with error boundary
 */
export function withErrorBoundary<P extends object>(
    Component: React.ComponentType<P>,
    fallback?: ReactNode
) {
    return function WithErrorBoundaryComponent(props: P) {
        return (
            <EnhancedErrorBoundary fallback={fallback}>
                <Component {...props} />
            </EnhancedErrorBoundary>
        );
    };
}

/**
 * Section Error Boundary - For smaller sections of the app
 */
export const SectionErrorBoundary: React.FC<{ children: ReactNode; sectionName?: string }> = ({
    children,
    sectionName = 'this section'
}) => {
    return (
        <EnhancedErrorBoundary
            fallback={
                <div className="card-glass p-8 rounded-3xl border-red-500/20 text-center">
                    <div className="w-16 h-16 rounded-full bg-red-500/20 flex items-center justify-center mx-auto mb-4">
                        <AlertTriangle className="w-8 h-8 text-red-500" />
                    </div>
                    <h3 className="text-xl font-black text-white mb-2 uppercase italic">
                        Error Loading {sectionName}
                    </h3>
                    <p className="text-gray-400 text-sm mb-4">
                        We couldn't load this section. Try refreshing the page.
                    </p>
                    <Button onClick={() => window.location.reload()} size="sm" icon={RefreshCw}>
                        Refresh
                    </Button>
                </div>
            }
        >
            {children}
        </EnhancedErrorBoundary>
    );
};
