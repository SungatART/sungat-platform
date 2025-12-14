import { useState } from 'react';
import { AuthProvider } from './contexts/AuthContext';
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
import { HowItWorksPage } from './components/HowItWorksPage';
import { SuccessStoriesPage } from './components/SuccessStoriesPage';

function AppContent() {
  const [currentView, setCurrentView] = useState('home');
  const [showAuthModal, setShowAuthModal] = useState(false);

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
        // Mock Producer View
        return (
          <Dashboard
            userType="producer"
            userName="Farooq Mannan"
            userAvatar="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=100"
          />
        );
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
