import { useState } from 'react';
import { User, MapPin, Building2, Edit, Plus, ArrowRight, Zap, Activity } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { Spotlight } from './Spotlight';
import { TalentProfileEditor } from './TalentProfileEditor';
import { LocationProfileEditor } from './LocationProfileEditor';
import { ProductionProfileEditor } from './ProductionProfileEditor';
import { SkeletonProfileLoader } from './Skeleton';
import { ProfileCompletionWidget } from './ProfileCompletion';

type ProfileType = 'talent' | 'location' | 'production' | null;

export function ProfileDashboard() {
  const { user, profile, loading } = useAuth();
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

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12">
        <SkeletonProfileLoader />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex-1 flex items-center justify-center p-8 bg-black font-body">
        <div className="text-center max-w-md bg-white p-12 border-4 border-black shadow-brutal-white">
          <div className="w-24 h-24 bg-black rounded-none flex items-center justify-center mx-auto mb-8 shadow-brutal border-2 border-brand-gold">
            <User className="w-12 h-12 text-brand-gold" />
          </div>
          <h2 className="text-4xl font-black text-black mb-4 uppercase italic tracking-tighter">SIGNAL REQUIRED</h2>
          <p className="text-black/60 font-black uppercase tracking-widest italic text-xs">PLEASE AUTHENTICATE TO ACCESS PROFILE CONTROL PROTOCOLS.</p>
        </div>
      </div>
    );
  }

  const visibleProfileTypes = profile?.role === 'admin'
    ? profileTypes
    : profileTypes.filter(p => p.role === profile?.role);

  return (
    <div className="flex-1 bg-black font-body text-white relative overflow-hidden min-h-screen">
      <Spotlight className="absolute inset-0 pointer-events-none" size={1400} color="rgba(212, 175, 55, 0.03)">
        <div />
      </Spotlight>

      <div className="max-w-7xl mx-auto px-4 py-32 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-32 animate-fade-in">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-block px-6 py-2 bg-brand-gold/10 text-brand-gold rounded-full border border-brand-gold/20 backdrop-blur-md mb-8"
          >
            <span className="text-[10px] font-black uppercase tracking-[0.4em] italic">Network Command Center</span>
          </motion.div>
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-black text-white mb-8 uppercase italic tracking-tighter leading-none">
            {profile?.role === 'client' ? (
              <>CLIENT <br /><span className="text-brand-gold text-glow">TERMINAL</span></>
            ) : (
              <>SYSTEM <br /><span className="text-brand-gold text-glow">IDENTITY</span></>
            )}
          </h1>
          <p className="text-xl md:text-2xl text-gray-500 max-w-3xl mx-auto font-black uppercase italic tracking-widest leading-relaxed">
            {profile?.role === 'client'
              ? 'ACQUIRE TOP-TIER TALENT, PREMIER LOCATIONS, AND PRODUCTION NODES.'
              : 'SYNCHRONIZE YOUR BIO-DATA TO OPTIMIZE SYSTEM ALIGNMENT.'}
          </p>
        </div>

        {/* Profile Completion Widget */}
        {profile && (
          <div className="mb-20">
            <ProfileCompletionWidget
              profile={profile}
              userType={profile.role}
              onEdit={() => setActiveEditor(profile.role as ProfileType)}
            />
          </div>
        )}

        {/* Profile Type Cards */}
        {visibleProfileTypes.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 mb-20">
            {visibleProfileTypes.map((profileType, index) => {
              const Icon = profileType.icon;
              return (
                <motion.div
                  key={profileType.type}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="group relative"
                >
                  <div className="absolute inset-0 bg-brand-gold/5 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="relative bg-zinc-900/40 backdrop-blur-xl p-10 rounded-[3rem] border border-white/5 hover:border-brand-gold/30 transition-all duration-500 h-full flex flex-col">
                    <div className="flex items-start justify-between mb-8">
                      <div className="w-20 h-20 rounded-3xl bg-black border border-white/10 flex items-center justify-center group-hover:scale-110 group-hover:border-brand-gold/50 transition-all duration-500 shadow-2xl">
                        <Icon className="w-10 h-10 text-brand-gold group-hover:text-white transition-colors" />
                      </div>
                      <button
                        onClick={() => setActiveEditor(profileType.type)}
                        className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-brand-gold transition-all"
                        aria-label={`Edit ${profileType.title}`}
                      >
                        <Edit className="w-5 h-5" />
                      </button>
                    </div>

                    <h3 className="text-3xl font-black text-white mb-4 uppercase italic tracking-tighter">
                      {profileType.title}
                    </h3>
                    <p className="text-gray-500 mb-8 leading-relaxed font-bold uppercase italic tracking-widest text-[10px]">
                      {profileType.description}
                    </p>

                    <div className="flex-grow">
                      <ul className="space-y-4 mb-10 border-l-2 border-brand-gold/30 pl-6">
                        {profileType.features.map((feature, idx) => (
                          <li key={idx} className="flex items-center text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] italic group-hover:text-white transition-colors">
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      onClick={() => setActiveEditor(profileType.type)}
                      className="w-full py-5 px-8 bg-white/5 border border-white/10 text-white rounded-2xl font-black uppercase tracking-[0.3em] italic hover:bg-brand-gold hover:text-black transition-all duration-500 flex items-center justify-center gap-3 overflow-hidden group/btn"
                    >
                      <span className="relative z-10">INITIALIZE EDIT</span>
                      <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-2 transition-transform relative z-10" />
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20 text-white">
            {/* Consistency Tracker */}
            <div className="bg-zinc-900/40 backdrop-blur-xl p-10 rounded-[3rem] border border-white/5">
              <div className="flex items-center justify-between mb-8">
                <h3 className="font-black text-xl text-white uppercase italic tracking-tigh">System Logic</h3>
                <div className="p-3 bg-white/5 rounded-2xl">
                  <User className="w-6 h-6 text-brand-gold" />
                </div>
              </div>
              <div className="flex items-end gap-2 mb-4">
                <span className="text-6xl font-black text-white text-glow">94</span>
                <span className="text-sm font-black text-gray-600 mb-2 italic uppercase tracking-widest">/ 100</span>
              </div>
              <p className="text-xs text-gray-500 mb-8 font-bold uppercase tracking-widest italic">Signal strength in the top 5% of Pakistani operators.</p>
              <div className="w-full bg-white/5 rounded-full h-2 mb-6 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: '94%' }}
                  className="bg-brand-gold h-full rounded-full shadow-[0_0_15px_rgba(212,175,55,0.5)]"
                />
              </div>
              <div className="flex items-center gap-2 text-[10px] font-black text-brand-gold bg-brand-gold/10 px-4 py-2 rounded-xl w-fit border border-brand-gold/20 uppercase italic tracking-widest">
                <Zap className="w-3 h-3 animate-pulse" />
                <span>Optimal Trajectory</span>
              </div>
            </div>

            {/* Trust Score */}
            <div className="bg-zinc-900/40 backdrop-blur-xl p-10 rounded-[3rem] border border-white/5">
              <div className="flex items-center justify-between mb-8">
                <h3 className="font-black text-xl text-white uppercase italic tracking-tight">Trust Protocol</h3>
                <div className="p-3 bg-white/5 rounded-2xl">
                  <Building2 className="w-6 h-6 text-brand-gold" />
                </div>
              </div>
              <div className="flex items-center gap-3 mb-8">
                <div className="px-4 py-1.5 bg-brand-gold/20 text-brand-gold text-[10px] font-black rounded-full uppercase tracking-[0.2em] border border-brand-gold/30 italic">VERIFIED</div>
                <div className="px-4 py-1.5 bg-white/5 text-gray-400 text-[10px] font-black rounded-full uppercase tracking-[0.2em] border border-white/10 italic">TIER 02</div>
              </div>
              <ul className="space-y-4">
                {['Phone Synced', 'CNIC Verified', 'Asset Approved'].map((item) => (
                  <li key={item} className="flex items-center text-[10px] font-black text-gray-400 uppercase tracking-widest italic">
                    <div className="w-5 h-5 rounded-full bg-brand-gold/10 flex items-center justify-center mr-3 text-brand-gold border border-brand-gold/20 text-[8px]">✓</div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Reach Analytics */}
            <div className="bg-zinc-900/40 backdrop-blur-xl p-10 rounded-[3rem] border border-white/5">
              <div className="flex items-center justify-between mb-8">
                <h3 className="font-black text-xl text-white uppercase italic tracking-tight">Network Echo</h3>
                <div className="p-3 bg-white/5 rounded-2xl">
                  <Activity className="w-6 h-6 text-brand-gold" />
                </div>
              </div>
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between text-[10px] mb-3 font-black uppercase tracking-widest italic text-gray-400">
                    <span>Terminal Visits</span>
                    <span className="text-white">1.2k</span>
                  </div>
                  <div className="w-full bg-white/5 rounded-full h-1.5 overflow-hidden">
                    <div className="bg-gray-700 h-full rounded-full" style={{ width: '75%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-[10px] mb-3 font-black uppercase tracking-widest italic text-gray-400">
                    <span>Search Pulse</span>
                    <span className="text-white">843</span>
                  </div>
                  <div className="w-full bg-white/5 rounded-full h-1.5 overflow-hidden">
                    <div className="bg-gray-700 h-full rounded-full" style={{ width: '60%' }}></div>
                  </div>
                </div>
                <button className="w-full py-4 mt-6 text-[10px] font-black uppercase tracking-[0.3em] border border-white/10 rounded-2xl hover:bg-white/5 hover:border-brand-gold/50 transition-all italic text-gray-400 hover:text-brand-gold">
                  DEEP ANALYTICS
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Info Section */}
        <div className="relative group">
          <div className="absolute inset-0 bg-brand-gold/5 blur-[120px] rounded-full opacity-50" />
          <div className="relative bg-zinc-900/40 backdrop-blur-3xl rounded-[4rem] p-12 md:p-24 border border-white/10 overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-24 relative z-10">
              <div>
                <h2 className="text-4xl font-black text-white mb-12 border-b border-white/10 pb-8 uppercase italic tracking-tighter">WHY <span className="text-brand-gold">DEPLOY?</span></h2>
                <ul className="space-y-8">
                  {[
                    'GET DISCOVERED BY PRODUCTION NODES GLOBALLY.',
                    'SHOWCASE ASSETS WITH HIGH-FIDELITY OPTICS.',
                    'MANAGE PROTOCOLS AND AVAILABILITY STATUS.',
                    'BUILD REPUTATION WITHIN THE SYSTEM.'
                  ].map((text) => (
                    <li key={text} className="flex items-start group/li">
                      <div className="w-6 h-6 rounded-lg bg-brand-gold/10 flex items-center justify-center mr-6 mt-1 flex-shrink-0 border border-brand-gold/20 group-hover/li:bg-brand-gold group-hover/li:text-black transition-all">
                        <Plus className="w-3 h-3" />
                      </div>
                      <span className="text-xs font-black text-gray-400 uppercase italic tracking-widest leading-loose group-hover/li:text-white transition-colors">{text}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="text-4xl font-black text-white mb-12 border-b border-white/10 pb-8 uppercase italic tracking-tighter">THE <span className="text-brand-gold">SEQUENCE</span></h2>
                <ol className="space-y-8">
                  {[
                    'SELECT YOUR OPERATIONAL ROLE ABOVE.',
                    'INJECT BIO-DATA AND MEDIA ASSETS.',
                    'PUBLISH IDENTITY TO THE GLOBAL NETWORK.',
                    'EXECUTE OPPORTUNITIES AND CONTRACTS.'
                  ].map((text, idx) => (
                    <li key={text} className="flex items-start group/li">
                      <div className="w-10 h-10 bg-black rounded-xl flex items-center justify-center text-xs font-black mr-6 flex-shrink-0 border border-white/10 group-hover/li:border-brand-gold group-hover/li:text-brand-gold transition-all shadow-xl">
                        0{idx + 1}
                      </div>
                      <span className="mt-3 text-xs font-black text-gray-400 uppercase italic tracking-widest leading-loose group-hover/li:text-white transition-colors">{text}</span>
                    </li>
                  ))}
                </ol>
              </div>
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
