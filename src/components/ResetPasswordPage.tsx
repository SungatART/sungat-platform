import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Spotlight } from './Spotlight';
import { Lock, AlertCircle, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export function ResetPasswordPage() {
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);
    const [loading, setLoading] = useState(false);
    const { updatePassword } = useAuth();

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
                window.location.href = '/';
            }, 3000);
        } catch (err: unknown) {
            setError(err instanceof Error ? err.message : 'Failed to update password');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-zinc-950 flex items-center justify-center p-6 relative overflow-hidden">
            <Spotlight className="absolute inset-0 pointer-events-none" size={800} color="rgba(212, 175, 55, 0.05)">
                <div />
            </Spotlight>

            <div className="fixed inset-0 pointer-events-none opacity-5">
                <div className="absolute inset-0 pattern-dots" />
            </div>

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-zinc-900/50 backdrop-blur-2xl border border-white/5 max-w-lg w-full p-12 sm:p-16 rounded-[3rem] shadow-2xl relative overflow-hidden"
            >
                <div className="absolute top-0 left-0 w-full h-1.5 bg-brand-gold opacity-50" />

                <div className="relative z-10">
                    <div className="text-center mb-12">
                        <div className="inline-flex items-center justify-center w-20 h-20 bg-brand-gold/10 text-brand-gold rounded-3xl mb-8 border border-brand-gold/20 shadow-xl">
                            <Lock className="w-10 h-10" />
                        </div>
                        <h2 className="text-4xl font-bold text-white mb-4 tracking-tight leading-tight">
                            Password <br /><span className="text-brand-gold italic">Security Scan</span>
                        </h2>
                        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-[0.2em] italic">
                            Redefining your digital authentication
                        </p>
                    </div>

                    <AnimatePresence mode="wait">
                        {error && (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                className="bg-red-500/10 text-red-400 p-6 border border-red-500/20 rounded-2xl mb-10 text-sm font-semibold flex items-center gap-4 shadow-lg backdrop-blur-md"
                            >
                                <AlertCircle className="w-5 h-5 flex-shrink-0" />
                                {error}
                            </motion.div>
                        )}
                        {success && (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                className="bg-green-500/10 text-green-400 p-6 border border-green-500/20 rounded-2xl mb-10 text-sm font-semibold flex items-center gap-4 shadow-lg backdrop-blur-md"
                            >
                                <ShieldCheck className="w-6 h-6 flex-shrink-0" />
                                Credentials updated. Accessing dashboard...
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {!success && (
                        <form onSubmit={handleSubmit} className="space-y-10">
                            <div className="space-y-4">
                                <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest ml-1">
                                    New Access Key
                                </label>
                                <div className="relative group">
                                    <input
                                        type="password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        className="w-full bg-black/40 border border-white/5 rounded-2xl px-6 py-5 text-white placeholder-gray-700 focus:bg-black/60 focus:border-brand-gold/50 transition-all outline-none text-lg shadow-inner"
                                        placeholder="••••••••"
                                        required
                                    />
                                    <div className="absolute inset-0 rounded-2xl border border-brand-gold opacity-0 group-focus-within:opacity-20 pointer-events-none transition-opacity" />
                                </div>
                            </div>

                            <div className="space-y-4">
                                <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest ml-1">
                                    Confirm Credentials
                                </label>
                                <div className="relative group">
                                    <input
                                        type="password"
                                        value={confirmPassword}
                                        onChange={(e) => setConfirmPassword(e.target.value)}
                                        className="w-full bg-black/40 border border-white/5 rounded-2xl px-6 py-5 text-white placeholder-gray-700 focus:bg-black/60 focus:border-brand-gold/50 transition-all outline-none text-lg shadow-inner"
                                        placeholder="••••••••"
                                        required
                                    />
                                    <div className="absolute inset-0 rounded-2xl border border-brand-gold opacity-0 group-focus-within:opacity-20 pointer-events-none transition-opacity" />
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-white text-black py-6 rounded-2xl font-bold uppercase tracking-widest text-xs hover:bg-brand-gold hover:text-white disabled:opacity-50 transition-all mt-4 shadow-2xl active:scale-95 border-none relative overflow-hidden group"
                            >
                                <div className="absolute inset-0 bg-brand-gold transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500" />
                                <span className="relative z-10">{loading ? 'Processing Scopes...' : 'Apply Security Update'}</span>
                            </button>
                        </form>
                    )}
                </div>
            </motion.div>
        </div>
    );
}
