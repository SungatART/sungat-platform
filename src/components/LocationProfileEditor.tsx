import { useState, useEffect } from 'react';
import {
  MapPin, Camera, X, Save, Image as ImageIcon,
  Home, DollarSign, Package, Car, Coffee
} from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';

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
  const [imageUploadProgress, setImageUploadProgress] = useState(0);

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

      onSave();
      onClose();
    } catch (error) {
      console.error('Error saving location:', error);
      alert('Failed to save location. Please try again.');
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

      setImageUploadProgress(((i + 1) / files.length) * 100);

      const { error } = await supabase.storage
        .from('locations')
        .upload(fileName, file);

      if (error) {
        console.error('Upload error:', error);
        alert(`Upload failed: ${error.message}`);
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
    setImageUploadProgress(0);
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
    <div className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-start justify-center overflow-y-auto font-montserrat">
      <div className="w-full min-h-screen flex items-center justify-center p-2 sm:p-4 md:p-6">
        <div className="bg-white rounded-2xl sm:rounded-3xl w-full max-w-6xl my-4 sm:my-8 animate-scale-in border-2 border-black shadow-brutal">
          <div className="p-4 sm:p-6 md:p-8 lg:p-10 max-h-[90vh] overflow-y-auto">
            {/* Header - Sticky */}
            <div className="sticky top-0 bg-white z-10 pb-4 sm:pb-6 mb-4 sm:mb-6 border-b-2 border-gray-200 -mx-4 sm:-mx-6 md:-mx-8 lg:-mx-10 px-4 sm:px-6 md:px-8 lg:px-10">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-black truncate">Location Profile</h2>
                  <p className="text-sm sm:text-base text-gray-600 mt-1">Showcase your location for productions</p>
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
              {/* Basic Information */}
              <section>
                <h3 className="text-lg sm:text-xl font-black text-black mb-3 sm:mb-4 flex items-center">
                  <Home className="w-4 h-4 sm:w-5 sm:h-5 mr-2 flex-shrink-0" />
                  <span>Location Details</span>
                </h3>
                <div className="space-y-3 sm:space-y-4">
                  <div>
                    <label className="block text-xs sm:text-sm font-bold text-black mb-2">Location Name *</label>
                    <input
                      type="text"
                      value={profile.name}
                      onChange={(e) => setProfile(prev => ({ ...prev, name: e.target.value }))}
                      className="input-modern text-sm sm:text-base"
                      placeholder="e.g., Sunset Beach Studio"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                    <div>
                      <label className="block text-xs sm:text-sm font-bold text-black mb-2">Location Type *</label>
                      <select
                        value={profile.location_type}
                        onChange={(e) => setProfile(prev => ({ ...prev, location_type: e.target.value }))}
                        className="input-modern text-sm sm:text-base"
                      >
                        <option value="">Select Type</option>
                        {LOCATION_TYPES.map(type => (
                          <option key={type} value={type}>{type}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs sm:text-sm font-bold text-black mb-2">City *</label>
                      <input
                        type="text"
                        value={profile.city}
                        onChange={(e) => setProfile(prev => ({ ...prev, city: e.target.value }))}
                        className="input-modern text-sm sm:text-base"
                        placeholder="e.g., Karachi"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs sm:text-sm font-bold text-black mb-2">Full Address *</label>
                    <input
                      type="text"
                      value={profile.address}
                      onChange={(e) => setProfile(prev => ({ ...prev, address: e.target.value }))}
                      className="input-modern text-sm sm:text-base"
                      placeholder="Complete address"
                    />
                  </div>
                  <div>
                    <label className="block text-xs sm:text-sm font-bold text-black mb-2">Description</label>
                    <textarea
                      value={profile.description}
                      onChange={(e) => setProfile(prev => ({ ...prev, description: e.target.value }))}
                      className="input-modern min-h-[100px] sm:min-h-[120px] text-sm sm:text-base"
                      placeholder="Describe your location and its unique features..."
                    />
                  </div>
                </div>
              </section>

              {/* Capacity & Pricing */}
              <section>
                <h3 className="text-lg sm:text-xl font-black text-black mb-3 sm:mb-4 flex items-center">
                  <DollarSign className="w-4 h-4 sm:w-5 sm:h-5 mr-2 flex-shrink-0" />
                  <span>Capacity & Pricing</span>
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                  <div>
                    <label className="block text-xs sm:text-sm font-bold text-black mb-2">Capacity (People)</label>
                    <input
                      type="number"
                      value={profile.capacity || ''}
                      onChange={(e) => setProfile(prev => ({ ...prev, capacity: parseInt(e.target.value) || null }))}
                      className="input-modern text-sm sm:text-base"
                      min="0"
                      placeholder="0"
                    />
                  </div>
                  <div>
                    <label className="block text-xs sm:text-sm font-bold text-black mb-2">Hourly Rate (PKR)</label>
                    <input
                      type="number"
                      value={profile.hourly_rate || ''}
                      onChange={(e) => setProfile(prev => ({ ...prev, hourly_rate: parseInt(e.target.value) || null }))}
                      className="input-modern text-sm sm:text-base"
                      min="0"
                      placeholder="Optional"
                    />
                  </div>
                  <div>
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
                  <div>
                    <label className="block text-xs sm:text-sm font-bold text-black mb-2">Square Footage</label>
                    <input
                      type="number"
                      value={profile.square_footage || ''}
                      onChange={(e) => setProfile(prev => ({ ...prev, square_footage: parseInt(e.target.value) || undefined }))}
                      className="input-modern text-sm sm:text-base"
                      min="0"
                      placeholder="Optional"
                    />
                  </div>
                </div>
              </section>

              {/* Amenities */}
              <section>
                <h3 className="text-lg sm:text-xl font-black text-black mb-3 sm:mb-4 flex items-center">
                  <Coffee className="w-4 h-4 sm:w-5 sm:h-5 mr-2 flex-shrink-0" />
                  <span>Amenities & Facilities</span>
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-3">
                  {COMMON_AMENITIES.map(amenity => (
                    <button
                      key={amenity}
                      onClick={() => toggleAmenity(amenity)}
                      className={`p-2 sm:p-3 rounded-lg sm:rounded-xl font-semibold text-xs sm:text-sm transition-all border-2 ${profile.amenities.includes(amenity)
                        ? 'bg-black text-white border-black shadow-brutal'
                        : 'bg-white text-black border-gray-200 hover:border-black'
                        }`}
                    >
                      {amenity}
                    </button>
                  ))}
                </div>
                <div className="mt-3 sm:mt-4 space-y-2 sm:space-y-3">
                  <label className="flex items-start sm:items-center space-x-3 cursor-pointer p-2 sm:p-3 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors">
                    <div className="relative flex-shrink-0 mt-0.5 sm:mt-0">
                      <input
                        type="checkbox"
                        checked={profile.parking_available}
                        onChange={(e) => setProfile(prev => ({ ...prev, parking_available: e.target.checked }))}
                        className="sr-only"
                      />
                      <div className={`w-10 h-5 sm:w-12 sm:h-6 rounded-full transition-colors ${profile.parking_available ? 'bg-black' : 'bg-gray-300'}`}>
                        <div className={`w-4 h-4 sm:w-5 sm:h-5 bg-white rounded-full shadow-md transform transition-transform ${profile.parking_available ? 'translate-x-5 sm:translate-x-6' : 'translate-x-0.5'} mt-0.5`}></div>
                      </div>
                    </div>
                    <span className="text-black font-bold text-xs sm:text-sm flex items-center gap-1 sm:gap-2">
                      <Car className="w-3 h-3 sm:w-4 sm:h-4" />
                      Parking Available
                    </span>
                  </label>
                  <label className="flex items-start sm:items-center space-x-3 cursor-pointer p-2 sm:p-3 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors">
                    <div className="relative flex-shrink-0 mt-0.5 sm:mt-0">
                      <input
                        type="checkbox"
                        checked={profile.catering_available}
                        onChange={(e) => setProfile(prev => ({ ...prev, catering_available: e.target.checked }))}
                        className="sr-only"
                      />
                      <div className={`w-10 h-5 sm:w-12 sm:h-6 rounded-full transition-colors ${profile.catering_available ? 'bg-black' : 'bg-gray-300'}`}>
                        <div className={`w-4 h-4 sm:w-5 sm:h-5 bg-white rounded-full shadow-md transform transition-transform ${profile.catering_available ? 'translate-x-5 sm:translate-x-6' : 'translate-x-0.5'} mt-0.5`}></div>
                      </div>
                    </div>
                    <span className="text-black font-bold text-xs sm:text-sm flex items-center gap-1 sm:gap-2">
                      <Coffee className="w-3 h-3 sm:w-4 sm:h-4" />
                      Catering Available
                    </span>
                  </label>
                  <label className="flex items-start sm:items-center space-x-3 cursor-pointer p-2 sm:p-3 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors">
                    <div className="relative flex-shrink-0 mt-0.5 sm:mt-0">
                      <input
                        type="checkbox"
                        checked={profile.outdoor_space}
                        onChange={(e) => setProfile(prev => ({ ...prev, outdoor_space: e.target.checked }))}
                        className="sr-only"
                      />
                      <div className={`w-10 h-5 sm:w-12 sm:h-6 rounded-full transition-colors ${profile.outdoor_space ? 'bg-black' : 'bg-gray-300'}`}>
                        <div className={`w-4 h-4 sm:w-5 sm:h-5 bg-white rounded-full shadow-md transform transition-transform ${profile.outdoor_space ? 'translate-x-5 sm:translate-x-6' : 'translate-x-0.5'} mt-0.5`}></div>
                      </div>
                    </div>
                    <span className="text-black font-bold text-xs sm:text-sm">
                      Outdoor Space Available
                    </span>
                  </label>
                </div>
              </section>

              {/* Equipment */}
              <section>
                <h3 className="text-lg sm:text-xl font-black text-black mb-3 sm:mb-4 flex items-center">
                  <Package className="w-4 h-4 sm:w-5 sm:h-5 mr-2 flex-shrink-0" />
                  <span>Available Equipment</span>
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-3">
                  {EQUIPMENT_OPTIONS.map(equipment => (
                    <button
                      key={equipment}
                      onClick={() => toggleEquipment(equipment)}
                      className={`p-2 sm:p-3 rounded-lg sm:rounded-xl font-semibold text-xs sm:text-sm transition-all border-2 ${profile.equipment_available.includes(equipment)
                        ? 'bg-gray-900 text-white border-gray-900 shadow-brutal'
                        : 'bg-white text-black border-gray-200 hover:border-black'
                        }`}
                    >
                      {equipment}
                    </button>
                  ))}
                </div>
              </section>

              {/* Location Images */}
              <section>
                <h3 className="text-lg sm:text-xl font-black text-black mb-3 sm:mb-4 flex items-center">
                  <ImageIcon className="w-4 h-4 sm:w-5 sm:h-5 mr-2 flex-shrink-0" />
                  <span>Location Gallery</span>
                </h3>
                <div className="space-y-3 sm:space-y-4">
                  <div className="border-2 border-dashed border-gray-300 rounded-xl sm:rounded-2xl p-6 sm:p-8 text-center hover:border-black transition-colors">
                    <input
                      type="file"
                      multiple
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                      id="location-upload"
                    />
                    <label htmlFor="location-upload" className="cursor-pointer">
                      <Camera className="w-10 h-10 sm:w-12 sm:h-12 mx-auto text-gray-400 mb-3 sm:mb-4" />
                      <p className="text-gray-900 font-semibold text-sm sm:text-base">Click to upload images</p>
                      <p className="text-xs sm:text-sm text-gray-500 mt-1">Show different angles and features</p>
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
                          alt={`Location ${index + 1}`}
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
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                  <input
                    type="text"
                    value={profile.contact_person}
                    onChange={(e) => setProfile(prev => ({ ...prev, contact_person: e.target.value }))}
                    className="input-modern text-sm sm:text-base"
                    placeholder="Contact Person Name"
                  />
                  <input
                    type="tel"
                    value={profile.contact_phone}
                    onChange={(e) => setProfile(prev => ({ ...prev, contact_phone: e.target.value }))}
                    className="input-modern text-sm sm:text-base"
                    placeholder="Phone Number"
                  />
                  <input
                    type="email"
                    value={profile.contact_email}
                    onChange={(e) => setProfile(prev => ({ ...prev, contact_email: e.target.value }))}
                    className="input-modern text-sm sm:text-base"
                    placeholder="Email Address"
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
                    <p className="text-xs sm:text-sm text-gray-600">Toggle to show availability</p>
                  </div>
                </label>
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
                  disabled={loading || !profile.name || !profile.location_type}
                >
                  <Save className="w-4 h-4 sm:w-5 sm:h-5" />
                  {loading ? 'Saving...' : 'Save Location'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
