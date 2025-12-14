import { User, LogOut, Menu, X } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useState, useEffect } from 'react';

interface HeaderProps {
  currentView: string;
  onViewChange: (view: string) => void;
  onAuthClick: () => void;
}

export function Header({ currentView, onViewChange, onAuthClick }: HeaderProps) {
  const { user, profile, signOut } = useAuth();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'how-it-works', label: 'How it Works' },
    { id: 'success-stories', label: 'Success Stories' },
    { id: 'opportunities', label: 'Casting Calls' },
    { id: 'talent', label: 'Talent' },
    { id: 'locations', label: 'Locations' },
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'profiles', label: 'Profile' },
    { id: 'contact', label: 'Contact' },
  ].filter(item => {
    if (item.id === 'profiles' || item.id === 'dashboard') {
      return !!user;
    }
    return true;
  });

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-500 font-montserrat ${isScrolled
        ? 'glass-dark shadow-2xl border-b border-white/10'
        : 'bg-black/95 backdrop-blur-sm border-b border-white/5'
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo - Minimalist Text */}
          {/* Logo */}
          <div
            className="cursor-pointer group select-none"
            onClick={() => onViewChange('home')}
          >
            <img
              src="/sungat-platform/sungat-logo.png"
              alt="SUNGAT"
              className="h-12 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onViewChange(item.id)}
                className={`relative px-4 py-2 text-sm font-semibold transition-all duration-300 rounded-lg group ${currentView === item.id
                  ? 'text-white bg-white/10'
                  : 'text-gray-300 hover:text-white hover:bg-white/5'
                  }`}
              >
                {item.label}
                <span
                  className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 bg-white transition-all duration-300 ${currentView === item.id ? 'w-3/4' : 'w-0 group-hover:w-3/4'
                    }`}
                ></span>
              </button>
            ))}
          </nav>

          {/* Auth Section */}
          <div className="flex items-center space-x-4">
            {user && profile ? (
              <div className="flex items-center space-x-3 animate-fade-in">
                <div className="hidden sm:block text-right">
                  <p className="text-sm font-semibold text-white">{profile.full_name}</p>
                  <p className="text-xs text-gray-400 capitalize">{profile.role}</p>
                </div>
                <button
                  onClick={() => signOut()}
                  className="p-2.5 text-gray-300 hover:text-white hover:bg-white/10 rounded-lg transition-all duration-300"
                  title="Sign Out"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <button
                onClick={onAuthClick}
                className="btn-secondary flex items-center space-x-2 bg-white text-black hover:bg-gray-200"
              >
                <User className="w-4 h-4" />
                <span className="text-sm font-semibold">Sign In</span>
              </button>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-gray-300 hover:text-white transition-colors"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 animate-slide-down border-t border-white/10">
            <nav className="flex flex-col space-y-2">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    onViewChange(item.id);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`text-left px-4 py-3 rounded-lg font-medium transition-all duration-300 ${currentView === item.id
                    ? 'bg-white text-black'
                    : 'text-gray-300 hover:bg-white/10 hover:text-white'
                    }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}

