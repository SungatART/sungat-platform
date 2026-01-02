import { useState, useEffect, lazy, Suspense } from 'react';
import { AuthProvider } from './contexts/AuthContext';
import { LanguageProvider } from './contexts/LanguageContext';
import { KeyboardShortcutsProvider, useCommonShortcuts } from './contexts/KeyboardShortcutsContext';
import { ToastProvider } from './contexts/ToastContext';
import { NotificationProvider } from './contexts/NotificationContext';
import { MessagingProvider } from './contexts/MessagingContext';
import { CommunityProvider } from './contexts/CommunityContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { AuthModal } from './components/AuthModal';
import { CommandPalette } from './components/CommandPalette';
import { AstraBackground } from './components/AstraBackground';
import { ErrorBoundary } from './components/ErrorBoundary';
import { motion } from 'framer-motion';
import { useAuth } from './contexts/AuthContext';
import { KeyboardShortcutsHelp } from './contexts/KeyboardShortcutsContext';
import { initGA, trackPageView } from './lib/analytics';
import { SpeedInsightsComponent } from './components/SpeedInsights';

// Lazy load page components
const HomePage = lazy(() => import('./components/HomePage').then(m => ({ default: m.HomePage })));
const HowItWorksPage = lazy(() => import('./components/HowItWorksPage').then(m => ({ default: m.HowItWorksPage })));
const SuccessStoriesPage = lazy(() => import('./components/SuccessStoriesPage').then(m => ({ default: m.SuccessStoriesPage })));
const TalentPage = lazy(() => import('./components/TalentPage').then(m => ({ default: m.TalentPage })));
const LocationsPage = lazy(() => import('./components/LocationsPage').then(m => ({ default: m.LocationsPage })));
const ProductionsPage = lazy(() => import('./components/ProductionsPage').then(m => ({ default: m.ProductionsPage })));
const OpportunitiesPage = lazy(() => import('./components/OpportunitiesPage').then(m => ({ default: m.OpportunitiesPage })));
const ProfileDashboard = lazy(() => import('./components/ProfileDashboard').then(m => ({ default: m.ProfileDashboard })));
const Dashboard = lazy(() => import('./components/Dashboard').then(m => ({ default: m.Dashboard })));
const MessagingLayout = lazy(() => import('./components/messages/MessagingLayout').then(m => ({ default: m.MessagingLayout })));
const CommunityFeed = lazy(() => import('./components/CommunityFeed').then(m => ({ default: m.CommunityFeed })));
const AboutPage = lazy(() => import('./components/AboutPage').then(m => ({ default: m.AboutPage })));
const ContactPage = lazy(() => import('./components/ContactPage').then(m => ({ default: m.ContactPage })));
const CareersPage = lazy(() => import('./components/CareersPage').then(m => ({ default: m.CareersPage })));
const PrivacyPage = lazy(() => import('./components/PrivacyPage').then(m => ({ default: m.PrivacyPage })));
const TermsPage = lazy(() => import('./components/TermsPage').then(m => ({ default: m.TermsPage })));
const NotFoundPage = lazy(() => import('./components/NotFoundPage').then(m => ({ default: m.NotFoundPage })));
const ResetPasswordPage = lazy(() => import('./components/ResetPasswordPage').then(m => ({ default: m.ResetPasswordPage })));
const AdminDashboard = lazy(() => import('./components/AdminDashboard').then(m => ({ default: m.AdminDashboard })));

import { VerificationBanner } from './components/VerificationBanner';

function AppContent() {
  const { user, profile } = useAuth();
  const [currentView, setCurrentView] = useState('home');
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);

  useEffect(() => {
    initGA();

    // Check for reset password URL
    if (window.location.pathname === '/reset-password') {
      setCurrentView('reset-password');
    }
    // Check for messages URL
    if (window.location.pathname.startsWith('/messages')) {
      setCurrentView('messages');
    }

  }, []);

  useEffect(() => {
    // Only track if not resetting password, or track it specifically
    if (currentView !== 'reset-password') {
      trackPageView(currentView);
    }

    // Update URL for messages
    if (currentView === 'messages') {
      window.history.pushState({}, '', '/messages');
    }

    // Protected Route Check
    const protectedViews = ['dashboard', 'profiles', 'messages', 'community'];
    if (protectedViews.includes(currentView) && !user) {
      setShowAuthModal(true);
    }
  }, [currentView, user]);

  // Register common keyboard shortcuts
  useCommonShortcuts({
    onSearch: () => setIsCommandPaletteOpen(true),
    onHome: () => setCurrentView('home'),
    onProfile: () => setCurrentView('profiles'),
  });

  const renderView = () => {
    // Reset Password View (No header/footer typically, but we'll see)
    if (currentView === 'reset-password') {
      return <ResetPasswordPage />;
    }

    // Protected Routes Logic
    const protectedViews = ['dashboard', 'profiles', 'messages', 'community', 'admin'];
    if (protectedViews.includes(currentView)) {
      if (!user) {
        return <HomePage onViewChange={setCurrentView} onSearchClick={() => setIsCommandPaletteOpen(true)} />;
      }
    }

    switch (currentView) {
      case 'home':
        return <HomePage onViewChange={setCurrentView} onSearchClick={() => setIsCommandPaletteOpen(true)} />;
      case 'how-it-works':
        return <HowItWorksPage />;
      case 'success-stories':
        return <SuccessStoriesPage />;
      case 'talent':
        return <TalentPage />;
      case 'locations':
        return <LocationsPage />;
      case 'productions':
        return <ProductionsPage />;
      case 'opportunities':
        return <OpportunitiesPage />;
      case 'contact':
        return <ContactPage />;
      case 'about':
        return <AboutPage />;
      case 'careers':
        return <CareersPage />;
      case 'privacy':
        return <PrivacyPage />;
      case 'terms':
        return <TermsPage />;
      case 'profiles':
        // Double check user here to be safe (TypeScript logic)
        return user ? <ProfileDashboard /> : <HomePage onViewChange={setCurrentView} onSearchClick={() => setIsCommandPaletteOpen(true)} />;
      case 'dashboard': {
        return user ? (
          <Dashboard
            userType={profile?.role === 'production_house' ? 'producer' : 'talent'}
            userName={profile?.full_name || user?.email?.split('@')[0] || 'User'}
            userAvatar={profile?.avatar_url || undefined}
          />
        ) : <HomePage onViewChange={setCurrentView} onSearchClick={() => setIsCommandPaletteOpen(true)} />;
      }
      case 'admin':
        return <AdminDashboard />;
      case 'messages':
        return <MessagingLayout />;
      case 'community':
        return <CommunityFeed />;
      case '404':
        return <NotFoundPage onGoHome={() => setCurrentView('home')} onGoBack={() => setCurrentView('home')} onSearch={() => setCurrentView('opportunities')} />;
      default:
        return <NotFoundPage onGoHome={() => setCurrentView('home')} onGoBack={() => setCurrentView('home')} onSearch={() => setCurrentView('opportunities')} />;
    }
  };

  return (
    <div className="min-h-screen bg-void flex flex-col relative overflow-x-hidden font-body">
      <AstraBackground />

      {/* Verification Banner shows above header if user needs verification */}
      <VerificationBanner />

      <Header
        currentView={currentView}
        onViewChange={setCurrentView}
        onAuthClick={() => setShowAuthModal(true)}
      />
      <motion.main
        key={currentView}
        initial={{ opacity: 0, scale: 0.99, y: 5 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="flex-1 flex flex-col relative w-full overflow-x-hidden"
      >
        <Suspense fallback={
          <div className="p-12 max-w-7xl mx-auto w-full space-y-10 animate-pulse">
            <div className="h-16 w-1/3 bg-white/5 rounded-3xl" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              <div className="h-80 bg-white/5 rounded-[2.5rem]" />
              <div className="h-80 bg-white/5 rounded-[2.5rem]" />
              <div className="h-80 bg-white/5 rounded-[2.5rem]" />
            </div>
          </div>
        }>
          {renderView()}
        </Suspense>
      </motion.main>
      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        onSuccess={() => {
          setShowAuthModal(false);
          // Don't auto-redirect, let user choose
        }}
      />
      <Footer onViewChange={setCurrentView} />

      <CommandPalette
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
        onNavigate={(view) => setCurrentView(view)}
      />

      {/* Keyboard Shortcuts Help Button */}
      <KeyboardShortcutsHelp />

      {/* Vercel Speed Insights - Tracks performance metrics */}
      <SpeedInsightsComponent />
    </div>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <LanguageProvider>
          <KeyboardShortcutsProvider>
            <ToastProvider>
              <NotificationProvider>
                <MessagingProvider>
                  <CommunityProvider>
                    <AppContent />
                  </CommunityProvider>
                </MessagingProvider>
              </NotificationProvider>
            </ToastProvider>
          </KeyboardShortcutsProvider>
        </LanguageProvider>
      </AuthProvider>
    </ErrorBoundary>
  );
}

export default App;
