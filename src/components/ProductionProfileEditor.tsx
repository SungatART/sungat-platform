import { useState, useEffect } from 'react';
import {
  Building2, Camera, Plus, X, Save, Image as ImageIcon,
  Award, Briefcase, MapPin, Film
} from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';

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
  const [newAward, setNewAward] = useState({ title: '', year: '', organization: '' });
  const [imageUploadProgress, setImageUploadProgress] = useState(0);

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

      onSave();
      onClose();
    } catch (error) {
      console.error('Error saving production:', error);
      alert('Failed to save production house. Please try again.');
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

      setImageUploadProgress(((i + 1) / files.length) * 100);

      const { error } = await supabase.storage
        .from('productions')
        .upload(fileName, file);

      if (error) {
        console.error('Upload error:', error);
        alert(`Upload failed: ${error.message}`);
        continue;
      }

      const { data: { publicUrl } } = supabase.storage
        .from('productions')
        .getPublicUrl(fileName);

      uploadedUrls.push(publicUrl);
    }

    if (type === 'logo' && uploadedUrls.length > 0) {
      setProfile(prev => ({ ...prev, logo_url: uploadedUrls[0] }));
    } else {
      setProfile(prev => ({
        ...prev,
        images: [...prev.images, ...uploadedUrls]
      }));
    }
    setImageUploadProgress(0);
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
    }
  };

  const removeProject = (index: number) => {
    setProfile(prev => ({
      ...prev,
      past_projects: prev.past_projects.filter((_, i) => i !== index)
    }));
  };

  const addAward = () => {
    if (newAward.title && newAward.year && newAward.organization) {
      setProfile(prev => ({
        ...prev,
        awards: [...prev.awards, newAward]
      }));
      setNewAward({ title: '', year: '', organization: '' });
    }
  };

  const removeAward = (index: number) => {
    setProfile(prev => ({
      ...prev,
      awards: prev.awards.filter((_, i) => i !== index)
    }));
  };

  return (
    <div className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-start justify-center overflow-y-auto font-montserrat">
      <div className="w-full min-h-screen flex items-center justify-center p-2 sm:p-4 md:p-6">
        <div className="bg-white rounded-2xl sm:rounded-3xl w-full max-w-6xl my-4 sm:my-8 animate-scale-in border-2 border-black shadow-brutal">
          <div className="p-4 sm:p-6 md:p-8 lg:p-10 max-h-[90vh] overflow-y-auto">
            {/* Header - Sticky */}
            <div className="sticky top-0 bg-white z-10 pb-4 sm:pb-6 mb-4 sm:mb-6 border-b-2 border-gray-200 -mx-4 sm:-mx-6 md:-mx-8 lg:-mx-10 px-4 sm:px-6 md:px-8 lg:px-10">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-black truncate">Production House</h2>
                  <p className="text-sm sm:text-base text-gray-600 mt-1">Showcase your capabilities and portfolio</p>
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
              {/* Company Information */}
              <section>
                <h3 className="text-lg sm:text-xl font-black text-black mb-3 sm:mb-4 flex items-center">
                  <Building2 className="w-4 h-4 sm:w-5 sm:h-5 mr-2 flex-shrink-0" />
                  <span>Company Information</span>
                </h3>
                <div className="space-y-3 sm:space-y-4">
                  <div>
                    <label className="block text-xs sm:text-sm font-bold text-black mb-2">Company Name *</label>
                    <input
                      type="text"
                      value={profile.company_name}
                      onChange={(e) => setProfile(prev => ({ ...prev, company_name: e.target.value }))}
                      className="input-modern text-sm sm:text-base"
                      placeholder="Your Production House Name"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                    <div>
                      <label className="block text-xs sm:text-sm font-bold text-black mb-2">Established Year</label>
                      <input
                        type="number"
                        value={profile.established_year || ''}
                        onChange={(e) => setProfile(prev => ({ ...prev, established_year: parseInt(e.target.value) || null }))}
                        className="input-modern text-sm sm:text-base"
                        min="1900"
                        max={new Date().getFullYear()}
                        placeholder="e.g., 2010"
                      />
                    </div>
                    <div>
                      <label className="block text-xs sm:text-sm font-bold text-black mb-2">Team Size</label>
                      <input
                        type="number"
                        value={profile.team_size || ''}
                        onChange={(e) => setProfile(prev => ({ ...prev, team_size: parseInt(e.target.value) || null }))}
                        className="input-modern text-sm sm:text-base"
                        min="1"
                        placeholder="Number of team members"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs sm:text-sm font-bold text-black mb-2">Company Description</label>
                    <textarea
                      value={profile.description}
                      onChange={(e) => setProfile(prev => ({ ...prev, description: e.target.value }))}
                      className="input-modern min-h-[100px] sm:min-h-[120px] text-sm sm:text-base"
                      placeholder="Tell us about your production house, your vision, and what sets you apart..."
                    />
                  </div>
                </div>
              </section>

              {/* Logo Upload */}
              <section>
                <h3 className="text-lg sm:text-xl font-black text-black mb-3 sm:mb-4 flex items-center">
                  <ImageIcon className="w-4 h-4 sm:w-5 sm:h-5 mr-2 flex-shrink-0" />
                  <span>Company Logo</span>
                </h3>
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6">
                  {profile.logo_url && (
                    <img
                      src={profile.logo_url}
                      alt="Company Logo"
                      className="w-24 h-24 sm:w-32 sm:h-32 object-contain rounded-xl border-2 border-gray-200"
                    />
                  )}
                  <div className="flex-1 w-full">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleImageUpload(e, 'logo')}
                      className="hidden"
                      id="logo-upload"
                    />
                    <label htmlFor="logo-upload" className="btn-secondary cursor-pointer inline-flex items-center gap-2 text-sm sm:text-base">
                      <Camera className="w-4 h-4 sm:w-5 sm:h-5" />
                      Upload Logo
                    </label>
                    <p className="text-xs sm:text-sm text-gray-500 mt-2">Recommended: Square image, at least 500x500px</p>
                  </div>
                </div>
              </section>

              {/* Services Offered */}
              <section>
                <h3 className="text-lg sm:text-xl font-black text-black mb-3 sm:mb-4 flex items-center">
                  <Briefcase className="w-4 h-4 sm:w-5 sm:h-5 mr-2 flex-shrink-0" />
                  <span>Services Offered</span>
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-3">
                  {PRODUCTION_SERVICES.map(service => (
                    <button
                      key={service}
                      onClick={() => toggleService(service)}
                      className={`p-2 sm:p-3 rounded-lg sm:rounded-xl font-semibold text-xs sm:text-sm transition-all border-2 ${profile.services_offered.includes(service)
                        ? 'bg-black text-white border-black shadow-brutal'
                        : 'bg-white text-black border-gray-200 hover:border-black'
                        }`}
                    >
                      {service}
                    </button>
                  ))}
                </div>
              </section>

              {/* Specializations */}
              <section>
                <h3 className="text-lg sm:text-xl font-black text-black mb-3 sm:mb-4 flex items-center">
                  <Film className="w-4 h-4 sm:w-5 sm:h-5 mr-2 flex-shrink-0" />
                  <span>Specializations</span>
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2 sm:gap-3">
                  {SPECIALIZATIONS.map(spec => (
                    <button
                      key={spec}
                      onClick={() => toggleSpecialization(spec)}
                      className={`p-2 sm:p-3 rounded-lg sm:rounded-xl font-semibold text-xs sm:text-sm transition-all border-2 ${profile.specializations.includes(spec)
                        ? 'bg-gray-900 text-white border-gray-900 shadow-brutal'
                        : 'bg-white text-black border-gray-200 hover:border-black'
                        }`}
                    >
                      {spec}
                    </button>
                  ))}
                </div>
              </section>

              {/* Past Projects */}
              <section>
                <h3 className="text-lg sm:text-xl font-black text-black mb-3 sm:mb-4 flex items-center">
                  <Award className="w-4 h-4 sm:w-5 sm:h-5 mr-2 flex-shrink-0" />
                  <span>Past Projects & Portfolio</span>
                </h3>
                <div className="space-y-3 sm:space-y-4">
                  <div className="card p-3 sm:p-4 bg-gray-50">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 mb-3">
                      <input
                        type="text"
                        value={newProject.name}
                        onChange={(e) => setNewProject(prev => ({ ...prev, name: e.target.value }))}
                        className="input-modern text-sm sm:text-base"
                        placeholder="Project Name"
                      />
                      <input
                        type="text"
                        value={newProject.year}
                        onChange={(e) => setNewProject(prev => ({ ...prev, year: e.target.value }))}
                        className="input-modern text-sm sm:text-base"
                        placeholder="Year (e.g., 2023)"
                      />
                      <input
                        type="text"
                        value={newProject.role}
                        onChange={(e) => setNewProject(prev => ({ ...prev, role: e.target.value }))}
                        className="input-modern text-sm sm:text-base"
                        placeholder="Your Role (e.g., Producer)"
                      />
                      <input
                        type="text"
                        value={newProject.description}
                        onChange={(e) => setNewProject(prev => ({ ...prev, description: e.target.value }))}
                        className="input-modern text-sm sm:text-base"
                        placeholder="Brief Description (optional)"
                      />
                    </div>
                    <button onClick={addProject} className="btn-primary w-full text-sm sm:text-base py-2 sm:py-3">
                      <Plus className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                      Add Project
                    </button>
                  </div>
                  <div className="space-y-2 sm:space-y-3">
                    {profile.past_projects.map((project, index) => (
                      <div key={index} className="card p-3 sm:p-4 flex items-start justify-between gap-3">
                        <div className="flex-1 min-w-0">
                          <h4 className="font-bold text-black text-sm sm:text-base truncate">{project.name}</h4>
                          <p className="text-xs sm:text-sm text-gray-600">{project.year} • {project.role}</p>
                          {project.description && (
                            <p className="text-xs sm:text-sm text-gray-500 mt-1 line-clamp-2">{project.description}</p>
                          )}
                        </div>
                        <button
                          onClick={() => removeProject(index)}
                          className="flex-shrink-0 p-1.5 sm:p-2 hover:bg-red-50 rounded-lg text-red-600 transition-colors"
                        >
                          <X className="w-4 h-4 sm:w-5 sm:h-5" />
                        </button>
                      </div>
                    ))}
                    {profile.past_projects.length === 0 && (
                      <p className="text-gray-500 text-xs sm:text-sm italic text-center py-4">No projects added yet</p>
                    )}
                  </div>
                </div>
              </section>

              {/* Awards & Recognition */}
              <section>
                <h3 className="text-lg sm:text-xl font-black text-black mb-3 sm:mb-4 flex items-center">
                  <Award className="w-4 h-4 sm:w-5 sm:h-5 mr-2 flex-shrink-0" />
                  <span>Awards & Recognition</span>
                </h3>
                <div className="space-y-3 sm:space-y-4">
                  <div className="card p-3 sm:p-4 bg-gray-50">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3 mb-3">
                      <input
                        type="text"
                        value={newAward.title}
                        onChange={(e) => setNewAward(prev => ({ ...prev, title: e.target.value }))}
                        className="input-modern text-sm sm:text-base"
                        placeholder="Award Title"
                      />
                      <input
                        type="text"
                        value={newAward.year}
                        onChange={(e) => setNewAward(prev => ({ ...prev, year: e.target.value }))}
                        className="input-modern text-sm sm:text-base"
                        placeholder="Year"
                      />
                      <input
                        type="text"
                        value={newAward.organization}
                        onChange={(e) => setNewAward(prev => ({ ...prev, organization: e.target.value }))}
                        className="input-modern text-sm sm:text-base sm:col-span-1"
                        placeholder="Organization"
                      />
                    </div>
                    <button onClick={addAward} className="btn-primary w-full text-sm sm:text-base py-2 sm:py-3">
                      <Plus className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                      Add Award
                    </button>
                  </div>
                  <div className="space-y-2 sm:space-y-3">
                    {profile.awards.map((award, index) => (
                      <div key={index} className="card p-3 sm:p-4 flex items-start justify-between gap-3 bg-gradient-to-r from-yellow-50 to-amber-50">
                        <div className="flex-1 min-w-0">
                          <h4 className="font-bold text-black flex items-center text-sm sm:text-base">
                            <Award className="w-3 h-3 sm:w-4 sm:h-4 mr-2 text-yellow-600 flex-shrink-0" />
                            <span className="truncate">{award.title}</span>
                          </h4>
                          <p className="text-xs sm:text-sm text-gray-600">{award.year} • {award.organization}</p>
                        </div>
                        <button
                          onClick={() => removeAward(index)}
                          className="flex-shrink-0 p-1.5 sm:p-2 hover:bg-red-50 rounded-lg text-red-600 transition-colors"
                        >
                          <X className="w-4 h-4 sm:w-5 sm:h-5" />
                        </button>
                      </div>
                    ))}
                    {profile.awards.length === 0 && (
                      <p className="text-gray-500 text-xs sm:text-sm italic text-center py-4">No awards added yet</p>
                    )}
                  </div>
                </div>
              </section>

              {/* Work Gallery */}
              <section>
                <h3 className="text-lg sm:text-xl font-black text-black mb-3 sm:mb-4 flex items-center">
                  <ImageIcon className="w-4 h-4 sm:w-5 sm:h-5 mr-2 flex-shrink-0" />
                  <span>Work Gallery</span>
                </h3>
                <div className="space-y-3 sm:space-y-4">
                  <div className="border-2 border-dashed border-gray-300 rounded-xl sm:rounded-2xl p-6 sm:p-8 text-center hover:border-black transition-colors">
                    <input
                      type="file"
                      multiple
                      accept="image/*"
                      onChange={(e) => handleImageUpload(e, 'gallery')}
                      className="hidden"
                      id="gallery-upload"
                    />
                    <label htmlFor="gallery-upload" className="cursor-pointer">
                      <Camera className="w-10 h-10 sm:w-12 sm:h-12 mx-auto text-gray-400 mb-3 sm:mb-4" />
                      <p className="text-gray-900 font-semibold text-sm sm:text-base">Upload project images</p>
                      <p className="text-xs sm:text-sm text-gray-500 mt-1">Showcase your best work</p>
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
                    {profile.images.map((url, index) => (
                      <div key={index} className="relative group aspect-square">
                        <img
                          src={url}
                          alt={`Work ${index + 1}`}
                          className="w-full h-full object-cover rounded-lg sm:rounded-xl border-2 border-gray-200 group-hover:border-black transition-colors"
                        />
                        <button
                          onClick={() => removeImage(index)}
                          className="absolute top-1 right-1 sm:top-2 sm:right-2 p-1 sm:p-1.5 bg-black text-white rounded-md sm:rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <X className="w-3 h-3 sm:w-4 sm:h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* Contact Information */}
              <section>
                <h3 className="text-lg sm:text-xl font-black text-black mb-3 sm:mb-4 flex items-center">
                  <MapPin className="w-4 h-4 sm:w-5 sm:h-5 mr-2 flex-shrink-0" />
                  <span>Contact Information</span>
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <input
                    type="text"
                    value={profile.city}
                    onChange={(e) => setProfile(prev => ({ ...prev, city: e.target.value }))}
                    className="input-modern text-sm sm:text-base"
                    placeholder="City"
                  />
                  <input
                    type="text"
                    value={profile.address}
                    onChange={(e) => setProfile(prev => ({ ...prev, address: e.target.value }))}
                    className="input-modern text-sm sm:text-base"
                    placeholder="Office Address"
                  />
                  <input
                    type="tel"
                    value={profile.phone}
                    onChange={(e) => setProfile(prev => ({ ...prev, phone: e.target.value }))}
                    className="input-modern text-sm sm:text-base"
                    placeholder="Phone Number"
                  />
                  <input
                    type="email"
                    value={profile.email}
                    onChange={(e) => setProfile(prev => ({ ...prev, email: e.target.value }))}
                    className="input-modern text-sm sm:text-base"
                    placeholder="Email Address"
                  />
                  <input
                    type="url"
                    value={profile.website}
                    onChange={(e) => setProfile(prev => ({ ...prev, website: e.target.value }))}
                    className="input-modern sm:col-span-2 text-sm sm:text-base"
                    placeholder="Website URL"
                  />
                </div>
              </section>
            </div>

            {/* Actions - Sticky */}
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
                  disabled={loading || !profile.company_name}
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
