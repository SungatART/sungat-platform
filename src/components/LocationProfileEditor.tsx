import { useState, useEffect } from 'react';
import {
  MapPin, Camera, X, Save, Image as ImageIcon,
  Home, DollarSign, Package, Car, Coffee
} from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../contexts/ToastContext';
import { Spotlight } from './Spotlight';

interface LocationProfile {
  id?: string;
  name: string;
  description: string;
  address: string;
  city: string;
  location_type: string;
  amenities: string[];
  capacity: number | null;
  hourly_rate: number | null;
  daily_rate: number | null;
  images: string[];
  available: boolean;
  contact_person: string;
  contact_phone: string;
  contact_email: string;
  parking_available: boolean;
  catering_available: boolean;
  equipment_available: string[];
  square_footage?: number;
  outdoor_space?: boolean;
}

const LOCATION_TYPES = [
  'Studio', 'Outdoor', 'Historical Building', 'Modern Office',
  'Residential', 'Restaurant/Cafe', 'Warehouse', 'Beach',
  'Mountain', 'Desert', 'Farm', 'Other'
];

const COMMON_AMENITIES = [
  'WiFi', 'Parking', 'Restrooms', 'Air Conditioning', 'Heating',
  'Green Room', 'Makeup Room', 'Changing Rooms', 'Kitchen',
  'Power Backup', 'Security', 'Wheelchair Accessible', 'Natural Light'
];

const EQUIPMENT_OPTIONS = [
  'Lighting Equipment', 'Sound Equipment', 'Cameras', 'Tripods',
  'Backdrops', 'Props', 'Furniture', 'Generators'
];

export function LocationProfileEditor({ onClose, onSave }: { onClose: () => void; onSave: () => void }) {
  const { user } = useAuth();
  const { showSuccess, showError } = useToast();
  const [loading, setLoading] = useState(false);
  const [profile, setProfile] = useState<LocationProfile>({
    name: '',
    description: '',
    address: '',
    city: '',
    location_type: '',
    amenities: [],
    capacity: null,
    hourly_rate: null,
    daily_rate: null,
    images: [],
    available: true,
    contact_person: '',
    contact_phone: '',
    contact_email: '',
    parking_available: false,
    catering_available: false,
    equipment_available: [],
    outdoor_space: false
  });
  // const [imageUploadProgress, setImageUploadProgress] = useState(0); // Unused

  useEffect(() => {
    const fetchProfile = async () => {
      if (!user) return;

      const { data, error } = await supabase
        .from('locations')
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
      const locationData = {
        ...profile,
        user_id: user.id,
      };

      const { error } = await supabase
        .from('locations')
        .upsert(locationData);

      if (error) throw error;

      showSuccess('Location node configured successfully');
      onSave();
      onClose();
    } catch (error) {
      console.error('Error saving location:', error);
      showError('Failed to synchronize location data');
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
      const fileName = `locations/${user.id}/${Math.random()}.${fileExt}`;

      // setImageUploadProgress(((i + 1) / files.length) * 100);

      const { error } = await supabase.storage
        .from('locations')
        .upload(fileName, file);

      if (error) {
        console.error('Upload error:', error);
        showError(`Asset transmission failed: ${error.message}`);
        continue;
      }

      const { data: { publicUrl } } = supabase.storage
        .from('locations')
        .getPublicUrl(fileName);

      uploadedUrls.push(publicUrl);
    }

    setProfile(prev => ({
      ...prev,
      images: [...prev.images, ...uploadedUrls]
    }));
    showSuccess(`${uploadedUrls.length} assets integrated into node`);
    // setImageUploadProgress(0);
    setLoading(false);
  };

  const removeImage = (index: number) => {
    setProfile(prev => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index)
    }));
  };

  const toggleAmenity = (amenity: string) => {
    setProfile(prev => ({
      ...prev,
      amenities: prev.amenities.includes(amenity)
        ? prev.amenities.filter(a => a !== amenity)
        : [...prev.amenities, amenity]
    }));
  };

  const toggleEquipment = (equipment: string) => {
    setProfile(prev => ({
      ...prev,
      equipment_available: prev.equipment_available.includes(equipment)
        ? prev.equipment_available.filter(e => e !== equipment)
        : [...prev.equipment_available, equipment]
    }));
  };

  return (
    <div className="fixed inset-0 bg-black/95 backdrop-blur-md z-[60] flex items-start justify-center overflow-y-auto font-body">
      <div className="w-full min-h-screen flex items-center justify-center p-2 sm:p-4 md:p-6">
        <div className="bg-zinc-900 border border-white/5 rounded-[2.5rem] w-full max-w-6xl my-4 sm:my-8 animate-scale-in shadow-2xl relative overflow-hidden">
          <Spotlight className="-top-40 left-0" fill="gray" />

          <div className="p-6 sm:p-8 md:p-10 lg:p-12 max-h-[90vh] overflow-y-auto relative z-10">
            {/* Header - Sticky */}
            <div className="sticky top-0 bg-zinc-900/80 backdrop-blur-md z-20 pb-6 mb-8 border-b border-white/5 -mx-6 sm:-mx-8 md:-mx-10 lg:-mx-12 px-6 sm:px-8 md:px-10 lg:px-12">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-8 h-px bg-brand-gold/50" />
                    <span className="text-[10px] font-black text-brand-gold uppercase tracking-[0.4em]">Location Configuration</span>
                  </div>
                  <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight text-glow">Spatial Asset</h2>
                  <p className="text-sm sm:text-base text-gray-500 mt-2 font-medium">Calibrate location parameters for the production network</p>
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
                  <Home className="w-5 h-5 text-brand-gold" />
                  <span className="uppercase tracking-widest text-sm">Spatial Identity</span>
                </h3>
                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">Location Name *</label>
                    <input
                      type="text"
                      value={profile.name}
                      onChange={(e) => setProfile(prev => ({ ...prev, name: e.target.value }))}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white font-bold focus:border-brand-gold/50 outline-none transition-all"
                      placeholder="e.g., Nexus Industrial Studio"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">Location Type *</label>
                      <select
                        value={profile.location_type}
                        onChange={(e) => setProfile(prev => ({ ...prev, location_type: e.target.value }))}
                        className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white font-bold focus:border-brand-gold/50 outline-none transition-all appearance-none cursor-pointer"
                      >
                        <option value="" className="bg-zinc-900">Select Domain Type</option>
                        {LOCATION_TYPES.map(type => (
                          <option key={type} value={type} className="bg-zinc-900">{type}</option>
                        ))}
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">City *</label>
                      <input
                        type="text"
                        value={profile.city}
                        onChange={(e) => setProfile(prev => ({ ...prev, city: e.target.value }))}
                        className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white font-bold focus:border-brand-gold/50 outline-none transition-all"
                        placeholder="e.g., Islamabad"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">Geospatial Address *</label>
                    <input
                      type="text"
                      value={profile.address}
                      onChange={(e) => setProfile(prev => ({ ...prev, address: e.target.value }))}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white font-bold focus:border-brand-gold/50 outline-none transition-all"
                      placeholder="Complete physical coordinates"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">Spatial Description</label>
                    <textarea
                      value={profile.description}
                      onChange={(e) => setProfile(prev => ({ ...prev, description: e.target.value }))}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl p-6 text-white font-medium focus:border-brand-gold/50 outline-none transition-all min-h-[160px] leading-relaxed"
                      placeholder="Describe the atmosphere, lighting, acoustics, and architectural nuances..."
                    />
                  </div>
                </div>
              </section>

              {/* Capacity & Pricing */}
              <section>
                <h3 className="text-lg sm:text-xl font-bold text-white mb-6 flex items-center gap-3">
                  <DollarSign className="w-5 h-5 text-brand-gold" />
                  <span className="uppercase tracking-widest text-sm">Operational Flux</span>
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div className="space-y-2">
                    <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">Max Capacity (Personnel)</label>
                    <input
                      type="number"
                      value={profile.capacity || ''}
                      onChange={(e) => setProfile(prev => ({ ...prev, capacity: parseInt(e.target.value) || null }))}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white font-bold focus:border-brand-gold/50 outline-none transition-all"
                      placeholder="0"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">Hourly Rate (PKR)</label>
                    <input
                      type="number"
                      value={profile.hourly_rate || ''}
                      onChange={(e) => setProfile(prev => ({ ...prev, hourly_rate: parseInt(e.target.value) || null }))}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white font-bold focus:border-brand-gold/50 outline-none transition-all"
                      placeholder="Optional"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">Daily Rate (PKR)</label>
                    <input
                      type="number"
                      value={profile.daily_rate || ''}
                      onChange={(e) => setProfile(prev => ({ ...prev, daily_rate: parseInt(e.target.value) || null }))}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white font-bold focus:border-brand-gold/50 outline-none transition-all"
                      placeholder="Optional"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">Area (SQ FT)</label>
                    <input
                      type="number"
                      value={profile.square_footage || ''}
                      onChange={(e) => setProfile(prev => ({ ...prev, square_footage: parseInt(e.target.value) || undefined }))}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white font-bold focus:border-brand-gold/50 outline-none transition-all"
                      placeholder="Optional"
                    />
                  </div>
                </div>
              </section>

              {/* Amenities */}
              <section>
                <h3 className="text-lg sm:text-xl font-bold text-white mb-6 flex items-center gap-3">
                  <Coffee className="w-5 h-5 text-brand-gold" />
                  <span className="uppercase tracking-widest text-sm">Base Infrastructure</span>
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 mb-8">
                  {COMMON_AMENITIES.map(amenity => (
                    <button
                      key={amenity}
                      onClick={() => toggleAmenity(amenity)}
                      className={`p-4 rounded-2xl font-bold text-[10px] uppercase tracking-widest transition-all border ${profile.amenities.includes(amenity)
                        ? 'bg-white text-black border-white shadow-lg'
                        : 'bg-white/5 text-gray-500 border-white/5 hover:border-white/20 hover:text-white'
                        }`}
                    >
                      {amenity}
                    </button>
                  ))}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <label className="flex items-center justify-between p-6 bg-white/5 rounded-3xl border border-white/10 cursor-pointer hover:bg-white/[0.07] transition-all group">
                    <div className="flex items-center gap-3">
                      <Car className="w-4 h-4 text-brand-gold" />
                      <span className="text-white font-bold uppercase tracking-widest text-[10px]">Parking</span>
                    </div>
                    <input
                      type="checkbox"
                      checked={profile.parking_available}
                      onChange={(e) => setProfile(prev => ({ ...prev, parking_available: e.target.checked }))}
                      className="sr-only"
                    />
                    <div className={`w-10 h-6 rounded-full transition-colors duration-300 ${profile.parking_available ? 'bg-brand-gold' : 'bg-zinc-800'}`}>
                      <div className={`w-4 h-4 bg-white rounded-full mt-1 ml-1 transition-transform duration-300 ${profile.parking_available ? 'translate-x-4' : 'translate-x-0'}`} />
                    </div>
                  </label>
                  <label className="flex items-center justify-between p-6 bg-white/5 rounded-3xl border border-white/10 cursor-pointer hover:bg-white/[0.07] transition-all group">
                    <div className="flex items-center gap-3">
                      <Coffee className="w-4 h-4 text-brand-gold" />
                      <span className="text-white font-bold uppercase tracking-widest text-[10px]">Catering</span>
                    </div>
                    <input
                      type="checkbox"
                      checked={profile.catering_available}
                      onChange={(e) => setProfile(prev => ({ ...prev, catering_available: e.target.checked }))}
                      className="sr-only"
                    />
                    <div className={`w-10 h-6 rounded-full transition-colors duration-300 ${profile.catering_available ? 'bg-brand-gold' : 'bg-zinc-800'}`}>
                      <div className={`w-4 h-4 bg-white rounded-full mt-1 ml-1 transition-transform duration-300 ${profile.catering_available ? 'translate-x-4' : 'translate-x-0'}`} />
                    </div>
                  </label>
                  <label className="flex items-center justify-between p-6 bg-white/5 rounded-3xl border border-white/10 cursor-pointer hover:bg-white/[0.07] transition-all group">
                    <div className="flex items-center gap-3">
                      <Package className="w-4 h-4 text-brand-gold" />
                      <span className="text-white font-bold uppercase tracking-widest text-[10px]">Outdoors</span>
                    </div>
                    <input
                      type="checkbox"
                      checked={profile.outdoor_space}
                      onChange={(e) => setProfile(prev => ({ ...prev, outdoor_space: e.target.checked }))}
                      className="sr-only"
                    />
                    <div className={`w-10 h-6 rounded-full transition-colors duration-300 ${profile.outdoor_space ? 'bg-brand-gold' : 'bg-zinc-800'}`}>
                      <div className={`w-4 h-4 bg-white rounded-full mt-1 ml-1 transition-transform duration-300 ${profile.outdoor_space ? 'translate-x-4' : 'translate-x-0'}`} />
                    </div>
                  </label>
                </div>
              </section>

              {/* Equipment */}
              <section>
                <h3 className="text-lg sm:text-xl font-bold text-white mb-6 flex items-center gap-3">
                  <Package className="w-5 h-5 text-brand-gold" />
                  <span className="uppercase tracking-widest text-sm">Hardware Inventory</span>
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                  {EQUIPMENT_OPTIONS.map(equipment => (
                    <button
                      key={equipment}
                      onClick={() => toggleEquipment(equipment)}
                      className={`p-4 rounded-2xl font-bold text-[10px] uppercase tracking-widest transition-all border ${profile.equipment_available.includes(equipment)
                        ? 'bg-electric-blue text-white border-electric-blue shadow-lg shadow-electric-blue/20'
                        : 'bg-white/5 text-gray-500 border-white/5 hover:border-white/20 hover:text-white'
                        }`}
                    >
                      {equipment}
                    </button>
                  ))}
                </div>
              </section>

              {/* Location Images */}
              <section>
                <h3 className="text-lg sm:text-xl font-bold text-white mb-6 flex items-center gap-3">
                  <ImageIcon className="w-5 h-5 text-brand-gold" />
                  <span className="uppercase tracking-widest text-sm">Spatial Archive</span>
                </h3>
                <div className="space-y-6">
                  <div className="border border-dashed border-white/10 bg-white/5 rounded-[2.5rem] p-12 text-center hover:border-brand-gold/50 transition-all group">
                    <input
                      type="file"
                      multiple
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                      id="location-upload"
                    />
                    <label htmlFor="location-upload" className="cursor-pointer">
                      <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                        <Camera className="w-8 h-8 text-gray-500" />
                      </div>
                      <p className="text-white font-bold text-sm tracking-tight">Transmit Spatial Data</p>
                      <p className="text-[10px] text-gray-600 mt-2 uppercase font-black tracking-widest">High-res perspective renders (MAX 10)</p>
                    </label>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                    {profile.images.map((url, index) => (
                      <div key={index} className="relative group aspect-square">
                        <img
                          src={url}
                          alt={`Asset render ${index + 1}`}
                          loading="lazy"
                          className="w-full h-full object-cover rounded-2xl border border-white/10 group-hover:border-brand-gold/50 transition-all"
                        />
                        <button
                          onClick={() => removeImage(index)}
                          className="absolute top-3 right-3 p-2 bg-black/80 text-white rounded-xl opacity-0 group-hover:opacity-100 transition-opacity"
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
                  <span className="uppercase tracking-widest text-sm">Comms Channel</span>
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  <div className="space-y-2">
                    <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">Contact Officer</label>
                    <input
                      type="text"
                      value={profile.contact_person}
                      onChange={(e) => setProfile(prev => ({ ...prev, contact_person: e.target.value }))}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white font-bold outline-none focus:border-brand-gold/50 transition-all text-sm"
                      placeholder="Personnel Name"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">Secure Line</label>
                    <input
                      type="tel"
                      value={profile.contact_phone}
                      onChange={(e) => setProfile(prev => ({ ...prev, contact_phone: e.target.value }))}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white font-bold outline-none focus:border-brand-gold/50 transition-all text-sm"
                      placeholder="+92 XXX XXXXXXX"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">Secure Email</label>
                    <input
                      type="email"
                      value={profile.contact_email}
                      onChange={(e) => setProfile(prev => ({ ...prev, contact_email: e.target.value }))}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white font-bold outline-none focus:border-brand-gold/50 transition-all text-sm"
                      placeholder="transmission@node.com"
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
                disabled={loading || !profile.name || !profile.location_type}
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
