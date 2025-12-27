import { useState, useEffect } from 'react';
import { AuthProvider } from './contexts/AuthContext';
import { LanguageProvider } from './contexts/LanguageContext';
import { KeyboardShortcutsProvider, useCommonShortcuts } from './contexts/KeyboardShortcutsContext';
import { ToastProvider } from './contexts/ToastContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { AuthModal } from './components/AuthModal';
import { HomePage } from './components/HomePage';
import { HowItWorksPage } from './components/HowItWorksPage';
import { SuccessStoriesPage } from './components/SuccessStoriesPage';
import { TalentPage } from './components/TalentPage';
import { LocationsPage } from './components/LocationsPage';
import { ProductionsPage } from './components/ProductionsPage';
import { OpportunitiesPage } from './components/OpportunitiesPage';
import { ProfileDashboard } from './components/ProfileDashboard';
import { Dashboard } from './components/Dashboard';
import { CommandPalette } from './components/CommandPalette';
import { AboutPage } from './components/AboutPage';
import { ContactPage } from './components/ContactPage';
import { CareersPage } from './components/CareersPage';
import { PrivacyPage } from './components/PrivacyPage';
import { TermsPage } from './components/TermsPage';
import { NotFoundPage } from './components/NotFoundPage';
import { Snowfall } from './components/Snowfall';
import { ErrorBoundary } from './components/ErrorBoundary';
import { useAuth } from './contexts/AuthContext';
import { KeyboardShortcutsHelp } from './contexts/KeyboardShortcutsContext';
import { initGA, trackPageView } from './lib/analytics';
import { SpeedInsightsComponent } from './components/SpeedInsights';

function AppContent() {
  const { user, profile } = useAuth();
  const [currentView, setCurrentView] = useState('home');
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);

  useEffect(() => {
    initGA();
  }, []);

  useEffect(() => {
    trackPageView(currentView);
  }, [currentView]);

  // Register common keyboard shortcuts
  useCommonShortcuts({
    onSearch: () => setIsCommandPaletteOpen(true),
    onHome: () => setCurrentView('home'),
    onProfile: () => setCurrentView('profiles'),
  });

  const renderView = () => {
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
        return <ProfileDashboard />;
      case 'dashboard': {
        return (
          <Dashboard
            userType={profile?.role === 'production_house' ? 'producer' : 'talent'}
            userName={profile?.full_name || user?.email?.split('@')[0] || 'User'}
            userAvatar={profile?.avatar_url || undefined}
          />
        );
      }
      case '404':
        return <NotFoundPage onGoHome={() => setCurrentView('home')} onGoBack={() => setCurrentView('home')} onSearch={() => setCurrentView('opportunities')} />;
      default:
        // If unknown view, show custom 404 instead of home
        return <NotFoundPage onGoHome={() => setCurrentView('home')} onGoBack={() => setCurrentView('home')} onSearch={() => setCurrentView('opportunities')} />;
    }
  };

  return (
    <div className="min-h-screen bg-void flex flex-col relative overflow-x-hidden font-body">
      <Snowfall />
      <Header
        currentView={currentView}
        onViewChange={setCurrentView}
        onAuthClick={() => setShowAuthModal(true)}
      />
      <main className="flex-1 flex flex-col relative w-full overflow-x-hidden animate-page-enter" key={currentView}>
        {renderView()}
      </main>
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
              <AppContent />
            </ToastProvider>
          </KeyboardShortcutsProvider>
        </LanguageProvider>
      </AuthProvider>
    </ErrorBoundary>
  );
}

export default App;
