import { User, LogOut, Menu, X, ChevronDown, Shield, Activity, Zap } from 'lucide-react';
import Logo from './Logo';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { useState, useEffect, useRef } from 'react';
import { NotificationCenter } from './NotificationCenter';
import { motion, AnimatePresence } from 'framer-motion';

interface HeaderProps {
  currentView: string;
  onViewChange: (view: string) => void;
  onAuthClick: (isLogin: boolean) => void;
}

export function Header({ currentView, onViewChange, onAuthClick }: HeaderProps) {
  const { user, profile, signOut } = useAuth();
  const { t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMobileMenuOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Close menu when route changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [currentView]);

  const navItems = [
    { id: 'home', label: t('nav.home') },
    { id: 'for-you', label: 'For You' },
    { id: 'explore', label: 'Explore' },
    { id: 'opportunities', label: t('nav.castingCalls') },
    { id: 'how-it-works', label: t('nav.howItWorks') },
  ];

  // Add dashboard, profile and messages items if user is logged in
  if (user) {
    navItems.push(
      { id: 'dashboard', label: t('nav.dashboard') },
      { id: 'profiles', label: t('nav.profile') },
      { id: 'community', label: 'Community' },
      { id: 'messages', label: 'Messages' }
    );
  }

  // Add contact item
  navItems.push({ id: 'contact', label: t('nav.contact') });

  return (
    <header
      ref={menuRef}
      className={`fixed top-0 w-full z-50 transition-all duration-700 font-display ${isScrolled
        ? 'bg-void/60 backdrop-blur-3xl border-b border-white/5 py-4 shadow-2xl'
        : 'bg-transparent py-8'
        }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-14 md:h-18">
          {/* Logo */}
          <div className="flex-shrink-0">
            <button
              onClick={() => onViewChange('home')}
              className="hover:scale-105 active:scale-95 transition-all focus:outline-none"
              aria-label="Go to Home"
            >
              <Logo />
            </button>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 bg-white/5 px-2 py-1.5 rounded-full border border-white/5 shadow-inner">
            {navItems.map((item) => (
              <motion.button
                key={item.id}
                onClick={() => onViewChange(item.id)}
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                className={`relative px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.1em] transition-all duration-500 italic ${currentView === item.id
                  ? 'text-white'
                  : 'text-gray-500 hover:text-white'
                  }`}
              >
                {item.label}
                {currentView === item.id && (
                  <motion.div
                    layoutId="header-active-pill"
                    className="absolute inset-0 bg-white/5 border border-white/10 rounded-full -z-10"
                    transition={{ type: "spring", bounce: 0.1, duration: 0.8 }}
                  />
                )}
                {currentView === item.id && (
                  <motion.div
                    layoutId="header-active-underglow"
                    className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-4 h-[1px] bg-brand-gold blur-[1.5px]"
                    transition={{ type: "spring", bounce: 0, duration: 1 }}
                  />
                )}
              </motion.button>
            ))}
          </nav>

          {/* Right Side Actions */}
          <div className="flex items-center gap-4">
            {user ? (
              <>
                <div className="hidden sm:block">
                  <NotificationCenter />
                </div>
                <div className="relative group">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-white/5 border border-white/10 hover:border-brand-gold/30 transition-all duration-500"
                    aria-label="User menu"
                  >
                    <div className="w-8 h-8 rounded-xl bg-brand-gold flex items-center justify-center text-black font-black text-sm shadow-xl shadow-brand-gold/20">
                      {profile?.full_name?.charAt(0) || user.email?.charAt(0).toUpperCase()}
                    </div>
                    <span className="hidden xl:inline text-[11px] font-black text-white uppercase tracking-widest italic">
                      {profile?.full_name?.split(' ')[0] || 'Signal'}
                    </span>
                    <ChevronDown className="w-4 h-4 text-gray-500 group-hover:text-white transition-colors" />
                  </motion.button>

                  {/* Dropdown Menu */}
                  <div className="absolute right-0 mt-4 w-64 bg-zinc-950/90 backdrop-blur-3xl rounded-[2.5rem] shadow-[0_40px_80px_rgba(0,0,0,0.8)] border border-white/10 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-500 overflow-hidden transform translate-y-4 group-hover:translate-y-0">
                    <div className="p-8 border-b border-white/5 bg-white/5 relative">
                      <div className="absolute top-0 right-0 p-4 opacity-10">
                        <Activity className="w-12 h-12 text-brand-gold" />
                      </div>
                      <p className="text-sm font-black text-white tracking-widest uppercase italic">{profile?.full_name || 'Anonymous Node'}</p>
                      <p className="text-[10px] text-gray-500 font-bold tracking-tight mt-1 truncate">{user.email}</p>
                    </div>
                    <div className="p-4">
                      {[
                        { icon: Zap, label: 'Dashboard', id: 'dashboard' },
                        { icon: User, label: 'Profile', id: 'profiles' },
                        { icon: Shield, label: 'Admin', id: 'admin', hidden: profile?.role !== 'admin' }
                      ].map((action) => !action.hidden && (
                        <button
                          key={action.id}
                          onClick={() => onViewChange(action.id)}
                          className="w-full flex items-center gap-4 px-5 py-4 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] italic text-gray-500 hover:text-white hover:bg-white/5 transition-all group/item"
                        >
                          <action.icon className="w-4 h-4 group-hover/item:scale-125 transition-transform" />
                          <span>{action.label}</span>
                        </button>
                      ))}
                      <div className="h-px bg-white/5 my-3 mx-4" />
                      <button
                        onClick={signOut}
                        className="w-full flex items-center gap-4 px-5 py-4 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] italic text-record-red hover:bg-record-red/10 transition-all"
                      >
                        <LogOut className="w-4 h-4" />
                        <span>Sign Out</span>
                      </button>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex items-center gap-3">
                <button
                  onClick={() => onAuthClick(true)}
                  className="px-6 py-2 text-white font-bold text-xs uppercase tracking-widest hover:text-brand-gold transition-colors"
                >
                  Sign In
                </button>
                <motion.button
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => onAuthClick(false)}
                  className="px-8 py-3.5 bg-brand-gold text-black rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] shadow-2xl shadow-brand-gold/20 hover:shadow-brand-gold/40 transition-all italic"
                >
                  Sign Up
                </motion.button>
              </div>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-3.5 rounded-2xl bg-white/5 border border-white/5 hover:border-white/10 transition-all"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-5 h-5 text-white" />
              ) : (
                <Menu className="w-5 h-5 text-white" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, scaleY: 0 }}
            animate={{ opacity: 1, scaleY: 1 }}
            exit={{ opacity: 0, scaleY: 0 }}
            className="lg:hidden absolute top-full left-0 w-full bg-zinc-950/98 backdrop-blur-3xl border-b border-white/5 shadow-[0_50px_100px_rgba(0,0,0,0.9)] origin-top overflow-hidden z-40"
          >
            <nav className="px-6 py-8 space-y-3 max-h-[80vh] overflow-y-auto">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => onViewChange(item.id)}
                  className={`w-full text-left px-6 py-4 rounded-xl text-[11px] font-black uppercase tracking-[0.25em] transition-all duration-500 italic ${currentView === item.id
                    ? 'bg-brand-gold text-black shadow-2xl shadow-brand-gold/20'
                    : 'text-gray-500 hover:text-white hover:bg-white/5'
                    }`}
                >
                  {item.label}
                </button>
              ))}
              {!user && (
                <div className="space-y-3 mt-8 pt-4 border-t border-white/5">
                  <button
                    onClick={() => onAuthClick(true)}
                    className="w-full px-6 py-4 bg-transparent border border-white/10 text-white rounded-xl font-black uppercase tracking-[0.25em] italic hover:bg-white/5 transition-all duration-500"
                  >
                    Sign In
                  </button>
                  <button
                    onClick={() => onAuthClick(false)}
                    className="w-full px-6 py-4 bg-white text-black border border-white rounded-xl font-black uppercase tracking-[0.25em] italic hover:bg-brand-gold hover:border-brand-gold transition-all duration-500 shadow-2xl"
                  >
                    Sign Up
                  </button>
                </div>
              )}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
