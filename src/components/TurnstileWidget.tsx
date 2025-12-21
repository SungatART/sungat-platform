import { useRef, useEffect } from 'react';

interface TurnstileWidgetProps {
    siteKey: string;
    onVerify: (token: string) => void;
    onError?: () => void;
    onExpire?: () => void;
    theme?: 'light' | 'dark' | 'auto';
    size?: 'normal' | 'compact';
    action?: string;
    cData?: string;
    className?: string;
}

/**
 * Cloudflare Turnstile Widget Component
 * 
 * A privacy-friendly CAPTCHA alternative that protects your forms
 * from bots and automated attacks.
 * 
 * @example
 * ```tsx
 * <TurnstileWidget
 *   siteKey={import.meta.env.VITE_CLOUDFLARE_TURNSTILE_SITE_KEY}
 *   onVerify={(token) => console.log('Verified:', token)}
 *   theme="light"
 * />
 * ```
 */
export function TurnstileWidget({
    siteKey,
    onVerify,
    onError,
    onExpire,
    theme = 'light',
    size = 'normal',
    action,
    cData,
    className = '',
}: TurnstileWidgetProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const widgetIdRef = useRef<string | null>(null);

    useEffect(() => {
        // Load Turnstile script
        const script = document.createElement('script');
        script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js';
        script.async = true;
        script.defer = true;
        document.head.appendChild(script);

        script.onload = () => {
            if (containerRef.current && window.turnstile) {
                // Render the widget
                widgetIdRef.current = window.turnstile.render(containerRef.current, {
                    sitekey: siteKey,
                    theme,
                    size,
                    action,
                    cData,
                    callback: (token: string) => {
                        onVerify(token);
                    },
                    'error-callback': () => {
                        onError?.();
                    },
                    'expired-callback': () => {
                        onExpire?.();
                    },
                });
            }
        };

        return () => {
            // Cleanup: remove widget and script
            if (widgetIdRef.current && window.turnstile) {
                window.turnstile.remove(widgetIdRef.current);
            }
            if (script.parentNode) {
                script.parentNode.removeChild(script);
            }
        };
    }, [siteKey, theme, size, action, cData, onVerify, onError, onExpire]);

    return (
        <div
            ref={containerRef}
            className={`turnstile-widget ${className}`}
            data-testid="turnstile-widget"
        />
    );
}

// Type declaration for Turnstile global
declare global {
    interface Window {
        turnstile?: {
            render: (
                container: HTMLElement,
                options: {
                    sitekey: string;
                    theme?: 'light' | 'dark' | 'auto';
                    size?: 'normal' | 'compact';
                    action?: string;
                    cData?: string;
                    callback?: (token: string) => void;
                    'error-callback'?: () => void;
                    'expired-callback'?: () => void;
                }
            ) => string;
            remove: (widgetId: string) => void;
            reset: (widgetId: string) => void;
            getResponse: (widgetId: string) => string;
        };
    }
}
