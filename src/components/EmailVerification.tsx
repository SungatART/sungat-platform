import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../contexts/ToastContext';
import { Mail, CheckCircle, AlertCircle, RefreshCw, ShieldCheck, Sparkles } from 'lucide-react';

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
            setCountdown(60);
        } catch (error) {
            console.error('Error sending verification email:', error);
            toast.error('Failed to send verification email. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const isVerified = user?.email_confirmed_at != null;

    if (isVerified) {
        return (
            <div className="bg-zinc-900/50 backdrop-blur-xl border border-green-500/10 rounded-3xl p-8 flex items-start gap-5 shadow-2xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
                    <CheckCircle className="w-12 h-12 text-green-500" />
                </div>
                <div className="w-12 h-12 bg-green-500/10 text-green-500 rounded-2xl flex items-center justify-center flex-shrink-0 border border-green-500/20">
                    <CheckCircle className="w-6 h-6" />
                </div>
                <div className="relative z-10">
                    <h3 className="font-bold text-xl text-white tracking-tight">Identity Confirmed</h3>
                    <p className="text-sm text-gray-400 mt-2 font-medium leading-relaxed">
                        Your email address has been successfully verified in our global registry.
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-zinc-900/50 backdrop-blur-xl border border-white/5 rounded-[2.5rem] p-8 sm:p-10 shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                <ShieldCheck className="w-12 h-12 text-brand-gold" />
            </div>

            <div className="flex items-start gap-6 relative z-10 mb-10">
                <div className="w-14 h-14 bg-brand-gold/10 text-brand-gold rounded-2xl flex items-center justify-center flex-shrink-0 border border-brand-gold/20 shadow-lg">
                    <AlertCircle className="w-7 h-7" />
                </div>
                <div className="flex-1">
                    <h3 className="font-bold text-2xl text-white tracking-tight">Email Not Verified</h3>
                    <p className="text-sm text-gray-500 mt-2 font-medium leading-relaxed">
                        Complete your authentication to unlock the full platform matrix and premium discovery features.
                    </p>
                    <p className="text-sm text-brand-gold font-bold italic mt-4 flex items-center gap-2">
                        <Mail className="w-4 h-4" />
                        Awaiting link at: {user?.email}
                    </p>
                </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-6 relative z-10">
                <button
                    onClick={sendVerificationEmail}
                    disabled={loading || countdown > 0}
                    className="flex items-center gap-3 px-8 py-4 bg-white text-black rounded-2xl font-bold uppercase tracking-widest text-[11px] hover:bg-brand-gold hover:text-white disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-xl active:scale-95"
                >
                    {loading ? (
                        <>
                            <RefreshCw className="w-4 h-4 animate-spin" />
                            Transmitting...
                        </>
                    ) : countdown > 0 ? (
                        <>
                            <Mail className="w-4 h-4" />
                            Retry in {countdown}s
                        </>
                    ) : (
                        <>
                            <Mail className="w-4 h-4" />
                            Request New Link
                        </>
                    )}
                </button>

                {countdown > 0 && (
                    <span className="text-[10px] font-bold text-gray-600 uppercase tracking-widest italic animate-pulse">
                        Throttling active: {countdown}s
                    </span>
                )}
            </div>

            <div className="mt-10 pt-8 border-t border-white/5 relative z-10">
                <p className="text-[10px] font-bold text-gray-600 uppercase tracking-widest italic flex items-center gap-2">
                    <Sparkles className="w-3.5 h-3.5 text-brand-gold/40" />
                    Check your spam protocols or request a resend if the link hasn't arrived.
                </p>
            </div>
        </div>
    );
}

export function EmailVerificationBanner() {
    const { user } = useAuth();
    const [dismissed, setDismissed] = useState(false);

    const isVerified = user?.email_confirmed_at != null;

    if (!user || isVerified || dismissed) {
        return null;
    }

    return (
        <div className="bg-brand-gold text-black py-3 px-6 relative shadow-2xl">
            <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                    <div className="w-6 h-6 bg-black/10 rounded-lg flex items-center justify-center">
                        <AlertCircle className="w-3.5 h-3.5" />
                    </div>
                    <p className="text-xs font-bold uppercase tracking-widest italic">
                        Action Required: Verify email to unlock full profile potential.{' '}
                        <a
                            href="/profile"
                            className="bg-black text-white px-3 py-1 rounded-lg ml-2 hover:bg-white hover:text-black transition-all"
                        >
                            Verify
                        </a>
                    </p>
                </div>
                <button
                    onClick={() => setDismissed(true)}
                    className="hover:bg-black/10 rounded-full p-2 transition-all"
                    aria-label="Dismiss banner"
                >
                    <CheckCircle className="w-5 h-5" />
                </button>
            </div>
        </div>
    );
}

export function EmailVerificationBadge() {
    const { user } = useAuth();
    const isVerified = user?.email_confirmed_at != null;

    if (!user) return null;

    return (
        <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest border shadow-lg ${isVerified ? 'bg-green-500/10 text-green-500 border-green-500/20' : 'bg-brand-gold/10 text-brand-gold border-brand-gold/20'
            }`}>
            {isVerified ? (
                <>
                    <CheckCircle className="w-3.5 h-3.5" />
                    <span>Verified</span>
                </>
            ) : (
                <>
                    <AlertCircle className="w-3.5 h-3.5 animate-pulse" />
                    <span>Awaiting Sync</span>
                </>
            )}
        </div>
    );
}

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
