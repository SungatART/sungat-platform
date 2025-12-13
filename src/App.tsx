import { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { Header } from './components/Header';
import { AuthModal } from './components/AuthModal';
import { HomePage } from './components/HomePage';
import { TalentPage } from './components/TalentPage';
import { LocationsPage } from './components/LocationsPage';
import { ProductionsPage } from './components/ProductionsPage';
import { ContactPage } from './components/ContactPage';
import { ProfileDashboard } from './components/ProfileDashboard';
import { Dashboard } from './components/Dashboard';
import { OpportunitiesPage } from './components/OpportunitiesPage';
import { Footer } from './components/Footer';
import { AboutPage } from './components/AboutPage';
import { CareersPage } from './components/CareersPage';
import { PrivacyPage } from './components/PrivacyPage';
import { TermsPage } from './components/TermsPage';

// ... (existing imports)

function AppContent() {
  const [currentView, setCurrentView] = useState('home');
  const [showAuthModal, setShowAuthModal] = useState(false);
  const { user, profile } = useAuth();

  // Redirect if trying to access protected views while logged out
  useEffect(() => {
    if (!user && (currentView === 'dashboard' || currentView === 'profiles')) {
      setCurrentView('home');
      setShowAuthModal(true);
    }
  }, [user, currentView]);

  const renderView = () => {
    switch (currentView) {
      case 'home':
        return <HomePage onViewChange={setCurrentView} />;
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
        const dashboardUserType = profile?.role === 'talent' ? 'talent' : 'producer';
        return user ? (
          <Dashboard
            userType={dashboardUserType}
            userName={profile?.full_name || 'Guest User'} // Fallback if profile not loaded yet
            userAvatar={profile?.avatar_url || "https://images.unsplash.com/photo-1463453091185-61582044d556?auto=format&fit=crop&q=80&w=100"}
          />
        ) : <HomePage onViewChange={setCurrentView} />;
      }
      default:
        return <HomePage onViewChange={setCurrentView} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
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
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
