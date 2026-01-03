import { useState, useEffect, memo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, Lock, User, Shield, ArrowRight, Zap, Activity } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
  initialLoginState?: boolean;
}

export const AuthModal = memo(function AuthModal({ isOpen, onClose, onSuccess, initialLoginState = true }: AuthModalProps) {
  const [isLogin, setIsLogin] = useState(initialLoginState);

  useEffect(() => {
    if (isOpen) {
      setIsLogin(initialLoginState);
    }
  }, [isOpen, initialLoginState]);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [role, setRole] = useState<'talent' | 'production_house'>('talent');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { signIn, signUp } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      if (isLogin) {
        await signIn(email, password);
      } else {
        await signUp(email, password, fullName, role);
      }
      onSuccess?.();
      onClose();
    } catch (err) {
      const error = err as Error;
      setError(error.message || 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  const handleDevBypass = async (targetRole: 'admin' | 'talent' | 'producer') => {
    setLoading(true);
    try {
      // Logic for dev bypass
      let targetEmail = '';
      if (targetRole === 'admin') targetEmail = 'admin@sungat.com';
      else if (targetRole === 'talent') targetEmail = 'jules@sungat.com';
      else targetEmail = 'producer@sungat.com';

      await signIn(targetEmail, 'demo123456');
      onSuccess?.();
      onClose();
    } catch {
      setError('Dev bypass failed');
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-void/80 backdrop-blur-2xl"
        />

        {/* Modal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-lg bg-zinc-900/40 backdrop-blur-3xl border border-white/10 rounded-[2.5rem] overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.5)]"
        >
          {/* Top Edge Glow */}
          <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-brand-gold to-transparent opacity-50" />

          {/* Close Button */}
          <button
            onClick={onClose}
            aria-label="Close"
            className="absolute top-6 right-6 p-3 text-gray-500 hover:text-white rounded-2xl hover:bg-white/5 transition-all z-10"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="p-10 pt-16">
            <div className="text-center mb-10">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-brand-gold rounded-[2rem] mb-8 shadow-2xl shadow-brand-gold/20">
                <Shield className="w-8 h-8 text-black" />
              </div>
              <h2 className="text-4xl font-black text-white tracking-tighter uppercase italic">
                {isLogin ? 'Access' : 'Initialize'} <span className="text-brand-gold">Node</span>
              </h2>
              <p className="text-gray-500 mt-3 font-medium">
                {isLogin ? 'Enter Pakistan\'s elite media grid.' : 'Join the next generation of industry leaders.'}
              </p>
            </div>

            {error && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="mb-8 p-4 bg-record-red/10 border border-record-red/20 rounded-2xl flex items-center gap-3"
              >
                <div className="w-2 h-2 bg-record-red rounded-full animate-pulse" />
                <p className="text-xs font-bold text-record-red uppercase tracking-wide">{error}</p>
              </motion.div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              {!isLogin && (
                <div className="space-y-2">
                  <div className="relative group">
                    <User className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-600 group-focus-within:text-brand-gold transition-colors" />
                    <input
                      type="text"
                      placeholder="Identity Pointer (Full Name)"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full bg-zinc-950/50 border border-white/5 rounded-2xl pl-14 pr-6 py-5 text-white placeholder-gray-700 focus:outline-none focus:border-brand-gold/50 transition-all font-bold"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4 mt-2">
                    <button
                      type="button"
                      onClick={() => setRole('talent')}
                      className={`py-3 px-4 rounded-xl border text-[10px] font-black uppercase tracking-widest transition-all ${role === 'talent'
                        ? 'bg-brand-gold text-black border-brand-gold'
                        : 'bg-white/5 text-gray-600 border-white/5 hover:border-white/10'
                        }`}
                    >
                      Talent Node
                    </button>
                    <button
                      type="button"
                      onClick={() => setRole('production_house')}
                      className={`py-3 px-4 rounded-xl border text-[10px] font-black uppercase tracking-widest transition-all ${role === 'production_house'
                        ? 'bg-brand-gold text-black border-brand-gold'
                        : 'bg-white/5 text-gray-600 border-white/5 hover:border-white/10'
                        }`}
                    >
                      Production Hub
                    </button>
                  </div>
                </div>
              )}

              <div className="relative group">
                <Mail className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-600 group-focus-within:text-brand-gold transition-colors" />
                <input
                  type="email"
                  placeholder="Communication Port (Email)"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-zinc-950/50 border border-white/5 rounded-2xl pl-14 pr-6 py-5 text-white placeholder-gray-700 focus:outline-none focus:border-brand-gold/50 transition-all font-bold"
                  required
                />
              </div>

              <div className="relative group">
                <Lock className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-600 group-focus-within:text-brand-gold transition-colors" />
                <input
                  type="password"
                  placeholder="Access Key (Password)"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-zinc-950/50 border border-white/5 rounded-2xl pl-14 pr-6 py-5 text-white placeholder-gray-700 focus:outline-none focus:border-brand-gold/50 transition-all font-bold"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-white text-black py-5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-brand-gold transition-all flex items-center justify-center gap-3 mt-4 disabled:opacity-50 disabled:cursor-not-allowed group shadow-2xl"
              >
                <span>{loading ? 'Processing...' : (isLogin ? 'Establish Connection' : 'Register Identity')}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </form>

            <div className="mt-10 text-center">
              <button
                onClick={() => setIsLogin(!isLogin)}
                className="text-xs font-bold text-gray-500 hover:text-brand-gold transition-colors uppercase tracking-widest"
              >
                {isLogin ? 'New to the grid? Initialize Now' : 'Already on the grid? Access Node'}
              </button>
            </div>

            {/* Dev Preview / Quick Logic */}
            <div className="mt-12 pt-10 border-t border-white/5">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-1.5 h-1.5 bg-brand-gold rounded-full animate-pulse" />
                <span className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] italic">Operator Preview Channels (Dev Only)</span>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <button
                  onClick={() => handleDevBypass('admin')}
                  className="bg-white/5 border border-white/5 text-[9px] font-black uppercase tracking-widest text-gray-400 py-3 rounded-xl hover:bg-white/10 hover:text-white transition-all flex items-center justify-center gap-2"
                >
                  <Shield className="w-3 h-3 text-brand-gold" /> Admin
                </button>
                <button
                  onClick={() => handleDevBypass('talent')}
                  className="bg-white/5 border border-white/5 text-[9px] font-black uppercase tracking-widest text-gray-400 py-3 rounded-xl hover:bg-white/10 hover:text-white transition-all flex items-center justify-center gap-2"
                >
                  <Zap className="w-3 h-3 text-tv-green" /> Talent
                </button>
                <button
                  onClick={() => handleDevBypass('producer')}
                  className="bg-white/5 border border-white/5 text-[9px] font-black uppercase tracking-widest text-gray-400 py-3 rounded-xl hover:bg-white/10 hover:text-white transition-all flex items-center justify-center gap-2"
                >
                  <Activity className="w-3 h-3 text-electric-blue" /> Boss
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
});
