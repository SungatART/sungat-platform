import { useState } from 'react';
import { User, MapPin, Building2, Edit, Plus, ArrowRight } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { TalentProfileEditor } from './TalentProfileEditor';
import { LocationProfileEditor } from './LocationProfileEditor';
import { ProductionProfileEditor } from './ProductionProfileEditor';

type ProfileType = 'talent' | 'location' | 'production' | null;

export function ProfileDashboard() {
  const { user, profile } = useAuth();
  const [activeEditor, setActiveEditor] = useState<ProfileType>(null);

  const profileTypes = [
    {
      type: 'talent' as ProfileType,
      role: 'talent',
      title: 'Talent Profile',
      description: 'Showcase your skills, portfolio, and experience',
      icon: User,
      features: ['Portfolio Gallery', 'Skills & Languages', 'Social Media Links', 'Availability Status'],
    },
    {
      type: 'location' as ProfileType,
      role: 'location_provider',
      title: 'Location Profile',
      description: 'List your location with amenities and pricing',
      icon: MapPin,
      features: ['Image Gallery', 'Amenities & Equipment', 'Flexible Pricing', 'Contact Details'],
    },
    {
      type: 'production' as ProfileType,
      role: 'production_house',
      title: 'Production House',
      description: 'Display your services, projects, and achievements',
      icon: Building2,
      features: ['Company Branding', 'Project Portfolio', 'Awards & Recognition', 'Service Offerings'],
    },
  ];

  const handleSave = () => {
    setActiveEditor(null);
  };

  if (!user) {
    return (
      <div className="flex-1 flex items-center justify-center p-8 bg-white font-montserrat">
        <div className="text-center max-w-md">
          <div className="w-20 h-20 bg-black rounded-full flex items-center justify-center mx-auto mb-6">
            <User className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-3xl font-black text-black mb-4">Sign In Required</h2>
          <p className="text-gray-600 text-lg">Please sign in to create and manage your profiles</p>
        </div>
      </div>
    );
  }

  const visibleProfileTypes = profile?.role === 'admin' 
    ? profileTypes 
    : profileTypes.filter(p => p.role === profile?.role);

  return (
    <div className="flex-1 bg-white font-montserrat">
      <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-block px-4 py-2 bg-black text-white rounded-full mb-4">
            <span className="text-sm font-semibold uppercase tracking-wider">Profile Management</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-black mb-4">
            {profile?.role === 'client' ? 'Client Dashboard' : 'Manage Your Profile'}
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            {profile?.role === 'client' 
              ? 'Browse talent, locations, and production houses for your projects'
              : 'Keep your profile updated to attract the best opportunities'}
          </p>
        </div>

        {/* Profile Type Cards */}
        {visibleProfileTypes.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16 justify-center">
            {visibleProfileTypes.map((profileType) => {
              const Icon = profileType.icon;
              return (
                <div
                  key={profileType.type}
                  className="card p-8 hover:shadow-brutal hover:border-black transition-all duration-300 animate-slide-up"
                >
                  <div className="flex items-start justify-between mb-6">
                    <div className="w-16 h-16 rounded-2xl bg-black flex items-center justify-center">
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <button
                      onClick={() => setActiveEditor(profileType.type)}
                      className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                      <Edit className="w-5 h-5 text-gray-700" />
                    </button>
                  </div>
                  
                  <h3 className="text-2xl font-black text-black mb-3">
                    {profileType.title}
                  </h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {profileType.description}
                  </p>

                  {/* Features List */}
                  <ul className="space-y-3 mb-6">
                    {profileType.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-sm text-gray-700">
                        <div className="w-1.5 h-1.5 bg-black rounded-full mr-3"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <button
                    onClick={() => setActiveEditor(profileType.type)}
                    className="w-full py-3 px-6 bg-black text-white rounded-lg font-semibold hover:bg-gray-900 transition-all duration-300 flex items-center justify-center gap-2 group"
                  >
                    <span>Edit Profile</span>
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-12 bg-gray-50 rounded-3xl mb-16">
            <p className="text-xl text-gray-600">
              Welcome! As a client, you can browse and connect with professionals using the navigation menu.
            </p>
          </div>
        )}

        {/* Info Section */}
        <div className="glass rounded-3xl p-8 md:p-12 border-2 border-black">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h2 className="text-2xl font-black text-black mb-4">Why Create a Profile?</h2>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <Plus className="w-5 h-5 text-black mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Get discovered by production teams and clients</span>
                </li>
                <li className="flex items-start">
                  <Plus className="w-5 h-5 text-black mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Showcase your work professionally</span>
                </li>
                <li className="flex items-start">
                  <Plus className="w-5 h-5 text-black mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Manage bookings and availability</span>
                </li>
                <li className="flex items-start">
                  <Plus className="w-5 h-5 text-black mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Build credibility with verified profiles</span>
                </li>
              </ul>
            </div>
            <div>
              <h2 className="text-2xl font-black text-black mb-4">Getting Started</h2>
              <ol className="space-y-3">
                <li className="flex items-start">
                  <span className="w-6 h-6 bg-black text-white rounded-full flex items-center justify-center text-sm font-bold mr-3 flex-shrink-0">1</span>
                  <span className="text-gray-700">Choose your profile type above</span>
                </li>
                <li className="flex items-start">
                  <span className="w-6 h-6 bg-black text-white rounded-full flex items-center justify-center text-sm font-bold mr-3 flex-shrink-0">2</span>
                  <span className="text-gray-700">Fill in your details and upload images</span>
                </li>
                <li className="flex items-start">
                  <span className="w-6 h-6 bg-black text-white rounded-full flex items-center justify-center text-sm font-bold mr-3 flex-shrink-0">3</span>
                  <span className="text-gray-700">Save and publish your profile</span>
                </li>
                <li className="flex items-start">
                  <span className="w-6 h-6 bg-black text-white rounded-full flex items-center justify-center text-sm font-bold mr-3 flex-shrink-0">4</span>
                  <span className="text-gray-700">Start receiving opportunities!</span>
                </li>
              </ol>
            </div>
          </div>
        </div>
      </div>

      {/* Profile Editors */}
      {activeEditor === 'talent' && (
        <TalentProfileEditor
          onClose={() => setActiveEditor(null)}
          onSave={handleSave}
        />
      )}
      {activeEditor === 'location' && (
        <LocationProfileEditor
          onClose={() => setActiveEditor(null)}
          onSave={handleSave}
        />
      )}
      {activeEditor === 'production' && (
        <ProductionProfileEditor
          onClose={() => setActiveEditor(null)}
          onSave={handleSave}
        />
      )}
    </div>
  );
}
