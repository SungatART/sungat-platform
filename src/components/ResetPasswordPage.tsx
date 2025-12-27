import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Spotlight } from './Spotlight';
import { BorderBeam } from './BorderBeam';
import { Lock, AlertCircle, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export function ResetPasswordPage() {
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);
    const [loading, setLoading] = useState(false);
    const { updatePassword } = useAuth();
    // In a real router setup, we'd use useNavigate. Since we control view state manually in App.tsx, 
    // we might need to handle navigation differently or assuming this is rendered when the URL mandates it.
    // However, for this codebase which seems to use a hybrid of manual state and some potential url changes, 
    // we'll stick to visual state for now, but really this component should be mounted when the URL is /reset-password.
    // Given the current App.tsx structure, we will add a new view 'reset-password'.

    // NOTE: Supabase auth listener handles the session recovery from the URL hash automatically.
    // So when this page loads, the user is technically 'signed in' with a recovery session.

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        if (password !== confirmPassword) {
            setError('Passwords do not match');
            setLoading(false);
            return;
        }

        if (password.length < 6) {
            setError('Password must be at least 6 characters');
            setLoading(false);
            return;
        }

        try {
            await updatePassword(password);
            setSuccess(true);
            setTimeout(() => {
                window.location.href = '/'; // Simple redirect to home
            }, 3000);
        } catch (err: unknown) {
            setError(err instanceof Error ? err.message : 'Failed to update password');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-void flex items-center justify-center p-4 relative overflow-hidden">
            <Spotlight className="absolute inset-0 pointer-events-none" size={600} color="rgba(59, 130, 246, 0.15)">
                <div />
            </Spotlight>

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="card-glass max-w-md w-full p-8 relative shadow-2xl overflow-hidden"
            >
                <BorderBeam size={200} duration={12} delay={0} />

                <div className="relative z-10">
                    <div className="text-center mb-8">
                        <div className="inline-flex items-center justify-center w-16 h-16 bg-white/5 rounded-full border border-white/10 mb-6">
                            <Lock className="w-8 h-8 text-electric-blue" />
                        </div>
                        <h2 className="text-3xl font-black text-white mb-2 tracking-tighter uppercase italic">
                            Update Password
                        </h2>
                        <p className="text-gray-400 font-medium">
                            Secure your account with a new password.
                        </p>
                    </div>

                    <AnimatePresence mode="wait">
                        {error && (
                            <motion.div
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                className="bg-record-red/10 border-2 border-record-red/20 text-record-red p-4 rounded-xl mb-6 text-sm font-bold flex items-center gap-3"
                            >
                                <AlertCircle className="w-5 h-5 flex-shrink-0" />
                                {error}
                            </motion.div>
                        )}
                        {success && (
                            <motion.div
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                className="bg-tv-green/10 border-2 border-tv-green/20 text-tv-green p-4 rounded-xl mb-6 text-sm font-bold flex items-center gap-3"
                            >
                                <CheckCircle className="w-5 h-5 flex-shrink-0" />
                                Password updated successfully! Redirecting...
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {!success && (
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="space-y-2">
                                <label className="block text-xs font-black text-gray-400 uppercase tracking-widest">
                                    New Password
                                </label>
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:bg-white/10 focus:border-electric-blue/50 focus:ring-1 focus:ring-electric-blue/50 transition-all outline-none font-medium"
                                    placeholder="••••••••"
                                    required
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="block text-xs font-black text-gray-400 uppercase tracking-widest">
                                    Confirm New Password
                                </label>
                                <input
                                    type="password"
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:bg-white/10 focus:border-electric-blue/50 focus:ring-1 focus:ring-electric-blue/50 transition-all outline-none font-medium"
                                    placeholder="••••••••"
                                    required
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-white text-black py-4 px-6 rounded-xl font-black uppercase tracking-widest hover:bg-gray-200 disabled:opacity-50 transition-all mt-4"
                            >
                                {loading ? 'Updating...' : 'Set New Password'}
                            </button>
                        </form>
                    )}
                </div>
            </motion.div>
        </div>
    );
}
