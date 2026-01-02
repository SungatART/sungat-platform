import { useState, useEffect } from 'react';
import { ProfileBuilderWizard } from './ProfileBuilderWizard';
import { PortfolioMediaCenter } from './PortfolioMediaCenter';
import {
  User, X, Save,
  Award, Briefcase, Sparkles, Shield, Play, Wand2
} from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { enhanceBio } from '../lib/ai';
import { logger } from '../lib/logger';
import { useToast } from '../contexts/ToastContext';

interface TalentProfile {
  id?: string;
  category: string;
  skills: string[];
  experience_years: number;
  age: number | null;
  languages: string[];
  portfolio_images: string[];
  video_links?: string[];
  daily_rate: number | null;
  available: boolean;
  bio: string;
  specializations: string[];
  height?: number;
  weight?: number;
  social_links?: {
    instagram?: string;
    facebook?: string;
    youtube?: string;
    website?: string;
  };
}

const TALENT_CATEGORIES = [
  'Actor', 'Model', 'Musician', 'Dancer', 'Voice Artist',
  'Cinematographer', 'Director', 'Editor', 'Makeup Artist', 'Other'
];

const COMMON_SKILLS = [
  'Acting', 'Modeling', 'Dancing', 'Singing', 'Voice Over',
  'Comedy', 'Drama', 'Action', 'Method Acting', 'Improvisation',
  'Classical Dance', 'Contemporary Dance', 'Hip Hop', 'Ballet',
  'Guitar', 'Piano', 'Drums', 'Vocals', 'Music Production'
];

// const COMMON_LANGUAGES = [
//   'Urdu', 'English', 'Punjabi', 'Sindhi', 'Pashto', 'Balochi', 'Hindi'
// ];

export function TalentProfileEditor({ onClose, onSave }: { onClose: () => void; onSave: () => void }) {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [showWizard, setShowWizard] = useState(false);
  const [profile, setProfile] = useState<TalentProfile>({
    category: '',
    skills: [],
    experience_years: 0,
    age: null,
    languages: [],
    portfolio_images: [],
    video_links: [],
    daily_rate: null,
    available: true,
    bio: '',
    specializations: [],
    social_links: {}
  });
  const [newSkill, setNewSkill] = useState('');
  // const [newLanguage, setNewLanguage] = useState(''); // Unused
  const [newVideoLink, setNewVideoLink] = useState('');
  const [isEnhancing, setIsEnhancing] = useState(false);
  const { showSuccess, showError } = useToast();

  // Remove old image upload state logic if unused now, or keep for safety until PortfolioMediaCenter is fully verified to replace it.
  // We'll trust PortfolioMediaCenter handles its own upload logic via the callback.

  interface WizardData {
    bio?: string;
    skills: string[];
    experience_years?: number;
    languages?: string[];
  }

  const handleWizardComplete = (data: WizardData) => {
    setProfile(prev => ({
      ...prev,
      bio: data.bio || prev.bio,
      skills: [...new Set([...prev.skills, ...data.skills])],
      experience_years: data.experience_years || prev.experience_years,
      languages: [...new Set([...prev.languages, ...(data.languages || [])])],
      // If category was selected in wizard and not set in profile, set it
      // But wizard usually uses initialCategory if provided.
    }));
    setShowWizard(false);
  };

  useEffect(() => {
    const fetchProfile = async () => {
      if (!user) return;

      const { data, error } = await supabase
        .from('talent_profiles')
        .select('*')
        .eq('user_id', user.id)
        .single();

      if (data && !error) {
        setProfile(data);
      }
    };

    if (user) {
      fetchProfile();
    }
  }, [user]);

  const handleSave = async () => {
    if (!user) return;
    setLoading(true);

    try {
      const profileData = {
        ...profile,
        user_id: user.id,
      };

      const { error } = await supabase
        .from('talent_profiles')
        .upsert(profileData);

      if (error) throw error;

      onSave();
      onClose();
    } catch (error) {
      logger.error('Error saving profile:', error, 'TalentProfileEditor');
      showError('Failed to save profile. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const addVideoLink = () => {
    if (newVideoLink && (newVideoLink.includes('youtube.com') || newVideoLink.includes('vimeo.com') || newVideoLink.includes('youtu.be'))) {
      setProfile((prev: TalentProfile) => ({
        ...prev,
        video_links: [...(prev.video_links || []), newVideoLink]
      }));
      setNewVideoLink('');
      showSuccess('Video link appended to network node');
    } else if (newVideoLink) {
      showError('Invalid video source. Please use YouTube or Vimeo.');
    }
  };

  const removeVideoLink = (index: number) => {
    setProfile((prev: TalentProfile) => ({
      ...prev,
      video_links: prev.video_links?.filter((_, i) => i !== index)
    }));
  };

  const addSkill = () => {
    if (newSkill && !profile.skills.includes(newSkill)) {
      setProfile((prev: TalentProfile) => ({
        ...prev,
        skills: [...prev.skills, newSkill]
      }));
      setNewSkill('');
    }
  };

  const removeSkill = (skill: string) => {
    setProfile((prev: TalentProfile) => ({
      ...prev,
      skills: prev.skills.filter((s: string) => s !== skill)
    }));
  };

  /* Unused language functions
  const addLanguage = () => {
    if (newLanguage && !profile.languages.includes(newLanguage)) {
      setProfile((prev: TalentProfile) => ({
        ...prev,
        languages: [...prev.languages, newLanguage]
      }));
      setNewLanguage('');
    }
  };

  const removeLanguage = (lang: string) => {
    setProfile((prev: TalentProfile) => ({
      ...prev,
      languages: prev.languages.filter((l: string) => l !== lang)
    }));
  };
  */

  const handleAIEnhance = async () => {
    setIsEnhancing(true);
    try {
      const enhanced = await enhanceBio(profile.bio, profile.category, profile.skills);
      setProfile(prev => ({ ...prev, bio: enhanced }));
    } catch (error) {
      logger.error('AI Error', error, 'TalentProfileEditor');
    } finally {
      setIsEnhancing(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/95 backdrop-blur-md z-[60] flex items-start justify-center overflow-y-auto font-body">
      <div className="w-full min-h-screen flex items-center justify-center p-2 sm:p-4 md:p-6">
        <div className="bg-zinc-900 border border-white/5 rounded-[2.5rem] w-full max-w-6xl my-4 sm:my-8 animate-scale-in shadow-2xl relative overflow-hidden">
          <Spotlight className="-top-40 left-0" fill="white" />

          <div className="p-6 sm:p-8 md:p-10 lg:p-12 max-h-[90vh] overflow-y-auto relative z-10">
            {/* Header - Sticky */}
            <div className="sticky top-0 bg-zinc-900/80 backdrop-blur-md z-20 pb-6 mb-8 border-b border-white/5 -mx-6 sm:-mx-8 md:-mx-10 lg:-mx-12 px-6 sm:px-8 md:px-10 lg:px-12">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-8 h-px bg-brand-gold/50" />
                    <span className="text-[10px] font-black text-brand-gold uppercase tracking-[0.4em]">Node Configuration</span>
                  </div>
                  <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight text-glow">Talent Profile</h2>
                  <p className="text-sm sm:text-base text-gray-500 mt-2 font-medium">Calibrate your professional presence in the network</p>
                </div>
                <button
                  onClick={onClose}
                  className="flex-shrink-0 p-3 bg-white/5 hover:bg-white/10 rounded-2xl transition-all border border-white/5"
                  aria-label="Close"
                >
                  <X className="w-6 h-6 text-white" />
                </button>
              </div>
            </div>

            <div className="space-y-12 sm:space-y-16">
              {/* Category Selection */}
              <section>
                <h3 className="text-lg sm:text-xl font-bold text-white mb-6 flex items-center gap-3">
                  <User className="w-5 h-5 text-brand-gold" />
                  <span className="uppercase tracking-widest text-sm">Professional Domain *</span>
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
                  {TALENT_CATEGORIES.map(cat => (
                    <button
                      key={cat}
                      onClick={() => setProfile(prev => ({ ...prev, category: cat }))}
                      className={`p-4 rounded-2xl font-bold text-xs sm:text-sm transition-all border ${profile.category === cat
                        ? 'bg-brand-gold text-black border-brand-gold shadow-lg shadow-brand-gold/20'
                        : 'bg-white/5 text-gray-400 border-white/5 hover:border-white/20 hover:text-white'
                        }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </section>

              {/* Basic Information */}
              <section>
                <h3 className="text-lg sm:text-xl font-bold text-white mb-6 flex items-center gap-3">
                  <Briefcase className="w-5 h-5 text-brand-gold" />
                  <span className="uppercase tracking-widest text-sm">Vital Metrics</span>
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  <div className="space-y-2">
                    <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">Experience (Years)</label>
                    <input
                      type="number"
                      value={profile.experience_years}
                      onChange={(e) => setProfile(prev => ({ ...prev, experience_years: parseInt(e.target.value) || 0 }))}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white font-bold focus:border-brand-gold/50 focus:ring-1 focus:ring-brand-gold/50 transition-all outline-none"
                      min="0"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">Age</label>
                    <input
                      type="number"
                      value={profile.age || ''}
                      onChange={(e) => setProfile(prev => ({ ...prev, age: parseInt(e.target.value) || null }))}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white font-bold focus:border-brand-gold/50 focus:ring-1 focus:ring-brand-gold/50 transition-all outline-none"
                      min="0"
                      placeholder="Optional"
                    />
                  </div>
                  <div className="sm:col-span-2 lg:col-span-1 space-y-2">
                    <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">Daily Rate (PKR)</label>
                    <input
                      type="number"
                      value={profile.daily_rate || ''}
                      onChange={(e) => setProfile(prev => ({ ...prev, daily_rate: parseInt(e.target.value) || null }))}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white font-bold focus:border-brand-gold/50 focus:ring-1 focus:ring-brand-gold/50 transition-all outline-none"
                      min="0"
                      placeholder="Optional"
                    />
                  </div>
                </div>
              </section>

              {/* Verification & Trust */}
              <section>
                <div className="bg-brand-gold/5 border border-brand-gold/20 rounded-3xl p-6 sm:p-8 relative overflow-hidden group">
                  <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform duration-700">
                    <Shield className="w-32 h-32 text-brand-gold" />
                  </div>
                  <h3 className="text-xl font-bold text-brand-gold mb-2 flex items-center gap-2">
                    <Shield className="w-5 h-5" />
                    Identity Protocol
                  </h3>
                  <p className="text-sm text-gray-400 mb-8 max-w-xl">
                    Verified nodes receive priority status and higher trust scores. Your credentials remain encrypted and private.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 relative z-10">
                    <div className="space-y-2">
                      <label className="block text-[10px] font-black text-brand-gold/60 uppercase tracking-widest ml-1">CNIC Number</label>
                      <input type="text" placeholder="42201-xxxxxxx-x" className="w-full bg-black/40 border border-brand-gold/20 rounded-2xl p-4 text-white font-bold focus:border-brand-gold/50 outline-none transition-all" />
                    </div>
                    <div className="space-y-2">
                      <label className="block text-[10px] font-black text-brand-gold/60 uppercase tracking-widest ml-1">Mobile Number</label>
                      <input type="tel" placeholder="03xx-xxxxxxx" className="w-full bg-black/40 border border-brand-gold/20 rounded-2xl p-4 text-white font-bold focus:border-brand-gold/50 outline-none transition-all" />
                    </div>
                  </div>
                  <div className="mt-8 flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-yellow-500 animate-pulse" />
                    <span className="text-[10px] font-black text-yellow-500 uppercase tracking-widest">Awaiting Verification Data</span>
                  </div>
                </div>
              </section>

              {/* Bio */}
              <section>
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                  <h3 className="text-lg sm:text-xl font-bold text-white flex items-center gap-3">
                    <Sparkles className="w-5 h-5 text-brand-gold" />
                    <span className="uppercase tracking-widest text-sm">Professional Narrative</span>
                  </h3>
                  <div className="flex gap-3">
                    <button
                      onClick={() => setShowWizard(true)}
                      className="flex items-center gap-2 text-[10px] font-black text-black bg-brand-gold px-5 py-2.5 rounded-full transition-all hover:scale-105 uppercase tracking-widest"
                    >
                      <Wand2 className="w-3.5 h-3.5" />
                      Magic Build
                    </button>
                    <button
                      onClick={handleAIEnhance}
                      disabled={isEnhancing || !profile.category}
                      className="flex items-center gap-2 text-[10px] font-black text-white bg-white/5 hover:bg-white/10 px-5 py-2.5 rounded-full transition-all hover:scale-105 border border-white/10 disabled:opacity-50 uppercase tracking-widest"
                    >
                      <Sparkles className={`w-3.5 h-3.5 ${isEnhancing ? 'animate-spin' : ''}`} />
                      {isEnhancing ? 'Enhancing...' : 'AI Refine'}
                    </button>
                  </div>
                </div>
                <textarea
                  value={profile.bio}
                  onChange={(e) => setProfile(prev => ({ ...prev, bio: e.target.value }))}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl p-6 text-white font-medium focus:border-brand-gold/50 focus:ring-1 focus:ring-brand-gold/50 transition-all outline-none min-h-[160px] leading-relaxed"
                  placeholder="Articulate your journey, methodology, and unique artistic fingerprint..."
                />
              </section>

              {/* Skills */}
              <section>
                <h3 className="text-lg sm:text-xl font-bold text-white mb-6 flex items-center gap-3">
                  <Award className="w-5 h-5 text-brand-gold" />
                  <span className="uppercase tracking-widest text-sm">Skill Matrix</span>
                </h3>
                <div className="space-y-6">
                  <div className="flex flex-col sm:flex-row gap-3">
                    <input
                      type="text"
                      value={newSkill}
                      onChange={(e) => setNewSkill(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addSkill())}
                      className="flex-1 bg-white/5 border border-white/10 rounded-2xl p-4 text-white font-bold focus:border-brand-gold/50 outline-none transition-all"
                      placeholder="Inject skill into database..."
                      list="common-skills"
                    />
                    <datalist id="common-skills">
                      {COMMON_SKILLS.map(skill => (
                        <option key={skill} value={skill} />
                      ))}
                    </datalist>
                    <button onClick={addSkill} className="bg-white text-black px-8 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-brand-gold transition-all">
                      Add Capability
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {profile.skills.map(skill => (
                      <span
                        key={skill}
                        className="px-4 py-2 bg-white/5 border border-white/10 text-white rounded-xl font-bold flex items-center gap-3 text-xs"
                      >
                        <span className="truncate">{skill}</span>
                        <button onClick={() => removeSkill(skill)} className="text-gray-500 hover:text-white transition-colors">
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </span>
                    ))}
                  </div>
                </div>
              </section>

              {/* Portfolio Media */}
              <section className="bg-black/40 border border-white/5 rounded-3xl p-6 sm:p-8">
                <PortfolioMediaCenter
                  images={profile.portfolio_images}
                  onImagesChange={(newImages) => setProfile(prev => ({ ...prev, portfolio_images: newImages }))}
                />
              </section>

              {/* Showreel */}
              <section>
                <h3 className="text-lg sm:text-xl font-bold text-white mb-6 flex items-center gap-3">
                  <Play className="w-5 h-5 text-brand-gold" />
                  <span className="uppercase tracking-widest text-sm">Motion Assets</span>
                </h3>
                <div className="space-y-6">
                  <div className="flex flex-col sm:flex-row gap-3">
                    <input
                      type="url"
                      value={newVideoLink}
                      onChange={(e) => setNewVideoLink(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addVideoLink())}
                      className="flex-1 bg-white/5 border border-white/10 rounded-2xl p-4 text-white font-bold focus:border-brand-gold/50 outline-none transition-all"
                      placeholder="Source link (YouTube/Vimeo)..."
                    />
                    <button onClick={addVideoLink} className="bg-white text-black px-8 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-brand-gold transition-all">
                      Append Video
                    </button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {profile.video_links?.map((link, index) => (
                      <div key={index} className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/10 group">
                        <div className="flex items-center gap-4 truncate">
                          <div className="w-10 h-10 rounded-xl bg-record-red/10 flex items-center justify-center flex-shrink-0">
                            <Play className="w-5 h-5 text-record-red" />
                          </div>
                          <span className="text-gray-400 text-xs truncate font-medium">{link}</span>
                        </div>
                        <button onClick={() => removeVideoLink(index)} className="p-2 text-gray-600 hover:text-white transition-colors">
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* Social Hub */}
              <section>
                <h3 className="text-lg sm:text-xl font-bold text-white mb-6 flex items-center gap-3">
                  <Globe className="w-5 h-5 text-brand-gold" />
                  <span className="uppercase tracking-widest text-sm">Network Links</span>
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">Instagram</label>
                    <input
                      type="url"
                      value={profile.social_links?.instagram || ''}
                      onChange={(e) => setProfile(prev => ({
                        ...prev,
                        social_links: { ...prev.social_links, instagram: e.target.value }
                      }))}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white font-bold focus:border-brand-gold/50 outline-none transition-all"
                      placeholder="Handle or URL"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">Website</label>
                    <input
                      type="url"
                      value={profile.social_links?.website || ''}
                      onChange={(e) => setProfile(prev => ({
                        ...prev,
                        social_links: { ...prev.social_links, website: e.target.value }
                      }))}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white font-bold focus:border-brand-gold/50 outline-none transition-all"
                      placeholder="Personal domain"
                    />
                  </div>
                </div>
              </section>

              {/* Status */}
              <section>
                <label className="flex items-center justify-between p-6 bg-white/5 rounded-3xl border border-white/10 cursor-pointer hover:bg-white/[0.07] transition-all group">
                  <div className="flex items-center gap-4">
                    <div className={`w-3 h-3 rounded-full ${profile.available ? 'bg-tv-green animate-pulse' : 'bg-gray-600'}`} />
                    <div>
                      <span className="text-white font-bold block uppercase tracking-widest text-xs">Active Network Availability</span>
                      <p className="text-[10px] text-gray-500 mt-1 uppercase font-medium">Allow nodes to transmit booking requests</p>
                    </div>
                  </div>
                  <div className="relative">
                    <input
                      type="checkbox"
                      checked={profile.available}
                      onChange={(e) => setProfile(prev => ({ ...prev, available: e.target.checked }))}
                      className="sr-only"
                    />
                    <div className={`w-14 h-8 rounded-full transition-colors duration-300 ${profile.available ? 'bg-brand-gold' : 'bg-zinc-800'}`}>
                      <div className={`w-6 h-6 bg-white rounded-full absolute top-1 transition-transform duration-300 ${profile.available ? 'translate-x-7' : 'translate-x-1'}`} />
                    </div>
                  </div>
                </label>
              </section>
            </div>

            {/* Actions - Sticky */}
            <div className="sticky bottom-0 bg-zinc-900 pt-8 mt-16 border-t border-white/5 -mx-6 sm:-mx-8 md:-mx-10 lg:-mx-12 px-6 sm:px-8 md:px-10 lg:px-12 flex flex-col sm:flex-row gap-4 pb-4">
              <button
                onClick={onClose}
                className="flex-1 px-8 py-5 border border-white/10 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 hover:text-white hover:bg-white/5 transition-all"
                disabled={loading}
              >
                Discard Changes
              </button>
              <button
                onClick={handleSave}
                className="flex-1 px-8 py-5 bg-white text-black rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] hover:bg-brand-gold transition-all shadow-xl shadow-white/5 flex items-center justify-center gap-3"
                disabled={loading || !profile.category}
              >
                <Save className="w-4 h-4" />
                {loading ? 'Committing...' : 'Commit Configuration'}
              </button>
            </div>
          </div>
        </div>
      </div>

      {showWizard && (
        <ProfileBuilderWizard
          onClose={() => setShowWizard(false)}
          onComplete={handleWizardComplete}
          initialCategory={profile.category}
        />
      )}
    </div>
  );
}
