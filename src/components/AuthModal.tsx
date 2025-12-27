import { useState } from 'react';
import { X, Mail, Lock, User, ShieldCheck, AlertCircle } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { Spotlight } from './Spotlight';
import { BorderBeam } from './BorderBeam';
import { z } from 'zod';
import { motion, AnimatePresence } from 'framer-motion';

// Validation Schemas
const loginSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(1, 'Password is required'),
});

const signupSchema = z.object({
  fullName: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  role: z.enum(['client', 'talent', 'production_house', 'location_provider']),
});

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

const shakeAnimation = {
  shake: {
    x: [0, -10, 10, -10, 10, 0],
    transition: { duration: 0.4 }
  }
};

export function AuthModal({ isOpen, onClose, onSuccess }: AuthModalProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [isForgotPassword, setIsForgotPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [role, setRole] = useState('client');
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const { signIn, signUp, resetPassword } = useAuth();

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccessMessage('');
    setFieldErrors({});
    setLoading(true);

    try {
      if (isForgotPassword) {
        if (!z.string().email().safeParse(email).success) {
          throw new Error('Please enter a valid email address');
        }
        await resetPassword(email);
        setSuccessMessage('Password reset email sent! Check your inbox.');
        setLoading(false);
        return; // Don't close modal immediately so user sees message
      }

      // Validate Input
      if (isLogin) {
        loginSchema.parse({ email, password });
        await signIn(email, password);
      } else {
        signupSchema.parse({ email, password, fullName, role });
        await signUp(email, password, fullName, role);
      }

      if (onSuccess) {
        onSuccess();
      } else {
        onClose();
      }
    } catch (err: unknown) {
      if (err instanceof z.ZodError) {
        const errors: Record<string, string> = {};
        err.errors.forEach((e) => {
          if (e.path[0]) {
            errors[e.path[0] as string] = e.message;
          }
        });
        setFieldErrors(errors);
      } else {
        setError(err instanceof Error ? err.message : 'An error occurred');
      }
    } finally {
      if (!isForgotPassword) setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/90 backdrop-blur-md flex items-center justify-center z-[100] p-4 animate-fade-in">
      <Spotlight className="absolute inset-0 pointer-events-none" size={600} color="rgba(59, 130, 246, 0.15)">
        <div />
      </Spotlight>

      <motion.div
        variants={shakeAnimation}
        animate={error ? "shake" : ""}
        className="card-glass max-w-md w-full p-8 relative shadow-2xl animate-scale-in overflow-hidden"
      >
        <BorderBeam size={200} duration={12} delay={0} />

        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-white/40 hover:text-white transition-colors p-2 hover:bg-white/10 rounded-lg z-10"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="relative z-10">
          <div className="mb-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full mb-4">
              <ShieldCheck className="w-4 h-4 text-electric-blue" />
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Secure Access</span>
            </div>
            <h2 className="text-3xl font-black text-white mb-2 tracking-tighter uppercase italic">
              {isForgotPassword ? 'Reset Password' : (isLogin ? 'Welcome Back' : 'Join Sungat')}
            </h2>
            <p className="text-gray-400 font-medium">
              {isForgotPassword ? 'Enter your email to receive recovery instructions.' : (isLogin ? 'Enter the arena.' : 'Create your legacy profile.')}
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
                <span className="w-2 h-2 rounded-full bg-record-red animate-pulse" />
                {error}
              </motion.div>
            )}
            {successMessage && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="bg-tv-green/10 border-2 border-tv-green/20 text-tv-green p-4 rounded-xl mb-6 text-sm font-bold flex items-center gap-3"
              >
                <span className="w-2 h-2 rounded-full bg-tv-green animate-pulse" />
                {successMessage}
              </motion.div>
            )}
          </AnimatePresence>

          <form onSubmit={handleSubmit} className="space-y-5">
            {!isLogin && !isForgotPassword && (
              <>
                <div className="space-y-2">
                  <label htmlFor="fullName" className="block text-xs font-black text-gray-400 uppercase tracking-widest">
                    Full Name
                  </label>
                  <div className="relative group">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 group-focus-within:text-electric-blue transition-colors" />
                    <input
                      id="fullName"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className={`w-full bg-white/5 border rounded-xl pl-12 pr-4 py-3 text-white placeholder-gray-600 focus:bg-white/10 focus:ring-1 transition-all outline-none font-medium ${fieldErrors.fullName ? 'border-record-red focus:border-record-red focus:ring-record-red/50' : 'border-white/10 focus:border-electric-blue/50 focus:ring-electric-blue/50'
                        }`}
                      placeholder="Enter your full name"
                    />
                  </div>
                  {fieldErrors.fullName && (
                    <p className="text-record-red text-[10px] font-bold uppercase tracking-wide flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" /> {fieldErrors.fullName}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <label htmlFor="role" className="block text-xs font-black text-gray-400 uppercase tracking-widest">
                    I am a
                  </label>
                  <select
                    id="role"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:bg-white/10 focus:border-electric-blue/50 focus:ring-1 focus:ring-electric-blue/50 transition-all outline-none font-medium appearance-none cursor-pointer"
                  >
                    <option value="client" className="bg-void">Client</option>
                    <option value="talent" className="bg-void">Talent</option>
                    <option value="production_house" className="bg-void">Production House</option>
                    <option value="location_provider" className="bg-void">Location Provider</option>
                  </select>
                </div>
              </>
            )}

            <div className="space-y-2">
              <label htmlFor="email" className="block text-xs font-black text-gray-400 uppercase tracking-widest">
                Email Address
              </label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 group-focus-within:text-electric-blue transition-colors" />
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={`w-full bg-white/5 border rounded-xl pl-12 pr-4 py-3 text-white placeholder-gray-600 focus:bg-white/10 focus:ring-1 transition-all outline-none font-medium ${fieldErrors.email ? 'border-record-red focus:border-record-red focus:ring-record-red/50' : 'border-white/10 focus:border-electric-blue/50 focus:ring-electric-blue/50'
                    }`}
                  placeholder="name@email.com"
                />
              </div>
              {fieldErrors.email && (
                <p className="text-record-red text-[10px] font-bold uppercase tracking-wide flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" /> {fieldErrors.email}
                </p>
              )}
            </div>

            {!isForgotPassword && (
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label htmlFor="password" className="block text-xs font-black text-gray-400 uppercase tracking-widest">
                    Password
                  </label>
                  {isLogin && (
                    <button
                      type="button"
                      onClick={() => {
                        setIsForgotPassword(true);
                        setError('');
                        setSuccessMessage('');
                      }}
                      className="text-[10px] font-bold text-electric-blue hover:text-white transition-colors uppercase tracking-widest"
                    >
                      Forgot Password?
                    </button>
                  )}
                </div>
                <div className="relative group">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 group-focus-within:text-electric-blue transition-colors" />
                  <input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-white placeholder-gray-600 focus:bg-white/10 focus:border-electric-blue/50 focus:ring-1 focus:ring-electric-blue/50 transition-all outline-none font-medium"
                    placeholder="••••••••"
                    required={!isForgotPassword}
                    minLength={6}
                  />
                </div>
                {!isLogin && (
                  <p className="text-[10px] text-gray-600 font-bold uppercase tracking-widest mt-2">6+ Characters required</p>
                )}
              </div>
            )}

            <motion.button
              type="submit"
              disabled={loading}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="group relative w-full overflow-hidden bg-white text-black py-4 px-6 rounded-xl font-black uppercase tracking-widest hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:shadow-[0_0_30px_rgba(255,255,255,0.4)] mt-6"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-electric-blue to-talent-purple opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <motion.svg
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    className="h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                  >
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </motion.svg>
                  Processing...
                </span>
              ) : (
                isForgotPassword ? 'Send Reset Link' : (isLogin ? 'Sign In' : 'Create Account')
              )}
            </motion.button>
          </form>
          <div className="mt-8 text-center pt-6 border-t border-white/5">
            <button
              onClick={() => {
                if (isForgotPassword) {
                  setIsForgotPassword(false);
                  setError('');
                  setSuccessMessage('');
                } else {
                  setIsLogin(!isLogin);
                  setError('');
                  setSuccessMessage('');
                }
              }}
              className="text-xs font-black text-gray-500 hover:text-white uppercase tracking-widest transition-colors duration-200"
            >
              {isForgotPassword ? 'Back to Sign In' : (isLogin ? "Don't have an account? Create one" : 'Already have an account? Sign in')}
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
