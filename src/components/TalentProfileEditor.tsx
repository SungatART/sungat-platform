import { useState, useEffect } from 'react';
import {
  User, Camera, Plus, X, Save, Image as ImageIcon,
  Award, Briefcase, Languages, Globe, Sparkles, Shield, Play
} from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { enhanceBio } from '../lib/ai';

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

const COMMON_LANGUAGES = [
  'Urdu', 'English', 'Punjabi', 'Sindhi', 'Pashto', 'Balochi', 'Hindi'
];

export function TalentProfileEditor({ onClose, onSave }: { onClose: () => void; onSave: () => void }) {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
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
  const [newLanguage, setNewLanguage] = useState('');
  const [newVideoLink, setNewVideoLink] = useState('');
  const [imageUploadProgress, setImageUploadProgress] = useState(0);
  const [isEnhancing, setIsEnhancing] = useState(false);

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
      console.error('Error saving profile:', error);
      alert('Failed to save profile. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || !user) return;

    setLoading(true);
    const uploadedUrls: string[] = [];

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const fileExt = file.name.split('.').pop();
      const fileName = `${user.id}/${Math.random()}.${fileExt}`;

      setImageUploadProgress(((i + 1) / files.length) * 100);

      const { error } = await supabase.storage
        .from('portfolio')
        .upload(fileName, file);

      if (error) {
        console.error('Upload error:', error);
        alert(`Upload failed: ${error.message}`);
        continue;
      }

      const { data: { publicUrl } } = supabase.storage
        .from('portfolio')
        .getPublicUrl(fileName);

      uploadedUrls.push(publicUrl);
    }

    setProfile(prev => ({
      ...prev,
      portfolio_images: [...prev.portfolio_images, ...uploadedUrls]
    }));
    setImageUploadProgress(0);
    setLoading(false);
  };

  const removeImage = (index: number) => {
    setProfile(prev => ({
      ...prev,
      portfolio_images: prev.portfolio_images.filter((_, i) => i !== index)
    }));
  };

  const addVideoLink = () => {
    if (newVideoLink && (newVideoLink.includes('youtube.com') || newVideoLink.includes('vimeo.com') || newVideoLink.includes('youtu.be'))) {
      setProfile(prev => ({
        ...prev,
        video_links: [...(prev.video_links || []), newVideoLink]
      }));
      setNewVideoLink('');
    }
  };

  const removeVideoLink = (index: number) => {
    setProfile(prev => ({
      ...prev,
      video_links: prev.video_links?.filter((_, i) => i !== index)
    }));
  };

  const addSkill = () => {
    if (newSkill && !profile.skills.includes(newSkill)) {
      setProfile(prev => ({
        ...prev,
        skills: [...prev.skills, newSkill]
      }));
      setNewSkill('');
    }
  };

  const removeSkill = (skill: string) => {
    setProfile(prev => ({
      ...prev,
      skills: prev.skills.filter(s => s !== skill)
    }));
  };

  const addLanguage = () => {
    if (newLanguage && !profile.languages.includes(newLanguage)) {
      setProfile(prev => ({
        ...prev,
        languages: [...prev.languages, newLanguage]
      }));
      setNewLanguage('');
    }
  };

  const removeLanguage = (lang: string) => {
    setProfile(prev => ({
      ...prev,
      languages: prev.languages.filter(l => l !== lang)
    }));
  };

  const handleAIEnhance = async () => {
    setIsEnhancing(true);
    try {
      const enhanced = await enhanceBio(profile.bio, profile.category, profile.skills);
      setProfile(prev => ({ ...prev, bio: enhanced }));
    } catch (error) {
      console.error('AI Error', error);
    } finally {
      setIsEnhancing(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-start justify-center overflow-y-auto font-montserrat">
      <div className="w-full min-h-screen flex items-center justify-center p-2 sm:p-4 md:p-6">
        <div className="bg-white rounded-2xl sm:rounded-3xl w-full max-w-6xl my-4 sm:my-8 animate-scale-in border-2 border-black shadow-brutal">
          <div className="p-4 sm:p-6 md:p-8 lg:p-10 max-h-[90vh] overflow-y-auto">
            {/* Header - Sticky on mobile */}
            <div className="sticky top-0 bg-white z-10 pb-4 sm:pb-6 mb-4 sm:mb-6 border-b-2 border-gray-200 -mx-4 sm:-mx-6 md:-mx-8 lg:-mx-10 px-4 sm:px-6 md:px-8 lg:px-10">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-black truncate">Talent Profile</h2>
                  <p className="text-sm sm:text-base text-gray-600 mt-1">Showcase your skills and portfolio</p>
                </div>
                <button
                  onClick={onClose}
                  className="flex-shrink-0 p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  aria-label="Close"
                >
                  <X className="w-5 h-5 sm:w-6 sm:h-6" />
                </button>
              </div>
            </div>

            <div className="space-y-6 sm:space-y-8">
              {/* Category Selection */}
              <section>
                <h3 className="text-lg sm:text-xl font-black text-black mb-3 sm:mb-4 flex items-center">
                  <User className="w-4 h-4 sm:w-5 sm:h-5 mr-2 flex-shrink-0" />
                  <span>Select Category *</span>
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2 sm:gap-3">
                  {TALENT_CATEGORIES.map(cat => (
                    <button
                      key={cat}
                      onClick={() => setProfile(prev => ({ ...prev, category: cat }))}
                      className={`p-3 sm:p-4 rounded-lg sm:rounded-xl font-semibold text-xs sm:text-sm transition-all border-2 ${profile.category === cat
                        ? 'bg-black text-white border-black shadow-brutal'
                        : 'bg-white text-black border-gray-200 hover:border-black'
                        }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </section>

              {/* Basic Information */}
              <section>
                <h3 className="text-lg sm:text-xl font-black text-black mb-3 sm:mb-4 flex items-center">
                  <Briefcase className="w-4 h-4 sm:w-5 sm:h-5 mr-2 flex-shrink-0" />
                  <span>Basic Information</span>
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                  <div>
                    <label className="block text-xs sm:text-sm font-bold text-black mb-2">Experience (Years)</label>
                    <input
                      type="number"
                      value={profile.experience_years}
                      onChange={(e) => setProfile(prev => ({ ...prev, experience_years: parseInt(e.target.value) || 0 }))}
                      className="input-modern text-sm sm:text-base"
                      min="0"
                      placeholder="0"
                    />
                  </div>
                  <div>
                    <label className="block text-xs sm:text-sm font-bold text-black mb-2">Age</label>
                    <input
                      type="number"
                      value={profile.age || ''}
                      onChange={(e) => setProfile(prev => ({ ...prev, age: parseInt(e.target.value) || null }))}
                      className="input-modern text-sm sm:text-base"
                      min="0"
                      placeholder="Optional"
                    />
                  </div>
                  <div className="sm:col-span-2 lg:col-span-1">
                    <label className="block text-xs sm:text-sm font-bold text-black mb-2">Daily Rate (PKR)</label>
                    <input
                      type="number"
                      value={profile.daily_rate || ''}
                      onChange={(e) => setProfile(prev => ({ ...prev, daily_rate: parseInt(e.target.value) || null }))}
                      className="input-modern text-sm sm:text-base"
                      min="0"
                      placeholder="Optional"
                    />
                  </div>
                </div>
              </section>

              {/* Verification & Trust */}
              <section>
                <h3 className="text-lg sm:text-xl font-black text-black mb-3 sm:mb-4 flex items-center">
                  <Shield className="w-4 h-4 sm:w-5 sm:h-5 mr-2 flex-shrink-0" />
                  <span>Identity Verification (Private)</span>
                </h3>
                <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 sm:p-5">
                  <p className="text-sm text-blue-800 mb-4">
                    Verified profiles get <strong>3x more bookings</strong>. Your CNIC and phone are never shared publicly.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                    <div>
                      <label className="block text-xs sm:text-sm font-bold text-black mb-2">CNIC Number</label>
                      <input type="text" placeholder="42201-xxxxxxx-x" className="input-modern bg-white text-sm" />
                    </div>
                    <div>
                      <label className="block text-xs sm:text-sm font-bold text-black mb-2">Mobile Number</label>
                      <input type="tel" placeholder="03xx-xxxxxxx" className="input-modern bg-white text-sm" />
                    </div>
                  </div>
                  <div className="mt-4 flex items-center gap-2">
                    <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Status:</span>
                    <span className="inline-flex items-center gap-1 px-2 py-1 rounded bg-yellow-100 text-yellow-800 text-xs font-bold">
                      Pending Verification
                    </span>
                  </div>
                </div>
              </section>

              {/* Bio */}
              <section>
                <div className="flex justify-between items-center mb-3 sm:mb-4">
                  <h3 className="text-lg sm:text-xl font-black text-black">Professional Bio</h3>
                  <button
                    onClick={handleAIEnhance}
                    disabled={isEnhancing || !profile.category}
                    className="flex items-center gap-2 text-xs sm:text-sm font-bold text-purple-600 hover:text-purple-700 bg-purple-50 px-3 py-1.5 rounded-full transition-all hover:bg-purple-100 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Sparkles className={`w-3 h-3 sm:w-4 sm:h-4 ${isEnhancing ? 'animate-spin' : ''}`} />
                    {isEnhancing ? 'Writing...' : 'Auto-Enhance w/ AI'}
                  </button>
                </div>
                <textarea
                  value={profile.bio}
                  onChange={(e) => setProfile(prev => ({ ...prev, bio: e.target.value }))}
                  className="input-modern min-h-[100px] sm:min-h-[120px] text-sm sm:text-base"
                  placeholder="Tell us about yourself, your experience, and what makes you unique..."
                />
              </section>

              {/* Skills */}
              <section>
                <h3 className="text-lg sm:text-xl font-black text-black mb-3 sm:mb-4 flex items-center">
                  <Award className="w-4 h-4 sm:w-5 sm:h-5 mr-2 flex-shrink-0" />
                  <span>Skills & Specializations</span>
                </h3>
                <div className="space-y-3 sm:space-y-4">
                  <div className="flex flex-col sm:flex-row gap-2">
                    <input
                      type="text"
                      value={newSkill}
                      onChange={(e) => setNewSkill(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addSkill())}
                      className="input-modern flex-1 text-sm sm:text-base"
                      placeholder="Type a skill and press Enter"
                      list="common-skills"
                    />
                    <datalist id="common-skills">
                      {COMMON_SKILLS.map(skill => (
                        <option key={skill} value={skill} />
                      ))}
                    </datalist>
                    <button onClick={addSkill} className="btn-primary whitespace-nowrap text-sm sm:text-base">
                      <Plus className="w-4 h-4 sm:w-5 sm:h-5 sm:mr-2" />
                      <span className="hidden sm:inline">Add</span>
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {profile.skills.map(skill => (
                      <span
                        key={skill}
                        className="px-3 sm:px-4 py-1.5 sm:py-2 bg-black text-white rounded-lg font-semibold flex items-center gap-2 text-xs sm:text-sm"
                      >
                        <span className="truncate max-w-[150px] sm:max-w-none">{skill}</span>
                        <button onClick={() => removeSkill(skill)} className="hover:text-gray-300 flex-shrink-0" aria-label={`Remove skill ${skill}`}>
                          <X className="w-3 h-3 sm:w-4 sm:h-4" />
                        </button>
                      </span>
                    ))}
                    {profile.skills.length === 0 && (
                      <p className="text-gray-500 text-xs sm:text-sm italic">No skills added yet</p>
                    )}
                  </div>
                </div>
              </section>

              {/* Languages */}
              <section>
                <h3 className="text-lg sm:text-xl font-black text-black mb-3 sm:mb-4 flex items-center">
                  <Languages className="w-4 h-4 sm:w-5 sm:h-5 mr-2 flex-shrink-0" />
                  <span>Languages</span>
                </h3>
                <div className="space-y-3 sm:space-y-4">
                  <div className="flex flex-col sm:flex-row gap-2">
                    <input
                      type="text"
                      value={newLanguage}
                      onChange={(e) => setNewLanguage(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addLanguage())}
                      className="input-modern flex-1 text-sm sm:text-base"
                      placeholder="Type a language and press Enter"
                      list="common-languages"
                    />
                    <datalist id="common-languages">
                      {COMMON_LANGUAGES.map(lang => (
                        <option key={lang} value={lang} />
                      ))}
                    </datalist>
                    <button onClick={addLanguage} className="btn-primary whitespace-nowrap text-sm sm:text-base">
                      <Plus className="w-4 h-4 sm:w-5 sm:h-5 sm:mr-2" />
                      <span className="hidden sm:inline">Add</span>
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {profile.languages.map(lang => (
                      <span
                        key={lang}
                        className="px-3 sm:px-4 py-1.5 sm:py-2 bg-gray-900 text-white rounded-lg font-semibold flex items-center gap-2 text-xs sm:text-sm"
                      >
                        <span className="truncate max-w-[150px] sm:max-w-none">{lang}</span>
                        <button onClick={() => removeLanguage(lang)} className="hover:text-gray-300 flex-shrink-0" aria-label={`Remove language ${lang}`}>
                          <X className="w-3 h-3 sm:w-4 sm:h-4" />
                        </button>
                      </span>
                    ))}
                    {profile.languages.length === 0 && (
                      <p className="text-gray-500 text-xs sm:text-sm italic">No languages added yet</p>
                    )}
                  </div>
                </div>
              </section>

              {/* Portfolio Images */}
              <section>
                <h3 className="text-lg sm:text-xl font-black text-black mb-3 sm:mb-4 flex items-center">
                  <ImageIcon className="w-4 h-4 sm:w-5 sm:h-5 mr-2 flex-shrink-0" />
                  <span>Portfolio Gallery</span>
                </h3>
                <div className="space-y-3 sm:space-y-4">
                  <div className="border-2 border-dashed border-gray-300 rounded-xl sm:rounded-2xl p-6 sm:p-8 text-center hover:border-black transition-colors">
                    <input
                      type="file"
                      multiple
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                      id="portfolio-upload"
                    />
                    <label htmlFor="portfolio-upload" className="cursor-pointer">
                      <Camera className="w-10 h-10 sm:w-12 sm:h-12 mx-auto text-gray-400 mb-3 sm:mb-4" />
                      <p className="text-gray-900 font-semibold text-sm sm:text-base">Click to upload images</p>
                      <p className="text-xs sm:text-sm text-gray-500 mt-1">PNG, JPG up to 10MB each</p>
                    </label>
                    {imageUploadProgress > 0 && (
                      <div className="mt-4">
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-black h-2 rounded-full transition-all"
                            style={{ width: `${imageUploadProgress}%` }}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-4">
                    {profile.portfolio_images.map((url, index) => (
                      <div key={index} className="relative group aspect-square">
                        <img
                          src={url}
                          alt={`Portfolio ${index + 1}`}
                          className="w-full h-full object-cover rounded-lg sm:rounded-xl border-2 border-gray-200 group-hover:border-black transition-colors"
                        />
                        <button
                          onClick={() => removeImage(index)}
                          className="absolute top-1 right-1 sm:top-2 sm:right-2 p-1 sm:p-1.5 bg-black text-white rounded-md sm:rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
                          aria-label="Remove image"
                        >
                          <X className="w-3 h-3 sm:w-4 sm:h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* Showreel / Videos */}
              <section>
                <h3 className="text-lg sm:text-xl font-black text-black mb-3 sm:mb-4 flex items-center">
                  <Play className="w-4 h-4 sm:w-5 sm:h-5 mr-2 flex-shrink-0" />
                  <span>Showreel & Videos</span>
                </h3>
                <div className="space-y-3 sm:space-y-4">
                  <div className="flex flex-col sm:flex-row gap-2">
                    <input
                      type="url"
                      value={newVideoLink}
                      onChange={(e) => setNewVideoLink(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addVideoLink())}
                      className="input-modern flex-1 text-sm sm:text-base"
                      placeholder="Paste YouTube or Vimeo link"
                    />
                    <button onClick={addVideoLink} className="btn-primary whitespace-nowrap text-sm sm:text-base">
                      <Plus className="w-4 h-4 sm:w-5 sm:h-5 sm:mr-2" />
                      <span className="hidden sm:inline">Add Video</span>
                    </button>
                  </div>
                  <div className="space-y-3">
                    {profile.video_links?.map((link, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl border border-gray-200">
                        <div className="flex items-center gap-3 truncate">
                          <Play className="w-5 h-5 text-red-600 flex-shrink-0" />
                          <a href={link} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline truncate text-sm">
                            {link}
                          </a>
                        </div>
                        <button onClick={() => removeVideoLink(index)} className="p-2 text-gray-400 hover:text-red-500 transition-colors" aria-label="Remove video link">
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                    {(!profile.video_links || profile.video_links.length === 0) && (
                      <p className="text-gray-500 text-xs sm:text-sm italic">No videos added yet</p>
                    )}
                  </div>
                </div>
              </section>

              {/* Social Links */}
              <section>
                <h3 className="text-lg sm:text-xl font-black text-black mb-3 sm:mb-4 flex items-center">
                  <Globe className="w-4 h-4 sm:w-5 sm:h-5 mr-2 flex-shrink-0" />
                  <span>Social Media & Links</span>
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <input
                    type="url"
                    value={profile.social_links?.instagram || ''}
                    onChange={(e) => setProfile(prev => ({
                      ...prev,
                      social_links: { ...prev.social_links, instagram: e.target.value }
                    }))}
                    className="input-modern text-sm sm:text-base"
                    placeholder="Instagram URL"
                  />
                  <input
                    type="url"
                    value={profile.social_links?.facebook || ''}
                    onChange={(e) => setProfile(prev => ({
                      ...prev,
                      social_links: { ...prev.social_links, facebook: e.target.value }
                    }))}
                    className="input-modern text-sm sm:text-base"
                    placeholder="Facebook URL"
                  />
                  <input
                    type="url"
                    value={profile.social_links?.youtube || ''}
                    onChange={(e) => setProfile(prev => ({
                      ...prev,
                      social_links: { ...prev.social_links, youtube: e.target.value }
                    }))}
                    className="input-modern text-sm sm:text-base"
                    placeholder="YouTube URL"
                  />
                  <input
                    type="url"
                    value={profile.social_links?.website || ''}
                    onChange={(e) => setProfile(prev => ({
                      ...prev,
                      social_links: { ...prev.social_links, website: e.target.value }
                    }))}
                    className="input-modern text-sm sm:text-base"
                    placeholder="Personal Website"
                  />
                </div>
              </section>

              {/* Availability */}
              <section>
                <label className="flex items-start sm:items-center space-x-3 cursor-pointer p-3 sm:p-4 bg-gray-100 rounded-lg sm:rounded-xl hover:bg-gray-200 transition-colors">
                  <div className="relative flex-shrink-0 mt-0.5 sm:mt-0">
                    <input
                      type="checkbox"
                      checked={profile.available}
                      onChange={(e) => setProfile(prev => ({ ...prev, available: e.target.checked }))}
                      className="sr-only"
                    />
                    <div className={`w-10 h-5 sm:w-12 sm:h-6 rounded-full transition-colors ${profile.available ? 'bg-black' : 'bg-gray-300'}`}>
                      <div className={`w-4 h-4 sm:w-5 sm:h-5 bg-white rounded-full shadow-md transform transition-transform ${profile.available ? 'translate-x-5 sm:translate-x-6' : 'translate-x-0.5'} mt-0.5`}></div>
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="text-black font-bold text-sm sm:text-base block">Available for bookings</span>
                    <p className="text-xs sm:text-sm text-gray-600">Toggle to show you're accepting projects</p>
                  </div>
                </label>
              </section>
            </div>

            {/* Actions - Sticky on mobile */}
            <div className="sticky bottom-0 bg-white pt-4 sm:pt-6 mt-6 sm:mt-8 border-t-2 border-gray-200 -mx-4 sm:-mx-6 md:-mx-8 lg:-mx-10 px-4 sm:px-6 md:px-8 lg:px-10">
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                <button
                  onClick={onClose}
                  className="btn-secondary flex-1 order-2 sm:order-1 text-sm sm:text-base py-2.5 sm:py-3"
                  disabled={loading}
                >
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  className="btn-primary flex-1 flex items-center justify-center gap-2 order-1 sm:order-2 text-sm sm:text-base py-2.5 sm:py-3"
                  disabled={loading || !profile.category}
                >
                  <Save className="w-4 h-4 sm:w-5 sm:h-5" />
                  {loading ? 'Saving...' : 'Save Profile'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
