import { useEffect, useState } from 'react';
import { Filter, Star, MapPin, User, Calendar, TrendingUp, Search, Image as ImageIcon } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { mockTalents } from '../data/mockData';
import { NoTalent, NoResultsFound } from './EmptyState';
import { ImageGallery } from './ImageGallery';
import { SkeletonTalentCard } from './Skeleton';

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
  const [searchQuery, setSearchQuery] = useState('');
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

    // Filter by Search Query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(t =>
        t.profiles.full_name.toLowerCase().includes(query) ||
        t.profiles.city?.toLowerCase().includes(query) ||
        t.skills.some(skill => skill.toLowerCase().includes(query))
      );
    }

    setFilteredTalents(filtered);
  }, [selectedCategory, searchQuery, talents]);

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
      <div className="flex-1 bg-white font-montserrat">
        <div className="relative bg-black text-white py-12 sm:py-16 lg:py-20 px-4 shadow-xl overflow-hidden">
          <div className="relative z-10 max-w-7xl mx-auto text-center">
            <div className="h-4 w-24 bg-gray-800 rounded mx-auto mb-4 animate-pulse"></div>
            <div className="h-12 sm:h-16 w-64 sm:w-96 bg-gray-800 rounded mx-auto mb-6 animate-pulse"></div>
            <div className="h-6 w-48 sm:w-64 bg-gray-800 rounded mx-auto animate-pulse"></div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 py-8 sm:py-12 lg:py-16">
          <div className="mb-10">
            <div className="h-8 w-48 bg-gray-100 rounded mb-4 animate-pulse"></div>
            <div className="h-4 w-64 bg-gray-100 rounded mb-6 animate-pulse"></div>
            <div className="h-14 w-full bg-gray-100 rounded-2xl animate-pulse"></div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
            {Array.from({ length: 8 }).map((_, i) => (
              <SkeletonTalentCard key={i} />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 bg-white font-montserrat">
      <div className="relative bg-black text-white py-12 sm:py-16 lg:py-20 px-4 shadow-xl overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1516280440614-6697288d5d38?auto=format&fit=crop&q=80&w=1920"
            alt="Talent Background"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black"></div>
        </div>
        <div className="absolute inset-0 pattern-grid-white opacity-10 z-0"></div>

        <div className="relative z-10 max-w-7xl mx-auto text-center">
          <span className="inline-block text-xs font-bold tracking-[0.3em] text-gray-400 mb-4 uppercase">Cast & Crew</span>
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black mb-6 tracking-tighter">DISCOVER TALENT</h2>
          <p className="text-gray-300 text-base sm:text-lg md:text-xl lg:text-2xl max-w-2xl mx-auto font-light leading-relaxed">
            Find the perfect professionals for your next masterpiece.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8 sm:py-12 lg:py-16">
        {/* Search and Header Info */}
        <div className="mb-10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="text-3xl sm:text-4xl font-black text-black mb-2">
                Available Talent
              </h2>
              <p className="text-gray-600">
                Browse through our curated list of professionals
              </p>
            </div>
            <div className="flex items-center gap-2 text-sm sm:text-base">
              <TrendingUp className="w-5 h-5 text-black" />
              <span className="font-semibold text-black">{filteredTalents.length} Active Profiles</span>
            </div>
          </div>

          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search talent by name, skills, or location..."
              className="w-full pl-12 pr-4 py-3 sm:py-4 border-2 border-gray-100 rounded-xl sm:rounded-2xl focus:border-black focus:outline-none transition-all text-sm sm:text-base bg-gray-50/50"
            />
          </div>
        </div>

        <div className="mb-10 relative -mx-4 px-4 sm:mx-0 sm:px-0">
          <div className="flex items-center gap-2 overflow-x-auto pb-4 scrollbar-hide snap-x luxury-scroll">
            <div className="bg-gray-100 p-2 rounded-full mr-2 flex-shrink-0 snap-start">
              <Filter className="w-5 h-5 text-gray-600" />
            </div>
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-2.5 rounded-full font-bold text-xs sm:text-sm transition-all duration-300 whitespace-nowrap snap-start border-2 ${selectedCategory === category.id
                  ? 'bg-black text-white border-black shadow-brutal translate-y-[-2px]'
                  : 'bg-white text-gray-600 border-gray-100 hover:border-black hover:text-black'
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
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
            {filteredTalents.map((talent) => (
              <div
                key={talent.id}
                className="group bg-white rounded-2xl shadow-sm hover:shadow-brutal hover:border-black border border-gray-100 transition-all duration-300 overflow-hidden cursor-pointer"
                onClick={() => setSelectedTalent(talent)}
              >
                <div className="aspect-[3/4] bg-gray-100 relative overflow-hidden">
                  {talent.portfolio_images[0] ? (
                    <img
                      src={talent.portfolio_images[0]}
                      alt={talent.profiles.full_name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gray-50">
                      <User className="w-24 h-24 text-gray-200" />
                    </div>
                  )}
                  {talent.featured && (
                    <div className="absolute top-3 right-3 bg-black text-white px-3 py-1 rounded-full flex items-center space-x-1 text-xs font-bold shadow-lg">
                      <Star className="w-3 h-3 fill-white" />
                      <span>FEATURED</span>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <div className="p-6 relative">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-xl text-black group-hover:underline decoration-2 underline-offset-4">
                      {talent.profiles.full_name}
                    </h3>
                  </div>

                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-xs font-bold text-white bg-black px-2 py-0.5 rounded uppercase tracking-wider">
                      {talent.category.replace('_', ' ')}
                    </span>
                    {talent.experience_years && (
                      <span className="text-xs font-medium text-gray-500">
                        {talent.experience_years}Y Exp.
                      </span>
                    )}
                  </div>

                  {talent.profiles.city && (
                    <div className="flex items-center space-x-2 text-sm text-gray-600 mb-4">
                      <MapPin className="w-4 h-4" />
                      <span>{talent.profiles.city}</span>
                      {talent.featured && (
                        <span className="flex items-center gap-1 px-2 py-0.5 bg-green-50 text-green-700 text-xs font-bold rounded-full border border-green-200 uppercase tracking-wide">
                          <TrendingUp className="w-3 h-3" />
                          Rising Star
                        </span>
                      )}
                    </div>
                  )}

                  <div className="flex flex-wrap gap-2 mb-6">
                    {talent.skills.slice(0, 4).map((skill, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 bg-gray-50 text-gray-600 text-[10px] font-bold rounded border border-gray-100 uppercase tracking-tighter"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <div>
                      <p className="text-[10px] text-gray-400 uppercase tracking-widest font-black">Daily Rate</p>
                      <p className="text-base font-black text-black">
                        PKR {talent.daily_rate?.toLocaleString() || 'N/A'}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] text-gray-400 uppercase tracking-widest font-black">Rating</p>
                      <div className="flex items-center gap-1">
                        <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                        <span className="text-sm font-bold text-black">4.9</span>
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
          className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-end sm:items-center justify-center z-50 p-0 sm:p-4 transition-all"
          onClick={() => setSelectedTalent(null)}
        >
          <div
            className="bg-white rounded-t-[2.5rem] sm:rounded-3xl max-w-2xl w-full max-h-[95vh] sm:max-h-[90vh] overflow-y-auto shadow-2xl overflow-hidden animate-slide-up sm:animate-scale-in"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Mobile Pull Bar */}
            <div className="sm:hidden flex justify-center py-4 absolute top-0 inset-x-0 z-10">
              <div className="w-12 h-1.5 bg-white/40 rounded-full" />
            </div>

            <div className="aspect-[4/5] sm:aspect-video bg-gray-100 relative">
              {selectedTalent.portfolio_images[0] ? (
                <img
                  src={selectedTalent.portfolio_images[0]}
                  alt={selectedTalent.profiles.full_name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <User className="w-32 h-32 text-gray-300" />
                </div>
              )}
              <button
                className="absolute top-4 right-4 z-20 bg-black/20 backdrop-blur-md p-2 rounded-full hover:bg-black/40 transition-colors"
                onClick={() => setSelectedTalent(null)}
                aria-label="Close"
              >
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent sm:hidden" />
            </div>

            <div className="p-6 sm:p-8 relative -mt-12 sm:mt-0 bg-white rounded-t-[2.5rem] sm:rounded-none">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
                <div>
                  <h3 className="text-3xl sm:text-4xl font-black text-black mb-2 tracking-tighter">
                    {selectedTalent.profiles.full_name}
                  </h3>
                  <div className="inline-flex items-center gap-2">
                    <span className="bg-black text-white px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-widest">
                      {selectedTalent.category.replace('_', ' ')}
                    </span>
                    <span className="text-sm font-bold text-gray-400 uppercase tracking-widest">
                      ID: #{selectedTalent.id.slice(0, 5)}
                    </span>
                  </div>
                </div>
                {selectedTalent.daily_rate && (
                  <div className="text-left sm:text-right border-t sm:border-t-0 border-gray-100 pt-4 sm:pt-0 w-full sm:w-auto">
                    <p className="text-3xl font-black text-black leading-none">
                      PKR {selectedTalent.daily_rate.toLocaleString()}
                    </p>
                    <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mt-1">Daily Rate</p>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
                <div className="space-y-6">
                  <div>
                    <h4 className="font-black text-black mb-3 uppercase text-xs tracking-[0.2em] border-l-4 border-black pl-3">Experience</h4>
                    <p className="text-gray-700 text-lg font-medium">{selectedTalent.experience_years} years in the industry</p>
                  </div>

                  {selectedTalent.languages && selectedTalent.languages.length > 0 && (
                    <div>
                      <h4 className="font-black text-black mb-3 uppercase text-xs tracking-[0.2em] border-l-4 border-black pl-3">Languages</h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedTalent.languages.map((lang, idx) => (
                          <span key={idx} className="text-sm font-bold text-gray-600 bg-gray-50 px-3 py-1 rounded-md border border-gray-100">
                            {lang}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {selectedTalent.skills && selectedTalent.skills.length > 0 && (
                  <div>
                    <h4 className="font-black text-black mb-3 uppercase text-xs tracking-[0.2em] border-l-4 border-black pl-3">Expertise</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedTalent.skills.map((skill, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1.5 bg-black text-white text-[10px] font-black uppercase tracking-widest rounded-lg"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-8 sm:pb-0">
                {selectedTalent.portfolio_images && selectedTalent.portfolio_images.length > 0 && (
                  <button
                    onClick={() => {
                      setGalleryImages(selectedTalent.portfolio_images);
                      setShowGallery(true);
                    }}
                    className="group relative bg-white text-black py-4 rounded-xl font-black transition-all duration-300 hover:shadow-brutal border-2 border-black flex items-center justify-center space-x-3 text-lg overflow-hidden"
                  >
                    <span className="absolute inset-0 bg-black translate-y-full group-hover:translate-y-0 transition-transform duration-300"></span>
                    <ImageIcon className="w-5 h-5 relative z-10 group-hover:text-white transition-colors" />
                    <span className="relative z-10 group-hover:text-white transition-colors">Portfolio</span>
                  </button>
                )}
                <button
                  onClick={() => handleBooking(selectedTalent.id)}
                  className="bg-black text-white py-4 rounded-xl font-black hover:bg-gray-900 transition-all duration-300 hover:shadow-brutal flex items-center justify-center space-x-3 text-lg border-2 border-black"
                >
                  <Calendar className="w-5 h-5" />
                  <span>Instant Book</span>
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
