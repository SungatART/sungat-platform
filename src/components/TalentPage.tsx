import { useEffect, useState, useMemo, memo } from 'react';
import { Filter, Star, MapPin, User, Calendar, Image as ImageIcon, X, Sparkles, ChevronRight, Search, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { mockTalents } from '../data/mockData';
import { NoResultsFound } from './EmptyState';
import { ImageGallery } from './ImageGallery';
import { AdvancedSearch, SearchFilters } from './AdvancedSearch';
import { logger } from '../lib/logger';
import { Spotlight } from './Spotlight';
import { useToast } from '../contexts/ToastContext';

interface TalentProfile {
  id: string;
  category: string;
  skills: string[];
  experience_years: number;
  age: number | null;
  languages: string[];
  portfolio_images: string[];
  daily_rate: number | null;
  available: boolean;
  featured: boolean;
  rating?: number;
  user_id: string;
  profiles: {
    full_name: string;
    city: string | null;
    avatar_url: string | null;
  };
}

export const TalentPage = memo(function TalentPage() {
  const [talents, setTalents] = useState<TalentProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedTalent, setSelectedTalent] = useState<TalentProfile | null>(null);
  const [searchFilters, setSearchFilters] = useState<SearchFilters>({ query: '', sortBy: 'relevance' });
  const [galleryImages, setGalleryImages] = useState<string[]>([]);
  const [showGallery, setShowGallery] = useState(false);
  const { user } = useAuth();
  const { showSuccess, showError, showWarning } = useToast();

  const categories = [
    { id: 'all', label: 'All Talent' },
    { id: 'actor', label: 'Actors' },
    { id: 'model', label: 'Models' },
    { id: 'musician', label: 'Musicians' },
    { id: 'dancer', label: 'Dancers' },
    { id: 'voice_artist', label: 'Voice Artists' },
    { id: 'influencer', label: 'Influencers' },
  ];

  useEffect(() => {
    fetchTalents();
  }, []);

  const filteredTalents = useMemo(() => {
    let filtered = [...talents];

    if (selectedCategory !== 'all') {
      filtered = filtered.filter(t => t.category === selectedCategory);
    }

    if (searchFilters.query) {
      const query = searchFilters.query.toLowerCase();
      filtered = filtered.filter(t =>
        t.profiles.full_name.toLowerCase().includes(query) ||
        t.profiles.city?.toLowerCase().includes(query) ||
        t.skills.some(skill => skill.toLowerCase().includes(query))
      );
    }

    if (searchFilters.location) {
      const loc = searchFilters.location.toLowerCase();
      filtered = filtered.filter(t => t.profiles.city?.toLowerCase().includes(loc));
    }

    if (searchFilters.skills && searchFilters.skills.length > 0) {
      filtered = filtered.filter(t => {
        const skills = searchFilters.skills || [];
        return skills.every((s: string) => t.skills.includes(s));
      });
    }

    if (searchFilters.rating !== undefined) {
      filtered = filtered.filter(t => (t.rating || 0) >= (searchFilters.rating || 0));
    }

    if (searchFilters.sortBy === 'rating') {
      filtered.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    } else if (searchFilters.sortBy === 'price') {
      filtered.sort((a, b) => (a.daily_rate || 0) - (b.daily_rate || 0));
    }

    return filtered;
  }, [selectedCategory, searchFilters, talents]);

  const fetchTalents = async () => {
    try {
      const { data, error } = await supabase
        .from('talent_profiles')
        .select(`
          *,
          profiles (
            full_name,
            city,
            avatar_url
          )
        `)
        .eq('available', true)
        .order('featured', { ascending: false })
        .order('created_at', { ascending: false });

      if (error) {
        logger.warn('Supabase error, using mock data:', error.message, 'TalentPage');
        setTalents(mockTalents);
        return;
      }

      if (!data || data.length === 0) {
        setTalents(mockTalents);
      } else {
        setTalents(data);
      }
    } catch (error) {
      logger.error('Error fetching talents:', error, 'TalentPage');
      setTalents(mockTalents);
    } finally {
      setLoading(false);
    }
  };

  const handleBooking = async (talentId: string) => {
    if (!user) {
      showWarning('Please sign in to book talent');
      return;
    }
    const startDate = prompt('Enter start date (YYYY-MM-DD):');
    const endDate = prompt('Enter end date (YYYY-MM-DD):');
    if (!startDate || !endDate) return;

    try {
      const { error } = await supabase.from('bookings').insert({
        client_id: user.id,
        talent_id: talentId,
        start_date: startDate,
        end_date: endDate,
        status: 'pending',
      });
      if (!error) {
        showSuccess('Booking request sent successfully!');
        setSelectedTalent(null);
      } else {
        throw error;
      }
    } catch (error) {
      logger.error('Error creating booking:', error);
      showError('Failed to create booking.');
    }
  };

  const availableSkills = useMemo(() =>
    Array.from(new Set(talents.flatMap(t => t.skills))).slice(0, 15),
    [talents]
  );
  const availableLocations = useMemo(() =>
    Array.from(new Set(talents.map(t => t.profiles.city).filter(Boolean) as string[])),
    [talents]
  );

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.05 } }
  };

  const cardVariants = {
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
      <div className="min-h-screen bg-transparent pt-32 px-4 pb-24 flex items-center justify-center">
        <div className="text-center">
          <motion.div
            animate={{
              rotate: 360,
              borderTopColor: ["#D4AF37", "#FFFFFF", "#D4AF37"]
            }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
            className="w-16 h-16 border-4 border-white/5 border-t-brand-gold rounded-full mx-auto mb-6"
          />
          <p className="text-gray-500 font-black uppercase tracking-[0.2em] text-[10px] animate-pulse">Loading talent database...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-transparent pt-32 pb-24 font-body text-white relative overflow-hidden">
      <Spotlight className="absolute inset-0 pointer-events-none" size={1400} color="rgba(212, 175, 55, 0.03)">
        <div />
      </Spotlight>

      {/* Background Ornaments */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden select-none">
        <div className="absolute top-[10%] left-[-10%] w-[50%] h-[50%] bg-brand-gold/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-[10%] right-[-5%] w-[40%] h-[40%] bg-zinc-900 blur-[100px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
        {/* Header Section */}
        <div className="mb-24 text-center md:text-left">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 backdrop-blur-xl border border-white/10 rounded-full mb-8 shadow-2xl"
          >
            <Sparkles className="w-3 h-3 text-brand-gold animate-pulse" />
            <span className="text-gray-400 font-black uppercase tracking-[0.2em] text-[10px] italic">Verified Professionals</span>
          </motion.div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12">
            <div className="max-w-4xl">
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-6xl md:text-8xl lg:text-[10rem] font-black mb-10 tracking-tighter leading-[0.8] uppercase"
              >
                Talent <br />
                <span className="text-brand-gold italic">Directory</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="text-xl md:text-2xl text-gray-500 max-w-2xl font-medium leading-relaxed uppercase tracking-tight"
              >
                Connect with the industry's elite professionals.
                <span className="text-white italic"> A curated database of excellence in Pakistani media.</span>
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="hidden lg:flex items-center gap-6 bg-zinc-950/40 backdrop-blur-3xl border border-white/5 p-6 rounded-[3rem] shadow-3xl"
            >
              <div className="w-16 h-16 bg-brand-gold rounded-[1.5rem] flex items-center justify-center shadow-2xl shadow-brand-gold/20">
                <User className="w-8 h-8 text-black" />
              </div>
              <div>
                <div className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-700 mb-1">ACTIVE ROSTER</div>
                <div className="text-3xl font-black text-white uppercase italic tracking-tighter">{talents.length}+ Verified</div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Global Controls */}
        <div className="mb-20 space-y-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-zinc-950/40 backdrop-blur-3xl border border-white/5 p-4 rounded-[3rem] shadow-3xl relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 p-10 opacity-5 pointer-events-none group-hover:opacity-10 transition-opacity">
              <Search className="w-32 h-32 text-white" />
            </div>
            <AdvancedSearch
              onSearch={setSearchFilters}
              availableSkills={availableSkills}
              availableLocations={availableLocations}
              placeholder="Search talent by name or skill..."
            />
          </motion.div>

          <div className="flex items-center gap-3 overflow-x-auto pb-6 scrollbar-hide -mx-4 px-4 sm:mx-0 sm:px-0">
            <div className="flex items-center gap-3 px-6 py-4 bg-zinc-950/60 backdrop-blur-3xl text-gray-400 border border-white/5 rounded-2xl text-[10px] font-black uppercase tracking-[0.3em] italic">
              <Filter className="w-4 h-4 text-brand-gold" />
              <span>FILTERS</span>
            </div>
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-10 py-4 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] transition-all duration-700 whitespace-nowrap border italic ${selectedCategory === category.id
                  ? 'bg-brand-gold text-black border-brand-gold shadow-2xl shadow-brand-gold/20'
                  : 'bg-black/40 text-gray-600 border-white/5 hover:border-brand-gold/30 hover:text-brand-gold'
                  }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>

        {/* Results Grid */}
        <AnimatePresence mode="wait">
          {filteredTalents.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="text-center py-40 bg-zinc-950/40 backdrop-blur-3xl rounded-[4rem] border border-white/5 shadow-3xl"
            >
              <NoResultsFound onClear={() => setSelectedCategory('all')} />
            </motion.div>
          ) : (
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10"
            >
              {filteredTalents.map((talent) => (
                <motion.div
                  key={talent.id}
                  variants={cardVariants}
                  whileHover={{ y: -10 }}
                  className="group relative bg-zinc-950/40 backdrop-blur-3xl rounded-[3rem] border border-white/5 hover:border-brand-gold/40 transition-all duration-700 overflow-hidden cursor-pointer shadow-3xl"
                  onClick={() => setSelectedTalent(talent)}
                >
                  <div className="aspect-[4/5] relative overflow-hidden">
                    {talent.portfolio_images[0] ? (
                      <img
                        src={talent.portfolio_images[0]}
                        alt={talent.profiles.full_name}
                        loading="lazy"
                        className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-110 group-hover:grayscale-0 grayscale opacity-70 group-hover:opacity-100"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-zinc-900/50">
                        <User className="w-20 h-20 text-white/5" />
                      </div>
                    )}

                    {talent.featured && (
                      <div className="absolute top-6 right-6 bg-brand-gold text-black px-4 py-1.5 rounded-full flex items-center gap-2 text-[9px] font-black uppercase tracking-[0.2em] shadow-2xl italic">
                        <Star className="w-3 h-3 fill-black" />
                        ELITE
                      </div>
                    )}

                    <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black via-black/40 to-transparent transition-opacity duration-700 group-hover:opacity-100"></div>

                    <div className="absolute bottom-10 left-10 right-10">
                      <div className="flex items-center gap-3 mb-4">
                        <span className="text-[8px] font-black text-black bg-brand-gold px-2.5 py-1 rounded-lg uppercase tracking-[0.2em] italic">
                          {talent.category.replace('_', ' ')}
                        </span>
                        <span className="text-[9px] font-black text-gray-500 uppercase tracking-widest italic group-hover:text-white/60 transition-colors">
                          {talent.experience_years}Y EXPERIENCE
                        </span>
                      </div>
                      <h3 className="text-3xl font-black text-white leading-[0.9] tracking-tighter uppercase group-hover:text-brand-gold transition-colors duration-500 mb-3">
                        {talent.profiles.full_name}
                      </h3>
                      <div className="flex items-center gap-2 text-[10px] text-gray-600 font-black tracking-widest uppercase italic group-hover:text-gray-400">
                        <MapPin className="w-3.5 h-3.5 text-brand-gold" />
                        {talent.profiles.city || 'Regional'}
                      </div>
                    </div>
                  </div>

                  {/* Hover Details Expansion */}
                  <div className="px-10 pb-10 pt-0 h-0 group-hover:h-auto overflow-hidden opacity-0 group-hover:opacity-100 transition-all duration-700">
                    <div className="flex flex-wrap gap-2 mb-8">
                      {talent.skills.slice(0, 3).map((skill, idx) => (
                        <span key={idx} className="text-[9px] font-black text-gray-600 uppercase tracking-[0.2em] border border-white/5 px-3 py-1.5 rounded-xl group-hover:border-brand-gold/20 group-hover:text-white transition-all">
                          {skill}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center justify-between pt-8 border-t border-white/5">
                      <div className="flex flex-col">
                        <span className="text-[8px] text-gray-700 uppercase tracking-widest font-black mb-1 italic">Day Rate</span>
                        <span className="font-black text-brand-gold text-xl italic tracking-tighter">
                          {talent.daily_rate ? `PKR ${talent.daily_rate.toLocaleString()}` : 'RESERVED'}
                        </span>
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

      {/* Talent Profile Modal */}
      <AnimatePresence>
        {selectedTalent && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/95 backdrop-blur-2xl flex items-center justify-center z-[100] p-0 sm:p-10"
            onClick={() => setSelectedTalent(null)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 100, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 100, opacity: 0 }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="bg-black/60 border border-white/10 rounded-[4rem] max-w-7xl w-full max-h-[95vh] lg:max-h-[90vh] overflow-hidden shadow-[0_100px_200px_-50px_rgba(0,0,0,1)] relative"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 h-full overflow-y-auto lg:overflow-hidden">
                {/* Profile Visuals */}
                <div className="lg:col-span-6 relative aspect-[4/5] lg:aspect-auto overflow-hidden">
                  {selectedTalent.portfolio_images[0] ? (
                    <motion.img
                      initial={{ scale: 1.2, opacity: 0 }}
                      animate={{ scale: 1, opacity: 0.6 }}
                      src={selectedTalent.portfolio_images[0]}
                      alt={selectedTalent.profiles.full_name}
                      className="w-full h-full object-cover grayscale brightness-75 transition-all duration-1000"
                    />
                  ) : (
                    <div className="w-full h-full bg-zinc-900 flex items-center justify-center">
                      <User className="w-32 h-32 text-white/5" />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>

                  <div className="absolute top-12 left-12">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-12 h-px bg-brand-gold/50" />
                      <span className="text-[10px] font-black text-brand-gold uppercase tracking-[0.5em] italic">PROFILE ID #{selectedTalent.id.slice(0, 8)}</span>
                    </div>
                  </div>

                  <div className="absolute bottom-16 left-16 right-16">
                    <motion.div
                      initial={{ opacity: 0, x: -40 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 }}
                    >
                      <h2 className="text-6xl sm:text-8xl lg:text-9xl font-black text-white leading-[0.85] tracking-[ -0.05em] uppercase mb-8 italic">
                        {selectedTalent.profiles.full_name.split(' ')[0]} <br />
                        <span className="text-brand-gold not-italic">{selectedTalent.profiles.full_name.split(' ')[1] || ''}</span>
                      </h2>
                      <div className="flex flex-wrap items-center gap-6">
                        <span className="bg-brand-gold text-black px-6 py-2 rounded-2xl text-[10px] font-black uppercase tracking-[0.3em] italic shadow-2xl">
                          {selectedTalent.category.replace('_', ' ')}
                        </span>
                        <div className="h-6 w-px bg-white/10 mx-2" />
                        <span className="flex items-center gap-3 text-gray-500 font-black text-[10px] uppercase tracking-[0.4em] italic">
                          <MapPin className="w-4 h-4 text-brand-gold" />
                          {selectedTalent.profiles.city || 'PAKISTAN'}
                        </span>
                      </div>
                    </motion.div>
                  </div>
                </div>

                {/* Professional Details */}
                <div className="lg:col-span-6 p-12 lg:p-24 overflow-y-auto luxury-scroll bg-transparent relative flex flex-col justify-center">
                  <button
                    onClick={() => setSelectedTalent(null)}
                    className="absolute right-8 top-8 z-20 rounded-full border border-white/10 bg-black/50 p-4 text-white shadow-2xl transition-all group hover:bg-brand-gold hover:text-black backdrop-blur-xl"
                    title="Close Member View"
                    aria-label="Close"
                  >
                    <X className="h-6 w-6 transition-transform duration-500 group-hover:rotate-90" />
                  </button>

                  <div className="space-y-16">
                    <div className="grid grid-cols-2 gap-12">
                      <div>
                        <h4 className="text-[10px] font-black text-gray-700 uppercase tracking-[0.4em] mb-4 italic">Experience</h4>
                        <div className="text-5xl font-black text-white italic tracking-tighter uppercase leading-none">
                          {selectedTalent.experience_years}Y <span className="text-xs font-black not-italic text-brand-gold/40 block mt-2">Verified Years</span>
                        </div>
                      </div>
                      <div>
                        <h4 className="text-[10px] font-black text-gray-700 uppercase tracking-[0.4em] mb-4 italic">Estimated Rate</h4>
                        <div className="text-4xl font-black text-brand-gold italic tracking-tighter uppercase leading-none">
                          {selectedTalent.daily_rate ? `PKR ${selectedTalent.daily_rate.toLocaleString()}` : "RESERVED"}
                          <span className="text-[10px] font-black not-italic text-gray-600 block mt-2 uppercase tracking-widest">Base Daily Rate</span>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-8">
                      <div className="flex items-center gap-4">
                        <h4 className="text-[10px] font-black text-gray-700 uppercase tracking-[0.4em] italic">Skills & Expertise</h4>
                        <div className="h-px flex-1 bg-white/5" />
                      </div>
                      <div className="flex flex-wrap gap-4">
                        {selectedTalent.skills.map((skill, idx) => (
                          <span key={idx} className="px-6 py-3 bg-white/5 text-gray-400 text-[10px] font-black uppercase tracking-[0.2em] rounded-2xl border border-white/5 hover:border-brand-gold/30 hover:text-white transition-all duration-500">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-8">
                      <h4 className="text-[10px] font-black text-gray-700 uppercase tracking-[0.4em] italic">Actions</h4>
                      <div className="flex flex-col sm:flex-row gap-6">
                        <motion.button
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => { setGalleryImages(selectedTalent.portfolio_images); setShowGallery(true); }}
                          className="flex-1 px-10 py-6 bg-black/40 border border-white/10 text-white rounded-[2rem] font-black uppercase tracking-[0.3em] text-[10px] hover:bg-white/5 transition-all flex items-center justify-center gap-4 group italic shadow-3xl"
                        >
                          <ImageIcon className="w-4 h-4 text-brand-gold group-hover:scale-110 transition-transform" />
                          View Portfolio
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => handleBooking(selectedTalent.id)}
                          className="flex-1 px-10 py-6 bg-white text-black rounded-[2rem] font-black uppercase tracking-[0.3em] text-[10px] shadow-3xl hover:bg-brand-gold transition-all flex items-center justify-center gap-4 italic"
                        >
                          <Calendar className="w-4 h-4" />
                          Book Talent
                        </motion.button>
                      </div>
                    </div>

                    <div className="pt-10 flex items-center gap-4 opacity-30">
                      <Info className="w-4 h-4 text-brand-gold" />
                      <p className="text-[9px] font-black uppercase tracking-[0.2em] text-gray-500">Subject to standard industry contracts. All talent verified by Sungat.</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Image Gallery */}
      {showGallery && galleryImages.length > 0 && (
        <ImageGallery
          images={galleryImages}
          onClose={() => setShowGallery(false)}
          title={selectedTalent?.profiles.full_name}
        />
      )}
    </div>
  );
});
