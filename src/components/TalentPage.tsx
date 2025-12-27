import { useEffect, useState } from 'react';
import { Filter, Star, MapPin, User, Calendar, Image as ImageIcon, Briefcase, Zap, X } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { mockTalents } from '../data/mockData';
import { NoTalent, NoResultsFound } from './EmptyState';
import { ImageGallery } from './ImageGallery';
import { SkeletonTalentCard } from './Skeleton';
import { AdvancedSearch, SearchFilters } from './AdvancedSearch';
import { Spotlight } from './Spotlight';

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

export function TalentPage() {
  const [talents, setTalents] = useState<TalentProfile[]>([]);
  const [filteredTalents, setFilteredTalents] = useState<TalentProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedTalent, setSelectedTalent] = useState<TalentProfile | null>(null);
  const [searchFilters, setSearchFilters] = useState<SearchFilters>({ query: '', sortBy: 'relevance' });
  const [galleryImages, setGalleryImages] = useState<string[]>([]);
  const [showGallery, setShowGallery] = useState(false);
  const { user } = useAuth();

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

  useEffect(() => {
    let filtered = talents;

    // Filter by Category
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(t => t.category === selectedCategory);
    }

    // Advanced Filters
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
      filtered = filtered.filter(t =>
        searchFilters.skills.every((s: string) => t.skills.includes(s))
      );
    }

    if (searchFilters.rating) {
      filtered = filtered.filter(t => (t.rating || 0) >= searchFilters.rating);
    }

    // Sorting
    if (searchFilters.sortBy === 'rating') {
      filtered.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    } else if (searchFilters.sortBy === 'price') {
      filtered.sort((a, b) => (a.daily_rate || 0) - (b.daily_rate || 0));
    } else if (searchFilters.sortBy === 'recent') {
      // Assuming created_at or just reliable ID sort for now if no date field explicit in interface (mock has it?)
      // The fetch already sorts by created_at desc, so default is recent.
    }

    setFilteredTalents(filtered);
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
        console.warn('Supabase error, using mock data:', error.message);
        setTalents(mockTalents);
        setFilteredTalents(mockTalents);
        return;
      }

      if (!data || data.length === 0) {
        setTalents(mockTalents);
        setFilteredTalents(mockTalents);
      } else {
        setTalents(data);
        setFilteredTalents(data);
      }
    } catch (error) {
      console.error('Error fetching talents:', error);
      // Fallback to mock data on catastrophic failure too
      setTalents(mockTalents);
      setFilteredTalents(mockTalents);
    } finally {
      setLoading(false);
    }
  };

  const handleBooking = async (talentId: string) => {
    if (!user) {
      alert('Please sign in to book talent');
      return;
    }

    const startDate = prompt('Enter start date (YYYY-MM-DD):');
    const endDate = prompt('Enter end date (YYYY-MM-DD):');
    const message = prompt('Add a message (optional):');

    if (!startDate || !endDate) return;

    try {
      const { error } = await supabase.from('bookings').insert({
        client_id: user.id,
        talent_id: talentId,
        start_date: startDate,
        end_date: endDate,
        message: message || null,
        status: 'pending',
      });

      if (error) throw error;
      alert('Booking request sent successfully!');
      setSelectedTalent(null);
    } catch (error) {
      console.error('Error creating booking:', error);
      alert('Failed to create booking. Please try again.');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-void font-body">
        <div className="max-w-7xl mx-auto px-4 py-8 sm:py-12 lg:py-16 mt-20">
          <div className="mb-10 animate-pulse">
            <div className="h-12 w-3/4 bg-white/5 rounded-3xl mb-6"></div>
            <div className="h-8 w-1/2 bg-white/5 rounded-2xl mb-12"></div>
            <div className="flex gap-4">
              <div className="h-10 w-32 bg-white/5 rounded-full"></div>
              <div className="h-10 w-32 bg-white/5 rounded-full"></div>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <SkeletonTalentCard key={i} />
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Derive available filters
  const availableSkills = Array.from(new Set(talents.flatMap(t => t.skills))).slice(0, 15);
  const availableLocations = Array.from(new Set(talents.map(t => t.profiles.city).filter(Boolean) as string[]));

  return (
    <div className="min-h-screen bg-void font-body relative overflow-hidden">
      {/* Background */}
      <Spotlight className="absolute inset-0 pointer-events-none" size={1000} color="rgba(34, 197, 94, 0.05)">
        <div />
      </Spotlight>
      <div className="absolute inset-0 pattern-grid-white opacity-[0.02] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 py-8 sm:py-12 lg:py-16 relative z-10">
        {/* Header & Search */}
        <div className="mb-12">
          <div className="flex flex-col gap-6 mb-10">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-white/5 rounded-2xl border border-white/10">
                <Briefcase className="w-6 h-6 text-tv-green" />
              </div>
              <div>
                <h1 className="text-4xl md:text-5xl font-display font-black text-white italic tracking-tighter uppercase relative inline-block">
                  Access Talent
                  <div className="absolute -bottom-2 left-0 w-full h-1 bg-tv-green transform skew-x-[-15deg]"></div>
                </h1>
              </div>
            </div>
            <p className="text-script text-lg max-w-2xl leading-relaxed">
              Connect with the industry's most elite professionals. Filter by skill, location, and rating to find your perfect cast and crew.
            </p>
          </div>

          <AdvancedSearch
            onSearch={setSearchFilters}
            availableSkills={availableSkills}
            availableLocations={availableLocations}
            placeholder="Search by name, production, or skill..."
          />
        </div>

        {/* Categories */}
        <div className="mb-10 relative">
          <div className="flex items-center gap-3 overflow-x-auto pb-4 scrollbar-hide snap-x luxury-scroll -mx-4 px-4 sm:mx-0 sm:px-0">
            <div className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-xl border border-white/10 text-xs font-black uppercase tracking-widest text-gray-400 whitespace-nowrap">
              <Filter className="w-3.5 h-3.5" />
              <span>Filter By Role</span>
            </div>
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-5 py-2.5 rounded-xl font-black text-[10px] uppercase tracking-[0.15em] transition-all duration-300 whitespace-nowrap snap-start border ${selectedCategory === category.id
                  ? 'bg-white text-black border-white shadow-glow-white translate-y-[-2px]'
                  : 'bg-white/5 text-gray-500 border-white/5 hover:border-white/20 hover:text-white'
                  }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>



        {talents.length === 0 ? (
          <NoTalent />
        ) : filteredTalents.length === 0 ? (
          <NoResultsFound onClear={() => setSelectedCategory('all')} />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredTalents.map((talent) => (
              <div
                key={talent.id}
                className="group bg-white/5 rounded-3xl border border-white/5 hover:border-tv-green/30 transition-all duration-500 overflow-hidden cursor-pointer relative hover:transform hover:scale-[1.02] shadow-lg hover:shadow-tv-green/10"
                onClick={() => setSelectedTalent(talent)}
              >
                <div className="aspect-[3/4] bg-white/5 relative overflow-hidden">
                  {talent.portfolio_images[0] ? (
                    <img
                      src={talent.portfolio_images[0]}
                      alt={talent.profiles.full_name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-white/5">
                      <User className="w-16 h-16 text-white/20" />
                    </div>
                  )}
                  {talent.featured && (
                    <div className="absolute top-3 right-3 bg-tv-green text-black px-3 py-1 rounded-full flex items-center gap-1 text-[10px] font-black uppercase tracking-widest shadow-glow-tv-green">
                      <Star className="w-3 h-3 fill-black" />
                      <span>Elite</span>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-void via-void/50 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-300"></div>
                </div>

                <div className="absolute bottom-0 left-0 w-full p-6">
                  <div className="transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-[9px] font-black text-black bg-white/90 backdrop-blur px-2 py-0.5 rounded uppercase tracking-wider">
                        {talent.category.replace('_', ' ')}
                      </span>
                      {talent.experience_years && (
                        <span className="text-[9px] font-bold text-tv-green uppercase tracking-wider">
                          {talent.experience_years}Y Exp
                        </span>
                      )}
                    </div>

                    <h3 className="font-display font-black text-xl text-white mb-1 group-hover:text-tv-green transition-colors">
                      {talent.profiles.full_name}
                    </h3>

                    {talent.profiles.city && (
                      <div className="flex items-center gap-1.5 text-gray-400 mb-4">
                        <MapPin className="w-3.5 h-3.5" />
                        <span className="text-xs font-bold uppercase tracking-wide">{talent.profiles.city}</span>
                      </div>
                    )}

                    <div className="flex flex-wrap gap-1.5 mb-0 h-0 group-hover:h-auto overflow-hidden group-hover:mb-4 opacity-0 group-hover:opacity-100 transition-all duration-500">
                      {talent.skills.slice(0, 3).map((skill, idx) => (
                        <span key={idx} className="px-2 py-0.5 bg-white/10 text-white/80 text-[9px] font-bold uppercase tracking-wider rounded border border-white/10">
                          {skill}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                      <div>
                        <p className="text-[8px] font-black text-gray-500 uppercase tracking-widest">Rate</p>
                        <p className="text-sm font-black text-white">PKR {talent.daily_rate?.toLocaleString()}</p>
                      </div>
                      <div className="flex items-center gap-1 bg-white/10 px-2 py-1 rounded-lg">
                        <Star className="w-3 h-3 text-tv-green fill-tv-green" />
                        <span className="text-xs font-bold text-white">4.9</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {selectedTalent && (
        <div
          className="fixed inset-0 bg-black/90 backdrop-blur-xl flex items-end sm:items-center justify-center z-50 p-0 sm:p-4 transition-all"
          onClick={() => setSelectedTalent(null)}
        >
          <div
            className="bg-cinema rounded-t-[2.5rem] sm:rounded-3xl max-w-2xl w-full max-h-[95vh] sm:max-h-[90vh] overflow-y-auto shadow-2xl overflow-hidden animate-slide-up sm:animate-scale-in border border-white/10"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Mobile Pull Bar */}
            <div className="sm:hidden flex justify-center py-4 absolute top-0 inset-x-0 z-10">
              <div className="w-12 h-1.5 bg-white/40 rounded-full" />
            </div>

            <div className="aspect-[4/5] sm:aspect-video bg-gray-900 relative">
              {selectedTalent.portfolio_images[0] ? (
                <img
                  src={selectedTalent.portfolio_images[0]}
                  alt={selectedTalent.profiles.full_name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <User className="w-32 h-32 text-white/20" />
                </div>
              )}

              <button
                className="absolute top-4 right-4 z-20 bg-black/50 backdrop-blur-md p-2 rounded-full hover:bg-black/80 transition-colors border border-white/10"
                onClick={() => setSelectedTalent(null)}
                aria-label="Close"
              >
                <X className="w-6 h-6 text-white" />
              </button>

              <div className="absolute inset-0 bg-gradient-to-t from-cinema via-transparent to-transparent"></div>

              <div className="absolute bottom-0 left-0 w-full p-8">
                <h3 className="text-4xl sm:text-5xl font-display font-black text-white mb-2 tracking-tighter">
                  {selectedTalent.profiles.full_name}
                </h3>
                <div className="inline-flex items-center gap-3">
                  <span className="bg-tv-green text-black px-3 py-1 rounded-lg text-xs font-black uppercase tracking-widest shadow-glow-tv-green">
                    {selectedTalent.category.replace('_', ' ')}
                  </span>
                  <span className="text-sm font-bold text-gray-400 uppercase tracking-widest">
                    ID: #{selectedTalent.id.slice(0, 5)}
                  </span>
                </div>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-8">
                  {/* Experience Section */}
                  <div className="bg-white/5 p-6 rounded-2xl border border-white/5">
                    <div className="flex items-center gap-3 mb-4">
                      <Zap className="w-5 h-5 text-tv-green" />
                      <h4 className="font-black text-white uppercase text-xs tracking-[0.2em]">Experience</h4>
                    </div>
                    <p className="text-white text-2xl font-display font-bold">
                      {selectedTalent.experience_years} <span className="text-sm text-gray-500 font-normal">Years in Industry</span>
                    </p>
                  </div>

                  {/* Languages */}
                  {selectedTalent.languages && selectedTalent.languages.length > 0 && (
                    <div>
                      <h4 className="font-black text-gray-500 mb-4 uppercase text-xs tracking-[0.2em] px-2">Languages</h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedTalent.languages.map((lang, idx) => (
                          <span key={idx} className="text-xs font-bold text-white bg-white/5 px-4 py-2 rounded-xl border border-white/5 uppercase tracking-wider">
                            {lang}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="space-y-8">
                  {/* Rate */}
                  {selectedTalent.daily_rate && (
                    <div className="bg-white/5 p-6 rounded-2xl border border-white/5">
                      <div className="flex items-center gap-3 mb-4">
                        <Briefcase className="w-5 h-5 text-tv-green" />
                        <h4 className="font-black text-white uppercase text-xs tracking-[0.2em]">Day Rate</h4>
                      </div>
                      <p className="text-white text-3xl font-display font-black">
                        PKR {selectedTalent.daily_rate.toLocaleString()}
                      </p>
                    </div>
                  )}

                  {/* Skills */}
                  {selectedTalent.skills && selectedTalent.skills.length > 0 && (
                    <div>
                      <h4 className="font-black text-gray-500 mb-4 uppercase text-xs tracking-[0.2em] px-2">Expertise</h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedTalent.skills.map((skill, idx) => (
                          <span
                            key={idx}
                            className="px-3 py-1.5 bg-white text-black text-[10px] font-black uppercase tracking-widest rounded-lg shadow-glow-white"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                {selectedTalent.portfolio_images && selectedTalent.portfolio_images.length > 0 && (
                  <button
                    onClick={() => {
                      setGalleryImages(selectedTalent.portfolio_images);
                      setShowGallery(true);
                    }}
                    className="group relative bg-transparent text-white py-4 rounded-xl font-black transition-all duration-300 border border-white/20 hover:border-white flex items-center justify-center space-x-3 text-sm uppercase tracking-widest overflow-hidden hover:bg-white/5"
                  >
                    <ImageIcon className="w-5 h-5" />
                    <span>View Portfolio</span>
                  </button>
                )}
                <button
                  onClick={() => handleBooking(selectedTalent.id)}
                  className="bg-white text-black py-4 rounded-xl font-black hover:scale-[1.02] transition-all duration-300 shadow-glow-white flex items-center justify-center space-x-3 text-sm uppercase tracking-widest relative group overflow-hidden"
                >
                  <div className="absolute inset-0 bg-tv-green translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                  <Calendar className="w-5 h-5 relative z-10" />
                  <span className="relative z-10">Instant Book</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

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
}
