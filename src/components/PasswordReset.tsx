import { useState } from 'react';
import { supabase } from '../lib/supabase';
import { useToast } from '../contexts/ToastContext';
import { Mail, ArrowLeft, Lock, Eye, EyeOff, CheckCircle, ShieldCheck, Sparkles } from 'lucide-react';

interface ForgotPasswordProps {
    onBack: () => void;
}

export function ForgotPassword({ onBack }: ForgotPasswordProps) {
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [emailSent, setEmailSent] = useState(false);
    const toast = useToast();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!email) {
            toast.error('Please enter your email address');
            return;
        }

        setLoading(true);
        try {
            const { error } = await supabase.auth.resetPasswordForEmail(email, {
                redirectTo: `${window.location.origin}/reset-password`,
            });

            if (error) throw error;

            setEmailSent(true);
            toast.success('Password reset email sent!');
        } catch (error) {
            console.error('Error sending reset email:', error);
            toast.error('Failed to send reset email. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    if (emailSent) {
        return (
            <div className="max-w-md mx-auto p-10 bg-zinc-900/50 backdrop-blur-xl border border-white/5 rounded-[3rem] shadow-2xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                    <Mail className="w-16 h-16 text-brand-gold" />
                </div>

                <div className="text-center mb-10 relative z-10">
                    <div className="inline-flex items-center justify-center w-20 h-20 bg-green-500/10 text-green-500 rounded-3xl mb-8 border border-green-500/20 shadow-xl">
                        <CheckCircle className="w-10 h-10" />
                    </div>
                    <h2 className="text-3xl font-bold text-white tracking-tight mb-4">Check Your Inbox</h2>
                    <p className="text-gray-400 font-medium leading-relaxed">
                        A security link has been dispatched to <br />
                        <span className="text-white font-bold">{email}</span>
                    </p>
                </div>

                <div className="bg-zinc-950/80 border border-brand-gold/20 rounded-2xl p-8 mb-10 relative z-10">
                    <p className="text-[10px] font-bold text-brand-gold uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
                        <Sparkles className="w-3.5 h-3.5" />
                        Next Protocols:
                    </p>
                    <ul className="text-xs text-gray-400 space-y-4 font-medium italic">
                        <li className="flex gap-3"><span className="text-brand-gold">01.</span> Access your email dashboard</li>
                        <li className="flex gap-3"><span className="text-brand-gold">02.</span> Apply the unique security token</li>
                        <li className="flex gap-3"><span className="text-brand-gold">03.</span> Define your new access key</li>
                    </ul>
                </div>

                <button
                    onClick={onBack}
                    className="w-full flex items-center justify-center gap-4 px-8 py-5 bg-white text-black rounded-2xl font-bold uppercase tracking-widest text-[11px] hover:bg-brand-gold hover:text-white transition-all shadow-xl active:scale-95"
                >
                    <ArrowLeft className="w-4 h-4" />
                    Back to Terminal
                </button>

                <p className="text-[10px] text-gray-600 text-center mt-8 font-bold uppercase tracking-widest italic leading-loose">
                    Transmission failure? Check spam or <br />
                    <button
                        onClick={() => setEmailSent(false)}
                        className="text-brand-gold underline underline-offset-4 hover:text-white transition-colors"
                    >
                        Retransmit Signal
                    </button>
                </p>
            </div>
        );
    }

    return (
        <div className="max-w-md mx-auto p-12 bg-zinc-900/50 backdrop-blur-xl border border-white/5 rounded-[3rem] shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                <Lock className="w-16 h-16 text-brand-gold" />
            </div>

            <button
                onClick={onBack}
                className="flex items-center gap-3 text-gray-500 hover:text-brand-gold mb-10 transition-all font-bold uppercase tracking-[0.2em] text-[10px] italic"
            >
                <ArrowLeft className="w-4 h-4" />
                Abort Encryption
            </button>

            <div className="text-center mb-12 relative z-10">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-brand-gold/10 text-brand-gold rounded-3xl mb-8 border border-brand-gold/20 shadow-xl">
                    <Lock className="w-10 h-10" />
                </div>
                <h2 className="text-3xl font-bold text-white tracking-tight mb-4">Forgot Password?</h2>
                <p className="text-gray-400 font-medium leading-relaxed">
                    Provide your identity email. We will orchestrate a secure credential reset.
                </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
                <div className="space-y-4">
                    <label
                        htmlFor="reset-email"
                        className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest ml-1"
                    >
                        Registry Email
                    </label>
                    <div className="relative group">
                        <Mail className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-600 group-focus-within:text-brand-gold transition-colors" />
                        <input
                            id="reset-email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full pl-16 pr-6 py-5 bg-zinc-950 border border-white/5 rounded-2xl text-white placeholder-gray-700 focus:bg-black focus:border-brand-gold/50 outline-none transition-all shadow-inner font-bold text-sm"
                            placeholder="your.email@sungat.art"
                            required
                        />
                    </div>
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full px-8 py-5 bg-white text-black rounded-2xl font-bold uppercase tracking-widest text-[11px] hover:bg-brand-gold hover:text-white disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-xl active:scale-95"
                >
                    {loading ? 'Transmitting...' : 'Dispatch Reset Signal'}
                </button>
            </form>
        </div>
    );
}

export function ResetPassword() {
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const toast = useToast();

    const passwordStrength = getPasswordStrength(password);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (password !== confirmPassword) {
            toast.error('Passwords do not match');
            return;
        }

        if (password.length < 6) {
            toast.error('Password must be at least 6 characters');
            return;
        }

        setLoading(true);
        try {
            const { error } = await supabase.auth.updateUser({
                password: password,
            });

            if (error) throw error;

            setSuccess(true);
            toast.success('Password updated successfully!');
        } catch (error) {
            console.error('Error updating password:', error);
            toast.error('Failed to update password. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    if (success) {
        return (
            <div className="max-w-md mx-auto p-12 bg-zinc-900/50 backdrop-blur-xl border border-white/5 rounded-[3rem] shadow-2xl text-center relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                    <ShieldCheck className="w-16 h-16 text-green-500" />
                </div>
                <div className="inline-flex items-center justify-center w-24 h-24 bg-green-500/10 text-green-500 rounded-3xl mb-10 border border-green-500/20 shadow-2xl relative z-10">
                    <CheckCircle className="w-12 h-12" />
                </div>
                <h2 className="text-4xl font-bold text-white tracking-tight mb-4 relative z-10 italic">Updated!</h2>
                <p className="text-gray-400 font-medium mb-10 relative z-10">
                    Your security credentials have been successfully recalibrated.
                </p>
                <a
                    href="/"
                    className="inline-block w-full px-8 py-5 bg-white text-black rounded-2xl font-bold uppercase tracking-widest text-[11px] hover:bg-brand-gold hover:text-white transition-all shadow-xl active:scale-95 relative z-10"
                >
                    Access Dashboard
                </a>
            </div>
        );
    }

    return (
        <div className="max-w-md mx-auto p-12 bg-zinc-900/50 backdrop-blur-xl border border-white/5 rounded-[3rem] shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                <Lock className="w-16 h-16 text-brand-gold" />
            </div>

            <div className="text-center mb-12 relative z-10">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-brand-gold/10 text-brand-gold rounded-3xl mb-8 border border-brand-gold/20 shadow-xl">
                    <Lock className="w-10 h-10" />
                </div>
                <h2 className="text-3xl font-bold text-white tracking-tight mb-4">New Access Key</h2>
                <p className="text-gray-400 font-medium leading-relaxed">
                    Define your updated security sequence below.
                </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
                <div className="space-y-4">
                    <label
                        htmlFor="new-password"
                        className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest ml-1"
                    >
                        Encryption Sequence
                    </label>
                    <div className="relative group">
                        <Lock className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-600 group-focus-within:text-brand-gold transition-colors" />
                        <input
                            id="new-password"
                            type={showPassword ? 'text' : 'password'}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full pl-16 pr-16 py-5 bg-zinc-950 border border-white/5 rounded-2xl text-white placeholder-gray-700 focus:bg-black focus:border-brand-gold/50 outline-none transition-all shadow-inner font-bold text-sm"
                            placeholder="Enter new sequence"
                            required
                            minLength={6}
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition-colors"
                        >
                            {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                        </button>
                    </div>

                    {/* Strength Indicator */}
                    {password && (
                        <div className="mt-4 px-1">
                            <div className="flex gap-2 mb-3">
                                {[1, 2, 3, 4].map((level) => (
                                    <div
                                        key={level}
                                        className={`h-1.5 flex-1 rounded-full transition-all duration-500 ${level <= passwordStrength.score
                                            ? passwordStrength.color
                                            : 'bg-zinc-800'
                                            }`}
                                    />
                                ))}
                            </div>
                            <p className={`text-[10px] font-black uppercase tracking-widest italic ${passwordStrength.textColor}`}>
                                {passwordStrength.label} Security Level
                            </p>
                        </div>
                    )}
                </div>

                <div className="space-y-4">
                    <label
                        htmlFor="confirm-password"
                        className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest ml-1"
                    >
                        Validate Sequence
                    </label>
                    <div className="relative group">
                        <Lock className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-600 group-focus-within:text-brand-gold transition-colors" />
                        <input
                            id="confirm-password"
                            type={showConfirmPassword ? 'text' : 'password'}
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            className="w-full pl-16 pr-16 py-5 bg-zinc-950 border border-white/5 rounded-2xl text-white placeholder-gray-700 focus:bg-black focus:border-brand-gold/50 outline-none transition-all shadow-inner font-bold text-sm"
                            placeholder="Re-enter sequence"
                            required
                            minLength={6}
                        />
                        <button
                            type="button"
                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                            className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition-colors"
                        >
                            {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                        </button>
                    </div>

                    {confirmPassword && password !== confirmPassword && (
                        <p className="text-[10px] font-bold text-red-500 uppercase tracking-widest italic mt-2 ml-1">Sequence mismatch detected</p>
                    )}
                </div>

                <button
                    type="submit"
                    disabled={loading || password !== confirmPassword || password.length < 6}
                    className="w-full px-8 py-5 bg-white text-black rounded-2xl font-bold uppercase tracking-widest text-[11px] hover:bg-brand-gold hover:text-white disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-xl active:scale-95"
                >
                    {loading ? 'Recalibrating...' : 'Update Encryption Key'}
                </button>
            </form>
        </div>
    );
}

function getPasswordStrength(password: string) {
    let score = 0;

    if (password.length >= 8) score++;
    if (password.length >= 12) score++;
    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score++;
    if (/\d/.test(password)) score++;
    if (/[^a-zA-Z\d]/.test(password)) score++;

    const labels = ['Minimum', 'Operational', 'Secure', 'Elite', 'Vanguard'];
    const colors = ['bg-red-500', 'bg-orange-500', 'bg-yellow-500', 'bg-blue-500', 'bg-green-500'];
    const textColors = ['text-red-500', 'text-orange-500', 'text-yellow-500', 'text-blue-500', 'text-green-500'];

    return {
        score: Math.min(score, 4),
        label: labels[Math.min(score, 4)],
        color: colors[Math.min(score, 4)],
        textColor: textColors[Math.min(score, 4)],
    };
}
