import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { AlertTriangle, Send, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export function VerificationBanner() {
    const { user, resendVerificationEmail } = useAuth();
    const [sending, setSending] = useState(false);
    const [sent, setSent] = useState(false);
    const [isVisible, setIsVisible] = useState(true);

    // If no user or user is already confirmed, don't show
    // Note: Supabase user.email_confirmed_at is string date if confirmed
    if (!user || user.email_confirmed_at || !isVisible) return null;

    const handleResend = async () => {
        if (!user.email) return;
        setSending(true);
        try {
            await resendVerificationEmail(user.email);
            setSent(true);
            setTimeout(() => setIsVisible(false), 5000); // Hide after sent
        } catch (error) {
            console.error('Failed to resend verification email', error);
        } finally {
            setSending(false);
        }
    };

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="bg-yellow-500/10 border-b border-yellow-500/20 backdrop-blur-md relative z-50"
            >
                <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                        <AlertTriangle className="w-5 h-5 text-yellow-500 flex-shrink-0" />
                        <p className="text-sm font-medium text-yellow-200">
                            Please verify your email address to access all features.
                            <span className="opacity-70 mx-1 hidden md:inline">Check your inbox for the confirmation link.</span>
                        </p>
                    </div>

                    <div className="flex items-center gap-4">
                        {!sent ? (
                            <button
                                onClick={handleResend}
                                disabled={sending}
                                className="text-xs font-bold uppercase tracking-widest px-4 py-2 bg-yellow-500/20 hover:bg-yellow-500/30 text-yellow-500 rounded-lg transition-colors flex items-center gap-2"
                            >
                                {sending ? 'Sending...' : 'Resend Email'}
                                {!sending && <Send className="w-3 h-3" />}
                            </button>
                        ) : (
                            <span className="text-xs font-bold text-green-400 uppercase tracking-widest flex items-center gap-2">
                                Sent!
                            </span>
                        )}
                        <button
                            onClick={() => setIsVisible(false)}
                            className="p-1 hover:bg-white/5 rounded-full text-white/40 hover:text-white transition-colors"
                            aria-label="Close"
                        >
                            <X className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            </motion.div>
        </AnimatePresence>
    );
}
