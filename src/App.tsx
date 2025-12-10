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
import { OpportunitiesPage } from './components/OpportunitiesPage';
import { Footer } from './components/Footer';

function App() {
  const [currentView, setCurrentView] = useState('home');
  const [showAuthModal, setShowAuthModal] = useState(false);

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
      case 'profiles':
        return <ProfileDashboard />;
      default:
        return <HomePage onViewChange={setCurrentView} />;
    }
  };

  return (
    <AuthProvider>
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
            setCurrentView('profiles');
          }}
        />
        <Footer />
      </div>
    </AuthProvider>
  );
}

export default App;
