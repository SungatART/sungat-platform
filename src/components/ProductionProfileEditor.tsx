import { useState, useEffect } from 'react';
import {
  Building2, Camera, Plus, X, Save, Image as ImageIcon,
  Award, Briefcase, MapPin, Film
} from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../contexts/ToastContext';
import { Spotlight } from './Spotlight';

interface ProductionProfile {
  id?: string;
  company_name: string;
  description: string;
  services_offered: string[];
  past_projects: Array<{ name: string; year: string; role: string; description?: string }>;
  website: string;
  address: string;
  city: string;
  phone: string;
  email: string;
  logo_url: string;
  images: string[];
  team_size: number | null;
  established_year: number | null;
  specializations: string[];
  awards: Array<{ title: string; year: string; organization: string }>;
  verified: boolean;
}

const PRODUCTION_SERVICES = [
  'Film Production', 'TV Production', 'Commercial Production',
  'Documentary Production', 'Music Video Production', 'Corporate Videos',
  'Event Coverage', 'Animation', 'Post-Production', 'Editing',
  'Color Grading', 'Sound Design', 'VFX', 'Motion Graphics',
  'Cinematography', 'Direction', 'Scriptwriting', 'Casting'
];

const SPECIALIZATIONS = [
  'Drama', 'Comedy', 'Action', 'Thriller', 'Horror', 'Romance',
  'Documentary', 'Reality TV', 'Talk Shows', 'News', 'Sports',
  'Fashion', 'Food', 'Travel', 'Technology', 'Education'
];

export function ProductionProfileEditor({ onClose, onSave }: { onClose: () => void; onSave: () => void }) {
  const { user } = useAuth();
  const { showSuccess, showError } = useToast();
  const [loading, setLoading] = useState(false);
  const [profile, setProfile] = useState<ProductionProfile>({
    company_name: '',
    description: '',
    services_offered: [],
    past_projects: [],
    website: '',
    address: '',
    city: '',
    phone: '',
    email: '',
    logo_url: '',
    images: [],
    team_size: null,
    established_year: null,
    specializations: [],
    awards: [],
    verified: false
  });
  const [newProject, setNewProject] = useState({ name: '', year: '', role: '', description: '' });
  // const [newAward, setNewAward] = useState({ title: '', year: '', organization: '' }); // Unused
  // const [imageUploadProgress, setImageUploadProgress] = useState(0); // Unused

  useEffect(() => {
    const fetchProfile = async () => {
      if (!user) return;

      const { data, error } = await supabase
        .from('production_houses')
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
      const productionData = {
        ...profile,
        user_id: user.id,
      };

      const { error } = await supabase
        .from('production_houses')
        .upsert(productionData);

      if (error) throw error;

      showSuccess('Production profile synchronized successfully');
      onSave();
      onClose();
    } catch (error) {
      console.error('Error saving production:', error);
      showError('Failed to synchronize production data');
    } finally {
      setLoading(false);
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>, type: 'logo' | 'gallery') => {
    const files = e.target.files;
    if (!files || !user) return;

    setLoading(true);
    const uploadedUrls: string[] = [];

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const fileExt = file.name.split('.').pop();
      const fileName = `productions/${user.id}/${type}/${Math.random()}.${fileExt}`;

      // setImageUploadProgress(((i + 1) / files.length) * 100);

      const { error } = await supabase.storage
        .from('productions')
        .upload(fileName, file);

      if (error) {
        console.error('Upload error:', error);
        showError(`Upload failed: ${error.message}`);
        continue;
      }

      const { data: { publicUrl } } = supabase.storage
        .from('productions')
        .getPublicUrl(fileName);

      uploadedUrls.push(publicUrl);
    }

    if (type === 'logo' && uploadedUrls.length > 0) {
      setProfile(prev => ({ ...prev, logo_url: uploadedUrls[0] }));
      showSuccess('Company logo updated');
    } else {
      setProfile(prev => ({
        ...prev,
        images: [...prev.images, ...uploadedUrls]
      }));
      showSuccess(`${uploadedUrls.length} assets added to gallery`);
    }
    // setImageUploadProgress(0);
    setLoading(false);
  };

  const removeImage = (index: number) => {
    setProfile(prev => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index)
    }));
  };

  const toggleService = (service: string) => {
    setProfile(prev => ({
      ...prev,
      services_offered: prev.services_offered.includes(service)
        ? prev.services_offered.filter(s => s !== service)
        : [...prev.services_offered, service]
    }));
  };

  const toggleSpecialization = (spec: string) => {
    setProfile(prev => ({
      ...prev,
      specializations: prev.specializations.includes(spec)
        ? prev.specializations.filter(s => s !== spec)
        : [...prev.specializations, spec]
    }));
  };

  const addProject = () => {
    if (newProject.name && newProject.year && newProject.role) {
      setProfile(prev => ({
        ...prev,
        past_projects: [...prev.past_projects, newProject]
      }));
      setNewProject({ name: '', year: '', role: '', description: '' });
      showSuccess('Project added to portfolio');
    }
  };

  const removeProject = (index: number) => {
    setProfile(prev => ({
      ...prev,
      past_projects: prev.past_projects.filter((_, i) => i !== index)
    }));
  };

  /* Unused award functions
  const addAward = () => {
    if (newAward.title && newAward.year && newAward.organization) {
      setProfile(prev => ({
        ...prev,
        awards: [...prev.awards, newAward]
      }));
      setNewAward({ title: '', year: '', organization: '' });
      showSuccess('Achievement noted');
    }
  };

  const removeAward = (index: number) => {
    setProfile(prev => ({
      ...prev,
      awards: prev.awards.filter((_, i) => i !== index)
    }));
  };
  */

  return (
    <div className="fixed inset-0 bg-black/95 backdrop-blur-md z-[60] flex items-start justify-center overflow-y-auto font-body">
      <div className="w-full min-h-screen flex items-center justify-center p-2 sm:p-4 md:p-6">
        <div className="bg-zinc-900 border border-white/5 rounded-[2.5rem] w-full max-w-6xl my-4 sm:my-8 animate-scale-in shadow-2xl relative overflow-hidden">
          <Spotlight className="-top-40 right-0" fill="white" />

          <div className="p-6 sm:p-8 md:p-10 lg:p-12 max-h-[90vh] overflow-y-auto relative z-10">
            {/* Header - Sticky */}
            <div className="sticky top-0 bg-zinc-900/80 backdrop-blur-md z-20 pb-6 mb-8 border-b border-white/5 -mx-6 sm:-mx-8 md:-mx-10 lg:-mx-12 px-6 sm:px-8 md:px-10 lg:px-12">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-8 h-px bg-brand-gold/50" />
                    <span className="text-[10px] font-black text-brand-gold uppercase tracking-[0.4em]">Substructure Setup</span>
                  </div>
                  <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight text-glow">Production Studio</h2>
                  <p className="text-sm sm:text-base text-gray-500 mt-2 font-medium">Define your house's operational capabilities</p>
                </div>
                <button
                  onClick={onClose}
                  className="p-3 bg-white/5 hover:bg-white/10 rounded-2xl transition-all border border-white/5"
                  aria-label="Close"
                >
                  <X className="w-6 h-6 text-white" />
                </button>
              </div>
            </div>

            <div className="space-y-12 sm:space-y-16">
              {/* Basic Information */}
              <section>
                <h3 className="text-lg sm:text-xl font-bold text-white mb-6 flex items-center gap-3">
                  <Building2 className="w-5 h-5 text-brand-gold" />
                  <span className="uppercase tracking-widest text-sm">Entity Details</span>
                </h3>
                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">Company Name *</label>
                    <input
                      type="text"
                      value={profile.company_name}
                      onChange={(e) => setProfile(prev => ({ ...prev, company_name: e.target.value }))}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white font-bold focus:border-brand-gold/50 outline-none transition-all"
                      placeholder="e.g., Red Dot Studios"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">Established Year</label>
                      <input
                        type="number"
                        value={profile.established_year || ''}
                        onChange={(e) => setProfile(prev => ({ ...prev, established_year: parseInt(e.target.value) || null }))}
                        className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white font-bold focus:border-brand-gold/50 outline-none transition-all"
                        min="1900"
                        max={new Date().getFullYear()}
                        placeholder="20XX"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">Team Size</label>
                      <input
                        type="number"
                        value={profile.team_size || ''}
                        onChange={(e) => setProfile(prev => ({ ...prev, team_size: parseInt(e.target.value) || null }))}
                        className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white font-bold focus:border-brand-gold/50 outline-none transition-all"
                        placeholder="Number of personnel"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">Corporate Narrative</label>
                    <textarea
                      value={profile.description}
                      onChange={(e) => setProfile(prev => ({ ...prev, description: e.target.value }))}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl p-6 text-white font-medium focus:border-brand-gold/50 outline-none transition-all min-h-[160px] leading-relaxed"
                      placeholder="Articulate your studio's vision, philosophy, and creative trajectory..."
                    />
                  </div>
                </div>
              </section>

              {/* Logo Upload */}
              <section>
                <h3 className="text-lg sm:text-xl font-bold text-white mb-6 flex items-center gap-3">
                  <ImageIcon className="w-5 h-5 text-brand-gold" />
                  <span className="uppercase tracking-widest text-sm">Visual Identity</span>
                </h3>
                <div className="flex flex-col sm:flex-row items-center gap-8 bg-white/5 border border-white/10 p-8 rounded-[2.5rem]">
                  <div className="relative group">
                    {profile.logo_url ? (
                      <img
                        src={profile.logo_url}
                        alt="Company Logo"
                        loading="lazy"
                        className="w-32 h-32 object-contain rounded-2xl border border-white/10 bg-black/40"
                      />
                    ) : (
                      <div className="w-32 h-32 rounded-2xl border border-white/10 bg-black/40 flex items-center justify-center">
                        <Building2 className="w-12 h-12 text-white/10" />
                      </div>
                    )}
                  </div>
                  <div className="flex-1 text-center sm:text-left">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleImageUpload(e, 'logo')}
                      className="hidden"
                      id="logo-upload"
                    />
                    <label htmlFor="logo-upload" className="inline-flex items-center gap-3 bg-white text-black px-8 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-brand-gold transition-all cursor-pointer">
                      <Camera className="w-4 h-4" />
                      Update Mark
                    </label>
                    <p className="text-[10px] text-gray-500 mt-4 uppercase font-black tracking-widest">SVG, PNG, JPG (MIN 500PX SQ)</p>
                  </div>
                </div>
              </section>

              {/* Services Offered */}
              <section>
                <h3 className="text-lg sm:text-xl font-bold text-white mb-6 flex items-center gap-3">
                  <Briefcase className="w-5 h-5 text-brand-gold" />
                  <span className="uppercase tracking-widest text-sm">Service Protocols</span>
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                  {PRODUCTION_SERVICES.map(service => (
                    <button
                      key={service}
                      onClick={() => toggleService(service)}
                      className={`p-4 rounded-2xl font-bold text-[10px] uppercase tracking-widest transition-all border ${profile.services_offered.includes(service)
                        ? 'bg-brand-gold text-black border-brand-gold shadow-lg shadow-brand-gold/20'
                        : 'bg-white/5 text-gray-400 border-white/5 hover:border-white/20 hover:text-white'
                        }`}
                    >
                      {service}
                    </button>
                  ))}
                </div>
              </section>

              {/* Specializations */}
              <section>
                <h3 className="text-lg sm:text-xl font-bold text-white mb-6 flex items-center gap-3">
                  <Film className="w-5 h-5 text-brand-gold" />
                  <span className="uppercase tracking-widest text-sm">Creative Specializations</span>
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
                  {SPECIALIZATIONS.map(spec => (
                    <button
                      key={spec}
                      onClick={() => toggleSpecialization(spec)}
                      className={`p-4 rounded-2xl font-bold text-[10px] uppercase tracking-widest transition-all border ${profile.specializations.includes(spec)
                        ? 'bg-white text-white border-white'
                        : 'bg-white/5 text-gray-500 border-white/5 hover:border-white/20 hover:text-white'
                        }`}
                    >
                      {spec}
                    </button>
                  ))}
                </div>
              </section>

              {/* Past Projects */}
              <section>
                <h3 className="text-lg sm:text-xl font-bold text-white mb-6 flex items-center gap-3">
                  <Award className="w-5 h-5 text-brand-gold" />
                  <span className="uppercase tracking-widest text-sm">Portfolio Repository</span>
                </h3>
                <div className="space-y-6">
                  <div className="bg-white/5 border border-white/10 p-6 rounded-[2rem] space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <input
                        type="text"
                        value={newProject.name}
                        onChange={(e) => setNewProject(prev => ({ ...prev, name: e.target.value }))}
                        className="bg-black/40 border border-white/10 rounded-2xl p-4 text-white font-bold outline-none focus:border-brand-gold/50 transition-all text-sm"
                        placeholder="Project Name"
                      />
                      <input
                        type="text"
                        value={newProject.year}
                        onChange={(e) => setNewProject(prev => ({ ...prev, year: e.target.value }))}
                        className="bg-black/40 border border-white/10 rounded-2xl p-4 text-white font-bold outline-none focus:border-brand-gold/50 transition-all text-sm"
                        placeholder="Completion Year"
                      />
                      <input
                        type="text"
                        value={newProject.role}
                        onChange={(e) => setNewProject(prev => ({ ...prev, role: e.target.value }))}
                        className="bg-black/40 border border-white/10 rounded-2xl p-4 text-white font-bold outline-none focus:border-brand-gold/50 transition-all text-sm"
                        placeholder="House Role"
                      />
                      <input
                        type="text"
                        value={newProject.description}
                        onChange={(e) => setNewProject(prev => ({ ...prev, description: e.target.value }))}
                        className="bg-black/40 border border-white/10 rounded-2xl p-4 text-white font-bold outline-none focus:border-brand-gold/50 transition-all text-sm"
                        placeholder="System Metadata"
                      />
                    </div>
                    <button onClick={addProject} className="w-full bg-white text-black py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-brand-gold transition-all flex items-center justify-center gap-3">
                      <Plus className="w-4 h-4" />
                      Archive Project
                    </button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {profile.past_projects.map((project, index) => (
                      <div key={index} className="bg-white/5 border border-white/10 p-6 rounded-2xl flex items-start justify-between gap-4 group hover:bg-white/[0.07] transition-all">
                        <div className="min-w-0">
                          <h4 className="font-bold text-white text-base truncate">{project.name}</h4>
                          <p className="text-[10px] text-brand-gold font-black uppercase tracking-widest mt-1 italic">{project.year} • {project.role}</p>
                          {project.description && (
                            <p className="text-xs text-gray-500 mt-3 line-clamp-2 leading-relaxed">{project.description}</p>
                          )}
                        </div>
                        <button
                          onClick={() => removeProject(index)}
                          className="p-2 bg-white/5 rounded-xl text-gray-600 hover:text-record-red hover:bg-record-red/10 transition-all"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* Work Gallery */}
              <section>
                <h3 className="text-lg sm:text-xl font-bold text-white mb-6 flex items-center gap-3">
                  <ImageIcon className="w-5 h-5 text-brand-gold" />
                  <span className="uppercase tracking-widest text-sm">Visual Archive</span>
                </h3>
                <div className="space-y-6">
                  <div className="border border-dashed border-white/10 bg-white/5 rounded-[2.5rem] p-12 text-center hover:border-brand-gold/50 transition-all group">
                    <input
                      type="file"
                      multiple
                      accept="image/*"
                      onChange={(e) => handleImageUpload(e, 'gallery')}
                      className="hidden"
                      id="gallery-upload"
                    />
                    <label htmlFor="gallery-upload" className="cursor-pointer">
                      <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                        <ImageIcon className="w-8 h-8 text-gray-500" />
                      </div>
                      <p className="text-white font-bold text-sm tracking-tight">Upload High-Res Assets</p>
                      <p className="text-[10px] text-gray-600 mt-2 uppercase font-black tracking-widest">Stills, Moodboards, Behind the Scenes</p>
                    </label>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                    {profile.images.map((url, index) => (
                      <div key={index} className="relative group aspect-square">
                        <img
                          src={url}
                          alt={`Agency work ${index + 1}`}
                          loading="lazy"
                          className="w-full h-full object-cover rounded-2xl border border-white/10 group-hover:border-brand-gold/50 transition-all"
                        />
                        <button
                          onClick={() => removeImage(index)}
                          className="absolute top-3 right-3 p-2 bg-black/80 text-white rounded-xl opacity-0 group-hover:opacity-100 transition-opacity border border-white/10"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* Contact Information */}
              <section>
                <h3 className="text-lg sm:text-xl font-bold text-white mb-6 flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-brand-gold" />
                  <span className="uppercase tracking-widest text-sm">Signal Base</span>
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">HQ City</label>
                    <input
                      type="text"
                      value={profile.city}
                      onChange={(e) => setProfile(prev => ({ ...prev, city: e.target.value }))}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white font-bold outline-none focus:border-brand-gold/50 transition-all text-sm"
                      placeholder="e.g., Karachi"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">Office Address</label>
                    <input
                      type="text"
                      value={profile.address}
                      onChange={(e) => setProfile(prev => ({ ...prev, address: e.target.value }))}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white font-bold outline-none focus:border-brand-gold/50 transition-all text-sm"
                      placeholder="Studio Location"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">Direct Line</label>
                    <input
                      type="tel"
                      value={profile.phone}
                      onChange={(e) => setProfile(prev => ({ ...prev, phone: e.target.value }))}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white font-bold outline-none focus:border-brand-gold/50 transition-all text-sm"
                      placeholder="+92 XXX XXXXXXX"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">Official Email</label>
                    <input
                      type="email"
                      value={profile.email}
                      onChange={(e) => setProfile(prev => ({ ...prev, email: e.target.value }))}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white font-bold outline-none focus:border-brand-gold/50 transition-all text-sm"
                      placeholder="transmission@studio.com"
                    />
                  </div>
                  <div className="sm:col-span-2 space-y-2">
                    <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">Web Domain</label>
                    <input
                      type="url"
                      value={profile.website}
                      onChange={(e) => setProfile(prev => ({ ...prev, website: e.target.value }))}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white font-bold outline-none focus:border-brand-gold/50 transition-all text-sm"
                      placeholder="https://studio.com"
                    />
                  </div>
                </div>
              </section>
            </div>

            {/* Actions - Sticky */}
            <div className="sticky bottom-0 bg-zinc-900 pt-8 mt-16 border-t border-white/5 -mx-6 sm:-mx-8 md:-mx-10 lg:-mx-12 px-6 sm:px-8 md:px-10 lg:px-12 flex flex-col sm:flex-row gap-4 pb-4">
              <button
                onClick={onClose}
                className="flex-1 px-8 py-5 border border-white/10 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 hover:text-white hover:bg-white/5 transition-all"
                disabled={loading}
              >
                Abort Sync
              </button>
              <button
                onClick={handleSave}
                className="flex-1 px-8 py-5 bg-white text-black rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] hover:bg-brand-gold transition-all shadow-xl shadow-white/5 flex items-center justify-center gap-3"
                disabled={loading || !profile.company_name}
              >
                <Save className="w-4 h-4" />
                {loading ? 'Synchronizing...' : 'Finalize Calibration'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
