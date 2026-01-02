import { useEffect, useState, memo } from 'react';
import { MapPin, Star, Clock, Users, Calendar, Sparkles, X, ChevronRight, LayoutGrid, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../contexts/ToastContext';
import { mockLocations, mockPackages } from '../data/mockData';
import { logger } from '../lib/logger';
import { Spotlight } from './Spotlight';

interface Location {
  id: string;
  name: string;
  description: string | null;
  address: string;
  city: string;
  location_type: string;
  amenities: string[];
  capacity: number | null;
  hourly_rate: number | null;
  daily_rate: number | null;
  images: string[];
  available: boolean;
  featured: boolean;
}

interface LocationPackage {
  id: string;
  location_id: string;
  name: string;
  description: string | null;
  included_services: string[];
  duration_hours: number;
  price: number;
  available: boolean;
}

export const LocationsPage = memo(function LocationsPage() {
  const [locations, setLocations] = useState<Location[]>([]);
  const [packages, setPackages] = useState<Record<string, LocationPackage[]>>({});
  const [loading, setLoading] = useState(true);
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(null);
  const [selectedCity, setSelectedCity] = useState('all');
  const { user } = useAuth();
  const { showSuccess, showError, showWarning } = useToast();

  const cities = ['all', 'Karachi', 'Lahore', 'Islamabad', 'Rawalpindi', 'Peshawar', 'Quetta', 'Multan'];

  useEffect(() => {
    fetchLocations();
  }, []);

  useEffect(() => {
    if (selectedLocation) {
      fetchPackages(selectedLocation.id);
    }
  }, [selectedLocation]);

  const fetchLocations = async () => {
    try {
      const { data, error } = await supabase
        .from('locations')
        .select('*')
        .eq('available', true)
        .order('featured', { ascending: false })
        .order('created_at', { ascending: false });

      if (error) {
        logger.warn('Supabase error using mock data', undefined, 'LocationsPage');
        setLocations(mockLocations);
        return;
      }

      if (!data || data.length === 0) {
        setLocations(mockLocations);
      } else {
        setLocations(data);
      }
    } catch (error) {
      logger.error('Error fetching locations:', error, 'LocationsPage');
      setLocations(mockLocations);
    } finally {
      setLoading(false);
    }
  };

  const fetchPackages = async (locationId: string) => {
    try {
      const { data, error } = await supabase
        .from('location_packages')
        .select('*')
        .eq('location_id', locationId)
        .eq('available', true);

      if (error) {
        if (locationId in mockPackages) {
          setPackages((prev) => ({ ...prev, [locationId]: (mockPackages as unknown as Record<string, LocationPackage[]>)[locationId] }));
        }
        return;
      }

      if (!data || data.length === 0) {
        if (locationId in mockPackages) {
          setPackages((prev) => ({ ...prev, [locationId]: (mockPackages as unknown as Record<string, LocationPackage[]>)[locationId] }));
        }
      } else {
        setPackages((prev) => ({ ...prev, [locationId]: data }));
      }
    } catch (error) {
      logger.error('Error fetching packages:', error, 'LocationsPage');
      if (locationId in mockPackages) {
        setPackages((prev) => ({ ...prev, [locationId]: (mockPackages as unknown as Record<string, LocationPackage[]>)[locationId] }));
      }
    }
  };

  const handleBooking = async (locationId: string, packageId?: string) => {
    if (!user) {
      showWarning('Please sign in to book locations');
      return;
    }

    const startDate = prompt('Enter start date (YYYY-MM-DD):');
    if (!startDate) return;

    const endDate = prompt('Enter end date (YYYY-MM-DD):');
    if (!endDate) return;

    const message = prompt('Add a message (optional):');

    try {
      const { error } = await supabase.from('bookings').insert({
        client_id: user.id,
        location_id: locationId,
        package_id: packageId || null,
        start_date: startDate,
        end_date: endDate,
        message: message || null,
        status: 'pending',
      });

      if (error) throw error;
      showSuccess('Booking request sent successfully!');
      setSelectedLocation(null);
    } catch (error) {
      logger.error('Error creating booking:', error, 'LocationsPage');
      showError('Failed to create booking. Please try again.');
    }
  };

  const filteredLocations = selectedCity === 'all'
    ? locations
    : locations.filter(loc => loc.city === selectedCity);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1] as [number, number, number, number]
      }
    }
  };

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center min-h-screen bg-transparent">
        <div className="text-center">
          <motion.div
            animate={{
              rotate: 360,
              borderTopColor: ["#D4AF37", "#FFFFFF", "#D4AF37"]
            }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
            className="w-16 h-16 border-4 border-white/5 border-t-brand-gold rounded-full mx-auto mb-6"
          />
          <p className="text-gray-500 font-black uppercase tracking-[0.2em] text-[10px] animate-pulse">Initializing Territory Map...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 bg-transparent font-body text-white min-h-screen relative overflow-hidden pt-32 pb-24">
      <Spotlight className="absolute inset-0 pointer-events-none" size={1400} color="rgba(212, 175, 55, 0.03)">
        <div />
      </Spotlight>

      {/* Background Ornaments */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden select-none">
        <div className="absolute top-[10%] left-[-10%] w-[50%] h-[50%] bg-brand-gold/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-[10%] right-[-5%] w-[40%] h-[40%] bg-zinc-900 blur-[100px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
        {/* Hero Section */}
        <div className="mb-24 text-center md:text-left">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 backdrop-blur-xl border border-white/10 rounded-full mb-8 shadow-2xl"
          >
            <MapPin className="w-3 h-3 text-brand-gold animate-pulse" />
            <span className="text-gray-400 font-black uppercase tracking-[0.2em] text-[10px] italic">Premium Scenery</span>
          </motion.div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12">
            <div className="max-w-4xl">
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-6xl md:text-8xl lg:text-[10rem] font-black mb-10 tracking-tighter leading-[0.8] uppercase"
              >
                Exclusive <br />
                <span className="text-brand-gold italic">Locations</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="text-xl md:text-2xl text-gray-500 max-w-2xl font-medium leading-relaxed uppercase tracking-tight"
              >
                Discover prime heritage and contemporary creative spaces.
                <span className="text-white italic"> A curated atlas of cinematic scouting.</span>
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="hidden lg:flex items-center gap-6 bg-zinc-950/40 backdrop-blur-3xl border border-white/5 p-6 rounded-[3rem] shadow-3xl"
            >
              <div className="w-16 h-16 bg-brand-gold rounded-[1.5rem] flex items-center justify-center shadow-2xl shadow-brand-gold/20">
                <Globe className="w-8 h-8 text-black" />
              </div>
              <div>
                <div className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-700 mb-1">TERRITORY GRID</div>
                <div className="text-3xl font-black text-white uppercase italic tracking-tighter">{locations.length}+ Prime Sites</div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* City Filter Controls */}
        <div className="mb-20 space-y-10">
          <div className="flex items-center gap-3 overflow-x-auto pb-6 scrollbar-hide -mx-4 px-4 sm:mx-0 sm:px-0">
            <div className="flex items-center gap-3 px-6 py-4 bg-zinc-950/60 backdrop-blur-3xl text-gray-400 border border-white/5 rounded-2xl text-[10px] font-black uppercase tracking-[0.3em] italic">
              <LayoutGrid className="w-4 h-4 text-brand-gold" />
              <span>REGIONS</span>
            </div>
            {cities.map((city) => (
              <button
                key={city}
                onClick={() => setSelectedCity(city)}
                className={`px-10 py-4 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] transition-all duration-700 whitespace-nowrap border italic ${selectedCity === city
                  ? 'bg-brand-gold text-black border-brand-gold shadow-2xl shadow-brand-gold/20'
                  : 'bg-black/40 text-gray-600 border-white/5 hover:border-brand-gold/30 hover:text-brand-gold'
                  }`}
              >
                {city === 'all' ? 'All Territories' : city}
              </button>
            ))}
          </div>
        </div>

        {/* Locations Grid */}
        <AnimatePresence mode="wait">
          {filteredLocations.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="text-center py-40 bg-zinc-950/40 backdrop-blur-3xl rounded-[4rem] border border-white/5 shadow-3xl flex flex-col items-center"
            >
              <div className="w-24 h-24 bg-brand-gold/5 rounded-[2.5rem] flex items-center justify-center mb-10 border border-brand-gold/10">
                <MapPin className="w-10 h-10 text-brand-gold/20" />
              </div>
              <h3 className="text-4xl font-black text-white mb-4 uppercase tracking-tighter italic">Grid Vacant</h3>
              <p className="text-gray-500 font-medium uppercase text-[10px] tracking-[0.3em]">No spaces are currently indexed for this regional directive.</p>
            </motion.div>
          ) : (
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10"
            >
              {filteredLocations.map((location) => (
                <motion.div
                  key={location.id}
                  variants={itemVariants}
                  whileHover={{ y: -10 }}
                  className="group bg-zinc-950/40 backdrop-blur-3xl rounded-[3rem] border border-white/5 hover:border-brand-gold/40 transition-all duration-700 overflow-hidden cursor-pointer shadow-3xl relative"
                  onClick={() => setSelectedLocation(location)}
                >
                  <div className="aspect-[16/10] bg-black relative overflow-hidden">
                    {location.images[0] ? (
                      <img
                        src={location.images[0]}
                        alt={location.name}
                        loading="lazy"
                        className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-110 grayscale group-hover:grayscale-0 opacity-70 group-hover:opacity-100"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center bg-zinc-900/50">
                        <MapPin className="w-16 h-16 text-white/5" />
                      </div>
                    )}
                    {location.featured && (
                      <div className="absolute top-6 right-6 bg-brand-gold text-black px-5 py-2 rounded-full flex items-center gap-2 text-[10px] font-black shadow-2xl z-20 uppercase tracking-[0.1em] italic">
                        <Star className="w-3.5 h-3.5 fill-black" />
                        Premier Space
                      </div>
                    )}
                    <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black via-black/40 to-transparent transition-opacity duration-700"></div>
                  </div>

                  <div className="p-10">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-[8px] font-black text-black bg-brand-gold px-2.5 py-1 rounded-lg uppercase tracking-[0.2em] italic">
                        {location.location_type.replace('_', ' ')}
                      </span>
                      <div className="flex items-center gap-2 text-[10px] font-black text-gray-600 uppercase tracking-widest italic group-hover:text-gray-400">
                        <MapPin className="w-3.5 h-3.5 text-brand-gold" />
                        <span>{location.city}</span>
                      </div>
                    </div>

                    <h3 className="font-black text-3xl text-white mb-8 tracking-tighter group-hover:text-brand-gold transition-colors duration-500 uppercase truncate">
                      {location.name}
                    </h3>

                    <div className="pt-8 border-t border-white/5 flex items-end justify-between">
                      <div>
                        <p className="text-[9px] font-black text-gray-700 uppercase tracking-[0.3em] mb-1 italic">Daily Rate</p>
                        <p className="text-2xl font-black text-brand-gold italic tracking-tighter">
                          PKR {location.daily_rate?.toLocaleString() || 'RESERVED'}
                        </p>
                      </div>
                      <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-black group-hover:bg-brand-gold transition-colors duration-500 shadow-2xl">
                        <ChevronRight className="w-6 h-6" />
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Space Explorer Modal */}
      <AnimatePresence>
        {selectedLocation && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/95 backdrop-blur-2xl flex items-end sm:items-center justify-center z-[110] p-0 sm:p-6"
            onClick={() => setSelectedLocation(null)}
          >
            <motion.div
              initial={{ y: "100%", opacity: 0, scale: 0.95 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: "100%", opacity: 0, scale: 0.95 }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="bg-zinc-950/80 backdrop-blur-3xl rounded-t-[4rem] sm:rounded-[4rem] max-w-7xl w-full max-h-[95vh] sm:max-h-[90vh] overflow-hidden flex flex-col border border-white/10 shadow-[0_100px_200px_-50px_rgba(0,0,0,1)]"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Cinematic Visual Area */}
              <div className="relative h-64 sm:h-[450px] bg-black overflow-hidden flex-shrink-0">
                {selectedLocation.images[0] ? (
                  <motion.img
                    initial={{ scale: 1.2, opacity: 0 }}
                    animate={{ scale: 1, opacity: 0.6 }}
                    src={selectedLocation.images[0]}
                    alt={selectedLocation.name}
                    loading="lazy"
                    className="w-full h-full object-cover grayscale brightness-75"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-zinc-900/50">
                    <MapPin className="w-32 h-32 text-white/5" />
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent"></div>

                <button
                  onClick={() => setSelectedLocation(null)}
                  className="absolute top-10 right-10 p-4 bg-black/50 backdrop-blur-xl rounded-full text-white hover:bg-brand-gold hover:text-black transition-all border border-white/10 shadow-3xl z-20 group"
                  title="Close Space Terminal"
                  aria-label="Close space terminal"
                >
                  <X className="w-6 h-6 group-hover:rotate-90 transition-transform duration-500" />
                </button>

                <div className="absolute bottom-12 left-12 right-12">
                  <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 }}
                  >
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-12 h-px bg-brand-gold/50" />
                      <span className="text-[10px] font-black text-brand-gold uppercase tracking-[0.5em] italic">SITE UNIT #{selectedLocation.id.slice(0, 8)}</span>
                    </div>
                    <h3 className="text-5xl sm:text-8xl lg:text-9xl font-black text-white tracking-tighter uppercase leading-[0.85] mb-8 italic">
                      {selectedLocation.name.split(' ')[0]} <br />
                      <span className="text-brand-gold not-italic">{selectedLocation.name.split(' ').slice(1).join(' ') || ''}</span>
                    </h3>
                    <div className="flex flex-wrap items-center gap-8">
                      <span className="bg-brand-gold text-black px-6 py-2 rounded-2xl text-[10px] font-black uppercase tracking-[0.3em] italic shadow-2xl">
                        {selectedLocation.location_type.replace('_', ' ')}
                      </span>
                      <div className="h-6 w-px bg-white/10 mx-2" />
                      <span className="flex items-center gap-3 text-gray-500 font-black text-[10px] uppercase tracking-[0.4em] italic">
                        <MapPin className="w-4 h-4 text-brand-gold" />
                        {selectedLocation.address}, {selectedLocation.city}
                      </span>
                    </div>
                  </motion.div>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto luxury-scroll p-12 sm:p-24 space-y-24">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
                  <div className="lg:col-span-7 space-y-16">
                    <div>
                      <h4 className="text-[10px] font-black text-gray-700 uppercase tracking-[0.4em] mb-8 italic">Directive / Profile</h4>
                      <p className="text-2xl md:text-3xl text-gray-400 leading-tight font-black uppercase tracking-tighter italic">
                        "{selectedLocation.description}"
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-10">
                      <div className="bg-white/5 border border-white/5 rounded-[2.5rem] p-10 group hover:bg-white/10 transition-all duration-500">
                        <Users className="w-10 h-10 text-brand-gold mb-6 group-hover:scale-110 transition-transform" />
                        <div className="text-4xl font-black text-white italic tracking-tighter uppercase leading-none">
                          {selectedLocation.capacity || 'FLX'}
                          <span className="text-[10px] font-black not-italic text-gray-600 block mt-2 uppercase tracking-widest">Max Personnel</span>
                        </div>
                      </div>
                      <div className="bg-white/5 border border-white/5 rounded-[2.5rem] p-10 group hover:bg-white/10 transition-all duration-500">
                        <Sparkles className="w-10 h-10 text-brand-gold mb-6 group-hover:scale-110 transition-transform" />
                        <div className="text-4xl font-black text-brand-gold italic tracking-tighter uppercase leading-none">
                          {selectedLocation.daily_rate ? `PKR ${selectedLocation.daily_rate.toLocaleString()}` : "RES"}
                          <span className="text-[10px] font-black not-italic text-gray-700 block mt-2 uppercase tracking-widest">Daily Acquisition</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-5 space-y-16">
                    <div className="space-y-8">
                      <h4 className="text-[10px] font-black text-gray-700 uppercase tracking-[0.4em] italic">Tactical Amenities</h4>
                      <div className="flex flex-wrap gap-3">
                        {selectedLocation.amenities.map((amenity, idx) => (
                          <span key={idx} className="px-6 py-3 bg-white/5 text-gray-400 text-[10px] font-black uppercase tracking-[0.2em] rounded-2xl border border-white/5 hover:border-brand-gold/30 hover:text-white transition-all duration-500">
                            {amenity}
                          </span>
                        ))}
                      </div>
                    </div>

                    {packages[selectedLocation.id] && packages[selectedLocation.id].length > 0 && (
                      <div className="space-y-8">
                        <h4 className="text-[10px] font-black text-gray-700 uppercase tracking-[0.4em] italic">Mission Bundles</h4>
                        <div className="space-y-6">
                          {packages[selectedLocation.id].map((pkg) => (
                            <div key={pkg.id} className="bg-black/40 border border-white/5 rounded-[2.5rem] p-10 hover:border-brand-gold/30 transition-all duration-500 group relative">
                              <div className="flex justify-between items-start mb-6">
                                <div>
                                  <h5 className="font-black text-2xl text-white tracking-tighter uppercase group-hover:text-brand-gold transition-colors">{pkg.name}</h5>
                                  <p className="text-[10px] font-black text-gray-600 uppercase tracking-widest flex items-center gap-2 mt-2 italic">
                                    <Clock className="w-3.5 h-3.5" />
                                    {pkg.duration_hours}H Deployment
                                  </p>
                                </div>
                                <p className="text-2xl font-black text-brand-gold italic tracking-tighter">PKR {pkg.price.toLocaleString()}</p>
                              </div>
                              <button
                                onClick={() => handleBooking(selectedLocation.id, pkg.id)}
                                className="w-full py-5 bg-white text-black text-[10px] font-black uppercase tracking-[0.3em] rounded-2xl hover:bg-brand-gold transition-all shadow-3xl"
                              >
                                Acquire Bundle
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Sticky Terminal Actions */}
              <div className="p-12 sm:p-16 bg-black/60 backdrop-blur-3xl border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-10">
                <div className="flex items-center gap-8">
                  <div className="w-16 h-16 rounded-[2rem] bg-zinc-900 border border-white/10 flex items-center justify-center text-white shadow-3xl">
                    <Calendar className="w-7 h-7 text-brand-gold" />
                  </div>
                  <div className="flex flex-col">
                    <p className="text-[10px] font-black text-gray-700 uppercase tracking-[0.3em] mb-1 italic">Availability Lab</p>
                    <p className="text-3xl font-black tracking-tighter text-white uppercase italic">Interface Operational</p>
                  </div>
                </div>
                <div className="flex gap-6 w-full sm:w-auto">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setSelectedLocation(null)}
                    className="hidden sm:block px-12 py-6 bg-zinc-950 border border-white/10 rounded-2xl text-gray-500 font-black uppercase tracking-[0.3em] text-[10px] hover:text-white transition-all shadow-3xl"
                  >
                    Dismiss
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleBooking(selectedLocation.id)}
                    className="flex-1 sm:flex-none px-16 py-6 bg-white text-black rounded-[2rem] font-black uppercase tracking-[0.3em] text-[10px] hover:bg-brand-gold transition-all shadow-[0_20px_40px_-10px_rgba(255,255,255,0.1)] active:scale-95 flex items-center justify-center gap-4 italic"
                  >
                    Schedule Intelligence
                    <ChevronRight className="w-5 h-5" />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
});

