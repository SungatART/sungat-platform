import { useEffect, useState, useMemo, memo } from 'react';
import { Filter, Star, MapPin, User, Calendar, Image as ImageIcon, X, Sparkles, ChevronRight, Search, Info, Award, Globe } from 'lucide-react';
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
  const [isBooking, setIsBooking] = useState(false);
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

  const handleBookingClick = () => {
    if (!user) {
      showWarning('Please sign in to book talent');
      return;
    }
    setIsBooking(true);
  };

  const submitBooking = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!user || !selectedTalent) return;

    const formData = new FormData(e.currentTarget);
    const startDate = formData.get('startDate') as string;
    const endDate = formData.get('endDate') as string;
    const notes = formData.get('notes') as string;

    if (!startDate || !endDate) {
      showError('Please select both start and end dates');
      return;
    }

    try {
      const { error } = await supabase.from('bookings').insert({
        client_id: user.id,
        talent_id: selectedTalent.id,
        start_date: startDate,
        end_date: endDate,
        notes: notes,
        status: 'pending',
      });
      if (!error) {
        showSuccess('Booking request sent successfully!');
        setIsBooking(false);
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
              borderTopColor: ["#39FF14", "#FFFFFF", "#39FF14"]
            }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
            className="w-16 h-16 border-4 border-white/5 border-t-brand-gold rounded-full mx-auto mb-6"
          />
          <p className="text-gray-500 font-bold uppercase tracking-[0.2em] text-[10px] animate-pulse">Accessing Talent Directory...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-transparent pt-32 pb-24 font-body text-white relative overflow-hidden">
      <Spotlight className="absolute inset-0 pointer-events-none" size={1400} color="rgba(57, 255, 20, 0.03)">
        <div />
      </Spotlight>

      {/* Subtle Background Ornaments */}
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
            className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/5 backdrop-blur-xl border border-white/10 rounded-full mb-8 shadow-2xl"
          >
            <Sparkles className="w-3.5 h-3.5 text-brand-gold animate-pulse" />
            <span className="text-gray-300 font-bold uppercase tracking-[0.2em] text-[11px]">Premium Talent Network</span>
          </motion.div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12">
            <div className="max-w-4xl">
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-5xl sm:text-6xl md:text-8xl lg:text-[7rem] font-black mb-6 tracking-tighter leading-[0.9] text-white"
              >
                THE <span className="text-brand-gold">TALENT</span> <br />
                DIRECTORY
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="text-xl md:text-2xl text-gray-400 max-w-2xl font-medium leading-relaxed"
              >
                Discover and book verified professionals.
                <span className="text-gray-300"> A curated selection of Pakistan's finest creative talent.</span>
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="hidden lg:flex items-center gap-6 bg-zinc-950/40 backdrop-blur-3xl border border-white/5 p-6 rounded-[2.5rem] shadow-2xl"
            >
              <div className="w-16 h-16 bg-brand-gold rounded-2xl flex items-center justify-center shadow-2xl shadow-brand-gold/20">
                <User className="w-8 h-8 text-black" />
              </div>
              <div>
                <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-gray-500 mb-1">Active Professionals</div>
                <div className="text-3xl font-bold text-white tracking-tight">{talents.length}+ Verified</div>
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
            className="bg-zinc-950/40 backdrop-blur-3xl border border-white/5 p-3 rounded-[2.5rem] shadow-xl relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 p-10 opacity-5 pointer-events-none group-hover:opacity-10 transition-opacity">
              <Search className="w-32 h-32 text-white" />
            </div>
            <AdvancedSearch
              onSearch={setSearchFilters}
              availableSkills={availableSkills}
              availableLocations={availableLocations}
              placeholder="Search by Name, Skill, or Location..."
            />
          </motion.div>

          <div className="flex items-center gap-3 overflow-x-auto pb-6 scrollbar-hide -mx-4 px-4 sm:mx-0 sm:px-0">
            <div className="flex items-center gap-3 px-6 py-4 bg-zinc-900 backdrop-blur-3xl text-gray-400 border border-white/5 rounded-2xl text-[10px] font-bold uppercase tracking-[0.2em]">
              <Filter className="w-4 h-4 text-brand-gold" />
              <span>Quick Filter</span>
            </div>
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-8 py-4 rounded-2xl font-bold text-[11px] uppercase tracking-[0.15em] transition-all duration-300 whitespace-nowrap border ${selectedCategory === category.id
                  ? 'bg-brand-gold text-black border-brand-gold shadow-lg shadow-brand-gold/20'
                  : 'bg-zinc-900 text-gray-500 border-white/5 hover:border-white/20 hover:text-white'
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
              className="text-center py-40 bg-zinc-950/40 backdrop-blur-3xl rounded-[3rem] border border-white/5 shadow-2xl"
            >
              <NoResultsFound onClear={() => setSelectedCategory('all')} />
            </motion.div>
          ) : (
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
            >
              {filteredTalents.map((talent) => (
                <motion.div
                  key={talent.id}
                  variants={cardVariants}
                  whileHover={{ y: -8 }}
                  className="group relative bg-zinc-900 rounded-[2.5rem] border border-white/5 hover:border-brand-gold/50 transition-all duration-500 overflow-hidden cursor-pointer shadow-xl hover:shadow-2xl hover:shadow-brand-gold/5"
                  onClick={() => setSelectedTalent(talent)}
                >
                  <div className="aspect-[4/5] relative overflow-hidden">
                    {talent.portfolio_images[0] ? (
                      <img
                        src={talent.portfolio_images[0]}
                        alt={talent.profiles.full_name}
                        loading="lazy"
                        className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105 grayscale group-hover:grayscale-0 opacity-80 group-hover:opacity-100"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-zinc-800">
                        <User className="w-20 h-20 text-white/10" />
                      </div>
                    )}

                    {talent.featured && (
                      <div className="absolute top-5 right-5 bg-brand-gold text-black px-3 py-1 rounded-full flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest shadow-lg">
                        <Award className="w-3 h-3 fill-black" />
                        Top Rated
                      </div>
                    )}

                    <div className="absolute inset-x-0 bottom-0 h-3/4 bg-gradient-to-t from-zinc-950 via-zinc-950/80 to-transparent opacity-90 group-hover:opacity-100 transition-opacity"></div>

                    <div className="absolute bottom-8 left-8 right-8">
                      <div className="flex items-center gap-2 mb-3">
                        <span className="text-[9px] font-bold text-black bg-white/90 backdrop-blur px-2.5 py-1 rounded-lg uppercase tracking-wider">
                          {talent.category.replace('_', ' ')}
                        </span>
                      </div>
                      <h3 className="text-2xl font-bold text-white tracking-tight leading-tight mb-2 group-hover:text-brand-gold transition-colors">
                        {talent.profiles.full_name}
                      </h3>
                      <div className="flex items-center gap-2 text-[11px] text-gray-400 font-medium tracking-wide">
                        <MapPin className="w-3.5 h-3.5 text-brand-gold/80" />
                        {talent.profiles.city || 'Pakistan'}
                      </div>
                    </div>
                  </div>

                  {/* Hover Details Expansion - Visible always on touch/mobile via simple layout or only on desktop hover */}
                  <div className="px-6 pb-6 pt-0 h-auto lg:h-0 lg:opacity-0 lg:group-hover:h-auto lg:group-hover:opacity-100 transition-all duration-500 overflow-hidden">
                    <div className="h-px w-full bg-white/10 mb-4 hidden lg:block" />
                    <div className="flex flex-wrap gap-2 mb-4">
                      {talent.skills.slice(0, 3).map((skill, idx) => (
                        <span key={idx} className="text-[10px] font-medium text-gray-400 border border-white/10 px-2 py-1 rounded-md">
                          {skill}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex flex-col">
                        <span className="text-[9px] text-gray-500 uppercase tracking-widest font-bold">Daily Rate</span>
                        <span className="font-bold text-white text-lg">
                          {talent.daily_rate ? `PKR ${talent.daily_rate.toLocaleString()}` : 'Contact'}
                        </span>
                      </div>
                      <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-white lg:group-hover:bg-brand-gold lg:group-hover:text-black lg:group-hover:border-brand-gold transition-all">
                        <ChevronRight className="w-4 h-4" />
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
            className="fixed inset-0 bg-black/90 backdrop-blur-xl flex items-center justify-center z-[100] p-4 sm:p-8 overflow-y-auto"
            onClick={() => { setSelectedTalent(null); setIsBooking(false); }}
          >
            <motion.div
              initial={{ scale: 0.95, y: 50, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 50, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="bg-zinc-950 border border-white/10 rounded-[2.5rem] max-w-6xl w-full max-h-[90vh] overflow-hidden shadow-2xl relative flex flex-col lg:flex-row my-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => { setSelectedTalent(null); setIsBooking(false); }}
                className="absolute top-6 right-6 z-50 bg-black/50 hover:bg-white text-white hover:text-black p-2 rounded-full transition-all border border-white/10 group"
                aria-label="Close"
              >
                <X className="w-6 h-6 group-hover:rotate-90 transition-transform duration-500" />
              </button>

              {/* Left Side: Visuals */}
              <div className="lg:w-5/12 relative h-64 lg:h-auto flex-shrink-0">
                {selectedTalent.portfolio_images[0] ? (
                  <img
                    src={selectedTalent.portfolio_images[0]}
                    alt={selectedTalent.profiles.full_name}
                    className="w-full h-full object-cover grayscale brightness-75 contrast-125 selection:bg-none pointer-events-none"
                  />
                ) : (
                  <div className="w-full h-full bg-zinc-900 flex items-center justify-center">
                    <User className="w-24 h-24 text-white/5" />
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-zinc-950" />

                <div className="absolute bottom-0 left-0 p-8 lg:p-10 w-full">
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-gold text-black rounded-full text-[10px] font-black uppercase tracking-widest mb-4 shadow-lg">
                    <Star className="w-3 h-3 fill-black" />
                    {selectedTalent.category.replace('_', ' ')}
                  </div>
                  <h2 className="text-4xl lg:text-5xl xl:text-6xl font-black text-white leading-none uppercase tracking-tight mb-2">
                    {selectedTalent.profiles.full_name}
                  </h2>
                  <div className="flex items-center gap-2 text-gray-400 font-bold text-xs uppercase tracking-widest">
                    <MapPin className="w-4 h-4 text-brand-gold" />
                    {selectedTalent.profiles.city || 'Pakistan'}
                  </div>
                </div>
              </div>

              {/* Right Side: Details or Booking Form */}
              <div className="lg:w-7/12 p-8 lg:p-12 overflow-y-auto bg-zinc-950 flex flex-col h-full min-h-[500px]">
                <AnimatePresence mode="wait">
                  {!isBooking ? (
                    <motion.div
                      key="details"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="flex flex-col h-full"
                    >
                      <div className="space-y-10 flex-1">
                        {/* Stats Grid */}
                        <div className="grid grid-cols-2 gap-4 sm:gap-8 py-6 border-b border-white/5">
                          <div className="bg-white/5 rounded-2xl p-4 sm:p-6 border border-white/5">
                            <h4 className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2">Experience</h4>
                            <div className="text-3xl sm:text-4xl font-black text-white">{selectedTalent.experience_years} <span className="text-sm text-gray-600 font-bold">YRS</span></div>
                          </div>
                          <div className="bg-white/5 rounded-2xl p-4 sm:p-6 border border-white/5">
                            <h4 className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2">Base Rate</h4>
                            <div className="text-2xl sm:text-3xl font-black text-brand-gold truncate">
                              {selectedTalent.daily_rate ? `PKR ${selectedTalent.daily_rate.toLocaleString()}` : "Inquire"}
                            </div>
                          </div>
                        </div>

                        {/* Skills */}
                        <div className="space-y-4">
                          <h4 className="text-[11px] font-bold text-white uppercase tracking-widest flex items-center gap-2">
                            <Award className="w-4 h-4 text-brand-gold" /> Expertise
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {selectedTalent.skills.map((skill, idx) => (
                              <span key={idx} className="px-4 py-2 bg-zinc-900 text-gray-300 text-[10px] font-bold uppercase tracking-wider rounded-xl border border-white/10 hover:border-brand-gold/30 hover:text-white transition-colors cursor-default">
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Languages */}
                        {selectedTalent.languages && (
                          <div className="space-y-4">
                            <h4 className="text-[11px] font-bold text-white uppercase tracking-widest flex items-center gap-2">
                              <Globe className="w-4 h-4 text-brand-gold" /> Languages
                            </h4>
                            <div className="flex flex-wrap gap-2">
                              {selectedTalent.languages.map((lang, idx) => (
                                <span key={idx} className="px-3 py-1.5 bg-black text-gray-500 text-[10px] font-bold uppercase tracking-wider rounded-lg border border-white/5">
                                  {lang}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Actions */}
                      <div className="pt-10 mt-auto grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <button
                          onClick={() => { setGalleryImages(selectedTalent.portfolio_images); setShowGallery(true); }}
                          className="px-6 py-4 rounded-2xl border border-white/10 text-white font-bold uppercase tracking-widest text-xs hover:bg-white/5 transition-all flex items-center justify-center gap-2 group"
                        >
                          <ImageIcon className="w-4 h-4 text-gray-500 group-hover:text-white transition-colors" />
                          View Portfolio
                        </button>
                        <button
                          onClick={handleBookingClick}
                          className="px-6 py-4 rounded-2xl bg-white text-black font-black uppercase tracking-widest text-xs hover:bg-brand-gold transition-all shadow-lg flex items-center justify-center gap-2 hover:scale-105 active:scale-95 duration-300"
                        >
                          <Calendar className="w-4 h-4" />
                          Book Now
                        </button>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="booking-form"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="flex flex-col h-full"
                    >
                      <div className="flex items-center gap-4 mb-8">
                        <button
                          onClick={() => setIsBooking(false)}
                          className="p-2 -ml-2 rounded-full hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
                        >
                          <ChevronRight className="w-6 h-6 rotate-180" />
                        </button>
                        <h3 className="text-2xl font-black text-white uppercase tracking-tight">Booking Request</h3>
                      </div>

                      <form onSubmit={submitBooking} className="space-y-6 flex-1 flex flex-col">
                        <div className="grid grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Start Date</label>
                            <input
                              type="date"
                              name="startDate"
                              required
                              className="w-full bg-zinc-900/50 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-brand-gold/50 focus:ring-1 focus:ring-brand-gold/50 transition-all"
                            />
                          </div>
                          <div className="space-y-2">
                            <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">End Date</label>
                            <input
                              type="date"
                              name="endDate"
                              required
                              className="w-full bg-zinc-900/50 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-brand-gold/50 focus:ring-1 focus:ring-brand-gold/50 transition-all mb-4/5"
                            />
                          </div>
                        </div>

                        <div className="space-y-2 flex-1">
                          <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Project Details</label>
                          <textarea
                            name="notes"
                            required
                            placeholder="Describe your project, requirements, and any specific details for the talent..."
                            className="w-full h-full min-h-[150px] bg-zinc-900/50 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-brand-gold/50 focus:ring-1 focus:ring-brand-gold/50 transition-all resize-none"
                          ></textarea>
                        </div>

                        <div className="pt-4">
                          <button
                            type="submit"
                            className="w-full py-5 rounded-2xl bg-brand-gold text-black font-black uppercase tracking-widest text-sm hover:bg-white transition-all shadow-lg flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-[0.98] duration-300"
                          >
                            <Sparkles className="w-4 h-4" />
                            Submit Request
                          </button>
                          <p className="text-center text-[10px] text-gray-600 mt-4 uppercase tracking-widest">
                            No payment required at this stage
                          </p>
                        </div>
                      </form>
                    </motion.div>
                  )}
                </AnimatePresence>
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
