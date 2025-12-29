import { User, LogOut, Menu, X, ChevronDown } from 'lucide-react';
import Logo from './Logo';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { useState, useEffect, useRef } from 'react';
import { NotificationCenter } from './NotificationCenter';

interface HeaderProps {
  currentView: string;
  onViewChange: (view: string) => void;
  onAuthClick: () => void;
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
    { id: 'how-it-works', label: t('nav.howItWorks') },
    { id: 'success-stories', label: t('nav.successStories') },
    { id: 'opportunities', label: t('nav.castingCalls') },
    { id: 'talent', label: t('nav.talent') },
    { id: 'locations', label: t('nav.locations') },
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
      className={`fixed top-0 w-full z-50 font-montserrat transition-all duration-500 ${isScrolled
        ? 'bg-black/60 backdrop-blur-xl border-b border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.5)] py-2'
        : 'bg-transparent border-transparent py-4'
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-18 md:h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <button
              onClick={() => onViewChange('home')}
              className="hover:opacity-80 transition-opacity focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50 rounded"
              aria-label="Go to Home"
            >
              <Logo />
            </button>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onViewChange(item.id)}
                aria-label={`Go to ${item.label}`}
                className={`px-3 py-2 rounded-md text-sm font-semibold transition-all duration-200 min-h-[40px] touch-manipulation ${currentView === item.id
                  ? 'bg-white/10 text-white'
                  : 'text-gray-100 hover:bg-white/5 hover:text-white'
                  } focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Auth Buttons */}
          <div className="hidden lg:flex items-center space-x-3 ml-4">
            {user ? (
              <div className="flex items-center space-x-4">
                {/* Notification Center */}
                <NotificationCenter />

                <div className="relative group">
                  <button
                    onClick={() => onViewChange('profiles')}
                    className="flex items-center text-sm font-medium text-white hover:text-gray-200 group-hover:text-gray-200 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50 rounded"
                    aria-label="User Menu"
                  >
                    <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center mr-2">
                      <User className="h-4 w-4" />
                    </div>
                    <span className="truncate max-w-[120px]">
                      {profile?.full_name || t('nav.profile')}
                    </span>
                    <ChevronDown className="ml-1 h-4 w-4 text-gray-400 group-hover:text-gray-300 transition-transform group-hover:rotate-180" />
                  </button>
                  <div className="absolute right-0 mt-2 w-48 rounded-md shadow-lg bg-gray-900 ring-1 ring-white/10 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 origin-top-right">
                    <div className="py-1">
                      <button
                        onClick={() => onViewChange('dashboard')}
                        className="block w-full text-left px-4 py-2 text-sm text-gray-300 hover:bg-white/5 hover:text-white"
                      >
                        {t('nav.dashboard')}
                      </button>
                      <button
                        onClick={signOut}
                        className="block w-full text-left px-4 py-2 text-sm text-gray-300 hover:bg-white/5 hover:text-red-400"
                      >
                        Sign Out
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <>
                <button
                  onClick={onAuthClick}
                  className="px-4 py-2 text-white text-sm font-semibold hover:text-gray-200 transition-colors"
                >
                  Sign In
                </button>
                <button
                  onClick={onAuthClick}
                  className="px-6 py-2 bg-white text-black text-sm font-semibold rounded-lg hover:bg-gray-100 transition-all duration-200 shadow-sm hover:shadow-md"
                >
                  Sign Up
                </button>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="inline-flex items-center justify-center p-2.5 rounded-md text-gray-300 hover:text-white hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50 min-w-[44px] min-h-[44px] touch-manipulation"
              aria-expanded={isMobileMenuOpen}
              aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
            >
              {isMobileMenuOpen ? (
                <X className="block h-6 w-6" aria-hidden="true" />
              ) : (
                <Menu className="block h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu - Legacy Theme */}
      <div
        className={`lg:hidden transition-all duration-300 ease-in-out overflow-hidden bg-[#030305] border-t border-white/10 ${isMobileMenuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
          }`}
      >
        <div className="px-2 pt-2 pb-4 space-y-1 sm:px-3 max-h-[calc(100vh-5rem)] overflow-y-auto">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              aria-label={`Go to ${item.label}`}
              className={`block w-full px-4 py-3 text-left rounded-xl transition-all duration-300 min-h-[48px] touch-manipulation font-medium ${currentView === item.id
                ? 'bg-white/10 text-white border border-white/10 shadow-glow-white'
                : 'text-gray-300 hover:bg-white/5 hover:text-white hover:translate-x-1'
                }`}
            >
              {item.label}
            </button>
          ))}

          <div className="pt-4 mt-2 border-t border-white/10">
            {user ? (
              <>
                <button
                  onClick={() => onViewChange('profiles')}
                  className="flex items-center w-full px-4 py-3 text-left text-gray-300 hover:bg-white/5 hover:text-white rounded-xl transition-all duration-300 min-h-[48px] touch-manipulation group"
                >
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-electric-blue/20 to-talent-purple/20 flex items-center justify-center mr-3 group-hover:scale-110 transition-transform border border-white/10">
                    <User className="h-4 w-4 text-white" />
                  </div>
                  <span>Profile</span>
                </button>
                <button
                  onClick={signOut}
                  className="flex items-center w-full px-4 py-3 text-left text-record-red hover:bg-record-red/10 rounded-xl transition-all duration-300 min-h-[48px] touch-manipulation mt-1"
                >
                  <LogOut className="h-5 w-5 mr-3" />
                  <span>Sign Out</span>
                </button>
              </>
            ) : (
              <div className="space-y-3 px-2">
                <button
                  onClick={onAuthClick}
                  className="w-full px-4 py-3 text-center text-white border border-white/20 rounded-xl hover:bg-white/10 transition-all duration-300 min-h-[48px] touch-manipulation font-semibold backdrop-blur-sm"
                >
                  Sign In
                </button>
                <button
                  onClick={onAuthClick}
                  className="w-full px-4 py-3 text-center text-black bg-white rounded-xl hover:bg-gray-200 transition-all duration-300 min-h-[48px] touch-manipulation font-bold shadow-glow-white hover:scale-[1.02]"
                >
                  Sign Up
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
