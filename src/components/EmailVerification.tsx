import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../contexts/ToastContext';
import { Mail, CheckCircle, AlertCircle, RefreshCw } from 'lucide-react';

export function EmailVerification() {
    const { user } = useAuth();
    const toast = useToast();
    const [loading, setLoading] = useState(false);
    const [countdown, setCountdown] = useState(0);

    useEffect(() => {
        if (countdown > 0) {
            const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
            return () => clearTimeout(timer);
        }
    }, [countdown]);

    const sendVerificationEmail = async () => {
        if (!user?.email) {
            toast.error('No email address found');
            return;
        }

        setLoading(true);
        try {
            const { error } = await supabase.auth.resend({
                type: 'signup',
                email: user.email,
            });

            if (error) throw error;

            toast.success('Verification email sent! Please check your inbox.');
            setCountdown(60); // 60 second cooldown
        } catch (error) {
            console.error('Error sending verification email:', error);
            toast.error('Failed to send verification email. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    // Check if email is verified
    const isVerified = user?.email_confirmed_at != null;

    if (isVerified) {
        return (
            <div className="bg-green-50 border-2 border-green-200 rounded-lg p-4 flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <div>
                    <h3 className="font-semibold text-green-900">Email Verified</h3>
                    <p className="text-sm text-green-700 mt-1">
                        Your email address has been verified.
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-yellow-50 border-2 border-yellow-200 rounded-lg p-4">
            <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                <div className="flex-1">
                    <h3 className="font-semibold text-yellow-900">Email Not Verified</h3>
                    <p className="text-sm text-yellow-700 mt-1">
                        Please verify your email address to access all features.
                    </p>
                    <p className="text-sm text-yellow-600 mt-2">
                        We sent a verification link to <strong>{user?.email}</strong>
                    </p>
                </div>
            </div>

            <div className="mt-4 flex items-center gap-3">
                <button
                    onClick={sendVerificationEmail}
                    disabled={loading || countdown > 0}
                    className="flex items-center gap-2 px-4 py-2 bg-yellow-600 text-white rounded-lg font-medium hover:bg-yellow-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
                >
                    {loading ? (
                        <>
                            <RefreshCw className="w-4 h-4 animate-spin" />
                            Sending...
                        </>
                    ) : countdown > 0 ? (
                        <>
                            <Mail className="w-4 h-4" />
                            Resend in {countdown}s
                        </>
                    ) : (
                        <>
                            <Mail className="w-4 h-4" />
                            Resend Verification Email
                        </>
                    )}
                </button>

                {countdown > 0 && (
                    <span className="text-sm text-yellow-600">
                        You can resend the email in {countdown} seconds
                    </span>
                )}
            </div>

            <div className="mt-4 pt-4 border-t border-yellow-200">
                <p className="text-xs text-yellow-600">
                    <strong>Didn't receive the email?</strong> Check your spam folder or try resending.
                </p>
            </div>
        </div>
    );
}

/**
 * Email Verification Banner - Shows at top of pages when email is not verified
 */
export function EmailVerificationBanner() {
    const { user } = useAuth();
    const [dismissed, setDismissed] = useState(false);

    const isVerified = user?.email_confirmed_at != null;

    if (!user || isVerified || dismissed) {
        return null;
    }

    return (
        <div className="bg-yellow-500 text-white py-3 px-4 relative">
            <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                    <AlertCircle className="w-5 h-5 flex-shrink-0" />
                    <p className="text-sm font-medium">
                        Please verify your email address to unlock all features.{' '}
                        <a
                            href="/profile"
                            className="underline hover:no-underline font-semibold"
                        >
                            Verify now
                        </a>
                    </p>
                </div>
                <button
                    onClick={() => setDismissed(true)}
                    className="text-white hover:bg-yellow-600 rounded p-1 transition-colors"
                    aria-label="Dismiss"
                >
                    ✕
                </button>
            </div>
        </div>
    );
}

/**
 * Email Verification Badge - Shows verification status in profile
 */
export function EmailVerificationBadge() {
    const { user } = useAuth();
    const isVerified = user?.email_confirmed_at != null;

    if (!user) return null;

    return (
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-medium">
            {isVerified ? (
                <>
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    <span className="text-green-700">Verified</span>
                </>
            ) : (
                <>
                    <AlertCircle className="w-4 h-4 text-yellow-600" />
                    <span className="text-yellow-700">Unverified</span>
                </>
            )}
        </div>
    );
}

/**
 * Hook to check if email is verified and show toast if not
 */
export function useRequireEmailVerification() {
    const { user } = useAuth();
    const toast = useToast();

    const requireVerification = (action: string = 'perform this action') => {
        const isVerified = user?.email_confirmed_at != null;

        if (!isVerified) {
            toast.warning(`Please verify your email to ${action}`);
            return false;
        }

        return true;
    };

    return { requireVerification, isVerified: user?.email_confirmed_at != null };
}
