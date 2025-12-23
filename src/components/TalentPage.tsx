import { useEffect, useState } from 'react';
import { Filter, Star, MapPin, User, Calendar, TrendingUp, Image as ImageIcon } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { mockTalents } from '../data/mockData';
import { NoTalent, NoResultsFound } from './EmptyState';
import { ImageGallery } from './ImageGallery';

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
    if (selectedCategory === 'all') {
      setFilteredTalents(talents);
    } else {
      setFilteredTalents(talents.filter(t => t.category === selectedCategory));
    }
  }, [selectedCategory, talents]);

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
      <div className="flex-1 flex items-center justify-center min-h-[50vh]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-black mx-auto mb-4"></div>
          <p className="text-gray-600 font-medium">Loading talent...</p>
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
        <div className="mb-10 flex items-center gap-2 overflow-x-auto pb-4 scrollbar-hide">
          <div className="bg-gray-100 p-2 rounded-full mr-2">
            <Filter className="w-5 h-5 text-gray-600 flex-shrink-0" />
          </div>
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-6 py-2 rounded-full font-semibold text-sm transition-all duration-300 whitespace-nowrap border-2 ${selectedCategory === category.id
                ? 'bg-black text-white border-black shadow-lg translate-y-[-1px]'
                : 'bg-white text-gray-600 border-gray-200 hover:border-black hover:text-black'
                }`}
            >
              {category.label}
            </button>
          ))}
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
          className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4 transition-all"
          onClick={() => setSelectedTalent(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl overflow-hidden animate-scale-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="aspect-video bg-gray-100 relative">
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
              <div className="absolute top-4 right-4 cursor-pointer bg-white/20 backdrop-blur-md p-2 rounded-full hover:bg-white/40 transition-colors" onClick={() => setSelectedTalent(null)}>
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </div>
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
                <div>
                  <h3 className="text-3xl font-black text-black mb-2">
                    {selectedTalent.profiles.full_name}
                  </h3>
                  <div className="inline-block bg-black text-white px-3 py-1 rounded-lg text-sm font-bold uppercase tracking-wide">
                    {selectedTalent.category.replace('_', ' ')}
                  </div>
                </div>
                {selectedTalent.daily_rate && (
                  <div className="text-left sm:text-right">
                    <p className="text-3xl font-black text-black">
                      PKR {selectedTalent.daily_rate.toLocaleString()}
                    </p>
                    <p className="text-sm text-gray-500 font-semibold uppercase tracking-wider">per day</p>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                <div className="space-y-6">
                  <div>
                    <h4 className="font-bold text-gray-900 mb-2 uppercase text-sm tracking-wider">Experience</h4>
                    <p className="text-gray-700 text-lg">{selectedTalent.experience_years} years</p>
                  </div>

                  {selectedTalent.languages.length > 0 && (
                    <div>
                      <h4 className="font-bold text-gray-900 mb-2 uppercase text-sm tracking-wider">Languages</h4>
                      <p className="text-gray-700">{selectedTalent.languages.join(', ')}</p>
                    </div>
                  )}
                </div>

                {selectedTalent.skills.length > 0 && (
                  <div>
                    <h4 className="font-bold text-gray-900 mb-2 uppercase text-sm tracking-wider">Skills</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedTalent.skills.map((skill, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 bg-gray-100 text-black border border-gray-200 text-sm font-semibold rounded-lg"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                {selectedTalent.portfolio_images.length > 0 && (
                  <button
                    onClick={() => {
                      setGalleryImages(selectedTalent.portfolio_images);
                      setShowGallery(true);
                    }}
                    className="bg-gray-100 text-black py-4 rounded-xl font-bold hover:bg-gray-200 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 flex items-center justify-center space-x-3 text-lg border-2 border-gray-200"
                  >
                    <ImageIcon className="w-5 h-5" />
                    <span>View Portfolio</span>
                  </button>
                )}
                <button
                  onClick={() => handleBooking(selectedTalent.id)}
                  className={`bg-black text-white py-4 rounded-xl font-bold hover:bg-gray-800 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 flex items-center justify-center space-x-3 text-lg ${selectedTalent.portfolio_images.length === 0 ? 'col-span-2' : ''}`}
                >
                  <Calendar className="w-5 h-5" />
                  <span>Book Talent</span>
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
