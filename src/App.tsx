import { useState, useEffect } from 'react';
import { AuthProvider } from './contexts/AuthContext';
import { LanguageProvider } from './contexts/LanguageContext';
import { Header } from './components/Header';
import { AuthModal } from './components/AuthModal';
import { HomePage } from './components/HomePage';
import { TalentPage } from './components/TalentPage';
import { useAuth } from './contexts/AuthContext';
// ... other imports

import { initGA, trackPageView } from './lib/analytics';

// ... other imports

function AppContent() {
  const { user, profile } = useAuth();
  const [currentView, setCurrentView] = useState('home');
  const [showAuthModal, setShowAuthModal] = useState(false);

  useEffect(() => {
    initGA();
  }, []);

  useEffect(() => {
    trackPageView(currentView);
  }, [currentView]);

  // Register common keyboard shortcuts
  useCommonShortcuts({
    onSearch: () => setCurrentView('opportunities'),
    onHome: () => setCurrentView('home'),
    onProfile: () => setCurrentView('profiles'),
  });

  const renderView = () => {
    switch (currentView) {
      case 'home':
        return <HomePage onViewChange={setCurrentView} />;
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
            userAvatar={profile?.avatar_url}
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
    <div className="min-h-screen bg-gray-50 flex flex-col relative overflow-x-hidden">
      <Snowfall />
      <Header
        currentView={currentView}
        onViewChange={setCurrentView}
        onAuthClick={() => setShowAuthModal(true)}
      />
      {renderView()}
      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        onSuccess={() => {
          setShowAuthModal(false);
          // Don't auto-redirect, let user choose
        }}
      />
      <Footer onViewChange={setCurrentView} />

      {/* Keyboard Shortcuts Help Button */}
      <KeyboardShortcutsHelp />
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
