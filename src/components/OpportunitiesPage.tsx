import { useState, useEffect } from 'react';
import {
  Briefcase, MapPin, DollarSign, Calendar, Filter,
  Search, Star, TrendingUp, Users, Film, X, Send
} from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { NoOpportunities, NoResultsFound } from './EmptyState';
import { SkeletonOpportunityCard } from './Skeleton';

interface Opportunity {
  id: string;
  title: string;
  description: string;
  category: 'talent' | 'location' | 'production';
  type: string;
  budget_min: number | null;
  budget_max: number | null;
  location: string;
  deadline: string;
  posted_date: string;
  posted_by: string;
  requirements: string[];
  status: 'open' | 'in_progress' | 'closed';
  applications_count: number;
  is_featured: boolean;
}

const CATEGORIES = [
  { id: 'all', label: 'All Opportunities', icon: Briefcase },
  { id: 'talent', label: 'Talent Needed', icon: Users },
  { id: 'location', label: 'Locations Needed', icon: MapPin },
  { id: 'production', label: 'Production Services', icon: Film },
];



export function OpportunitiesPage() {
  const { user } = useAuth();
  const [opportunities, setOpportunities] = useState<Opportunity[]>([]);
  const [filteredOpportunities, setFilteredOpportunities] = useState<Opportunity[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedOpportunity, setSelectedOpportunity] = useState<Opportunity | null>(null);
  const [showApplicationModal, setShowApplicationModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const [applicationMessage, setApplicationMessage] = useState('');

  useEffect(() => {
    const fetchOpportunities = async () => {
      setLoading(true);
      try {
        const { data, error } = await supabase
          .from('casting_calls')
          .select('*')
          .eq('status', 'open')
          .order('created_at', { ascending: false });

        if (error) throw error;

        // Map DB fields to UI interface
        const mappedData: Opportunity[] = (data || []).map(item => ({
          id: item.id,
          title: item.title,
          description: item.description || '',
          category: (item.project_type as 'talent' | 'location' | 'production') || 'talent',
          type: item.project_type || 'Film',
          budget_min: null,
          budget_max: null,
          location: item.location || 'Karachi',
          deadline: item.deadline || item.updated_at,
          posted_date: item.created_at,
          posted_by: 'Production House',
          requirements: item.requirements || [],
          status: 'open',
          applications_count: 0,
          is_featured: false
        }));

        setOpportunities(mappedData);
      } catch (error) {
        console.error('Error fetching opportunities:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchOpportunities();
  }, []);

  useEffect(() => {
    const filterOpportunities = () => {
      let filtered = opportunities;

      // Filter by category
      if (selectedCategory !== 'all') {
        filtered = filtered.filter(opp => opp.category === selectedCategory);
      }

      // Filter by search query
      if (searchQuery) {
        filtered = filtered.filter(opp =>
          opp.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          opp.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
          opp.location.toLowerCase().includes(searchQuery.toLowerCase())
        );
      }

      setFilteredOpportunities(filtered);
    };

    filterOpportunities();
  }, [selectedCategory, searchQuery, opportunities]);

  const handleApply = async () => {
    if (!user || !selectedOpportunity) return;

    try {
      const { error } = await supabase
        .from('opportunity_applications')
        .insert({
          opportunity_id: selectedOpportunity.id,
          user_id: user.id,
          message: applicationMessage,
          status: 'pending'
        });

      if (error) throw error;

      alert('Application submitted successfully!');
      setShowApplicationModal(false);
      setApplicationMessage('');
      setSelectedOpportunity(null);
    } catch (error) {
      console.error('Error applying:', error);
      alert('Failed to submit application. Please try again.');
    }
  };

  const formatBudget = (min: number | null, max: number | null) => {
    if (!min && !max) return 'Budget TBD';
    if (min && max) return `PKR ${min.toLocaleString()} - ${max.toLocaleString()}`;
    if (min) return `PKR ${min.toLocaleString()}+`;
    return `Up to PKR ${max?.toLocaleString()}`;
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'talent': return Users;
      case 'location': return MapPin;
      case 'production': return Film;
      default: return Briefcase;
    }
  };

  return (
    <div className="flex-1 bg-white font-montserrat">
      {/* Cinematic Hero */}
      <div className="relative bg-black text-white py-12 sm:py-16 lg:py-20 px-4 shadow-xl overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&q=80&w=1920"
            alt="Opportunities Background"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black"></div>
        </div>
        <div className="absolute inset-0 pattern-grid-white opacity-10 z-0"></div>

        <div className="relative z-10 max-w-7xl mx-auto text-center">
          <span className="inline-block text-xs font-bold tracking-[0.3em] text-gray-400 mb-4 uppercase">Project Board</span>
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black mb-6 tracking-tighter uppercase leading-none">Castings & Jobs</h2>
          <p className="text-gray-300 text-base sm:text-lg md:text-xl lg:text-2xl max-w-2xl mx-auto font-light leading-relaxed">
            Find the perfect gig. Apply to elite opportunities in the heartbeat of production.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8 sm:py-12 lg:py-16">
        {/* Search & Stats */}
        <div className="mb-10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="text-3xl sm:text-4xl font-black text-black mb-2 tracking-tighter uppercase">
                Open Opportunities
              </h2>
              <p className="text-gray-600">
                Browse project listings and casting calls.
              </p>
            </div>
            <div className="flex items-center gap-2 text-sm sm:text-base bg-black text-white px-5 py-2.5 rounded-full shadow-brutal border-2 border-black">
              <TrendingUp className="w-5 h-5" />
              <span className="font-bold tracking-tight">{filteredOpportunities.length} Active Listings</span>
            </div>
          </div>

          <div className="relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-black transition-colors" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by title, location, or keywords..."
              className="w-full pl-12 pr-4 py-4 border-2 border-gray-100 rounded-2xl focus:border-black focus:outline-none transition-all text-sm sm:text-base bg-gray-50/50 group-focus-within:bg-white"
            />
          </div>
        </div>

        <div className="mb-10 relative -mx-4 px-4 sm:mx-0 sm:px-0">
          <div className="flex items-center gap-2 overflow-x-auto pb-4 scrollbar-hide snap-x luxury-scroll">
            <div className="bg-gray-100 p-2 rounded-full mr-2 flex-shrink-0 snap-start">
              <Filter className="w-5 h-5 text-gray-600" />
            </div>
            {CATEGORIES.map((category) => {
              const Icon = category.icon;
              const isActive = selectedCategory === category.id;
              return (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`flex items-center gap-2.5 px-6 py-3 rounded-full font-black text-xs sm:text-sm transition-all duration-300 border-2 whitespace-nowrap snap-start ${isActive
                    ? 'bg-black text-white border-black shadow-brutal translate-y-[-2px]'
                    : 'bg-white text-gray-600 border-gray-100 hover:border-black hover:text-black'
                    }`}
                >
                  <Icon className={`w-4 h-4 sm:w-5 sm:h-5 ${isActive ? 'text-white' : 'text-gray-400'}`} />
                  <span>{category.label}</span>
                </button>
              );
            })}
          </div>

          {/* Opportunities Grid */}


          {loading ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <SkeletonOpportunityCard key={i} />
              ))}
            </div>
          ) : opportunities.length === 0 ? (
            <NoOpportunities />
          ) : filteredOpportunities.length === 0 ? (
            <NoResultsFound
              searchQuery={searchQuery}
              onClear={() => {
                setSearchQuery('');
                setSelectedCategory('all');
              }}
            />
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
              {filteredOpportunities.map((opportunity) => {
                const CategoryIcon = getCategoryIcon(opportunity.category);
                return (
                  <div
                    key={opportunity.id}
                    className="card p-4 sm:p-6 hover:shadow-brutal hover:border-black transition-all duration-300 cursor-pointer"
                    onClick={() => setSelectedOpportunity(opportunity)}
                  >
                    {/* Header */}
                    <div className="flex items-start justify-between gap-3 mb-3 sm:mb-4">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-2">
                          <CategoryIcon className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
                          <span className="text-xs sm:text-sm font-semibold text-gray-600 uppercase">
                            {opportunity.category}
                          </span>
                          {opportunity.is_featured && (
                            <Star className="w-4 h-4 text-yellow-500 fill-yellow-500 flex-shrink-0" />
                          )}
                        </div>
                        <h3 className="text-lg sm:text-xl font-black text-black mb-1 line-clamp-2">
                          {opportunity.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-gray-600">by {opportunity.posted_by}</p>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-sm sm:text-base text-gray-700 mb-4 line-clamp-2">
                      {opportunity.description}
                    </p>

                    {/* Details */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 mb-4">
                      <div className="flex items-center gap-2 text-xs sm:text-sm">
                        <MapPin className="w-4 h-4 text-gray-400 flex-shrink-0" />
                        <span className="text-gray-700 truncate">{opportunity.location}</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs sm:text-sm">
                        <DollarSign className="w-4 h-4 text-gray-400 flex-shrink-0" />
                        <span className="text-gray-700 truncate">
                          {formatBudget(opportunity.budget_min, opportunity.budget_max)}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-xs sm:text-sm">
                        <Calendar className="w-4 h-4 text-gray-400 flex-shrink-0" />
                        <span className="text-gray-700">Deadline: {new Date(opportunity.deadline).toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs sm:text-sm">
                        <Users className="w-4 h-4 text-gray-400 flex-shrink-0" />
                        <span className="text-gray-700">{opportunity.applications_count} applications</span>
                      </div>
                    </div>

                    {/* Requirements */}
                    {opportunity.requirements.length > 0 && (
                      <div className="mb-4">
                        <div className="flex flex-wrap gap-1.5 sm:gap-2">
                          {opportunity.requirements.slice(0, 3).map((req, idx) => (
                            <span
                              key={idx}
                              className="px-2 sm:px-3 py-1 bg-gray-100 text-gray-700 rounded-lg text-xs sm:text-sm font-medium"
                            >
                              {req}
                            </span>
                          ))}
                          {opportunity.requirements.length > 3 && (
                            <span className="px-2 sm:px-3 py-1 bg-gray-100 text-gray-700 rounded-lg text-xs sm:text-sm font-medium">
                              +{opportunity.requirements.length - 3} more
                            </span>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Footer */}
                    <div className="flex items-center justify-between pt-3 sm:pt-4 border-t border-gray-200">
                      <span className="text-xs sm:text-sm text-gray-500">
                        Posted {new Date(opportunity.posted_date).toLocaleDateString()}
                      </span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedOpportunity(opportunity);
                          setShowApplicationModal(true);
                        }}
                        className="btn-primary text-xs sm:text-sm px-4 sm:px-6 py-2"
                      >
                        Apply Now
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Application Modal */}
        {showApplicationModal && selectedOpportunity && (
          <div
            className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 font-montserrat"
            onClick={() => {
              setShowApplicationModal(false);
              setApplicationMessage('');
            }}
          >
            <div
              className="bg-white rounded-t-[2.5rem] sm:rounded-3xl w-full max-w-2xl animate-slide-up sm:animate-scale-in border-t-2 sm:border-2 border-black shadow-brutal overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Mobile Pull Bar */}
              <div className="sm:hidden flex justify-center py-4 bg-gray-50 border-b border-gray-200">
                <div className="w-12 h-1.5 bg-gray-300 rounded-full" />
              </div>

              <div className="p-6 sm:p-8 md:p-10">
                {/* Header */}
                <div className="flex items-start justify-between gap-4 mb-8">
                  <div className="flex-1 min-w-0">
                    <div className="inline-block px-3 py-1 bg-black text-white text-[10px] font-black uppercase tracking-widest rounded-full mb-3 shadow-sm">
                      {selectedOpportunity.category}
                    </div>
                    <h2 className="text-3xl sm:text-4xl font-black text-black mb-2 tracking-tighter">Submit Application</h2>
                    <p className="text-sm font-bold text-gray-400 uppercase tracking-widest line-clamp-1">{selectedOpportunity.title}</p>
                  </div>
                  <button
                    onClick={() => {
                      setShowApplicationModal(false);
                      setApplicationMessage('');
                    }}
                    className="hidden sm:flex flex-shrink-0 p-2 hover:bg-gray-100 rounded-full transition-colors border border-gray-200"
                    aria-label="Close"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Opportunity Details Summary */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
                  <div className="bg-gray-50 p-3 rounded-xl border border-gray-100">
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Location</p>
                    <p className="text-sm font-bold text-black truncate">{selectedOpportunity.location}</p>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-xl border border-gray-100">
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Budget</p>
                    <p className="text-sm font-bold text-black truncate">{formatBudget(selectedOpportunity.budget_min, selectedOpportunity.budget_max)}</p>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-xl border border-gray-100">
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Deadline</p>
                    <p className="text-sm font-bold text-black">{new Date(selectedOpportunity.deadline).toLocaleDateString()}</p>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-xl border border-gray-100">
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Applicants</p>
                    <p className="text-sm font-bold text-black">{selectedOpportunity.applications_count}</p>
                  </div>
                </div>

                {/* Application Message */}
                <div className="mb-8">
                  <label className="block text-xs font-black text-black mb-3 uppercase tracking-widest">
                    Cover Message / Introduction <span className="text-gray-400">(Required)</span>
                  </label>
                  <textarea
                    value={applicationMessage}
                    onChange={(e) => setApplicationMessage(e.target.value)}
                    className="w-full min-h-[160px] p-5 bg-gray-50 border-2 border-gray-100 rounded-2xl focus:border-black focus:bg-white focus:outline-none transition-all text-base font-medium resize-none shadow-inner"
                    placeholder="Tell the production team why you're the right fit..."
                  />
                  <div className="flex items-center gap-2 mt-3 text-gray-400">
                    <div className="w-1.5 h-1.5 bg-yellow-400 rounded-full animate-pulse" />
                    <p className="text-xs font-bold uppercase tracking-widest">Tip: Mention specific skillsets</p>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <button
                    onClick={() => {
                      setShowApplicationModal(false);
                      setApplicationMessage('');
                    }}
                    className="btn-secondary flex-1 py-4 text-base font-black order-2 sm:order-1"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleApply}
                    disabled={!applicationMessage.trim()}
                    className="group relative bg-black text-white flex-1 py-4 text-base font-black rounded-xl border-2 border-black hover:bg-gray-900 transition-all flex items-center justify-center gap-3 order-1 sm:order-2 disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden shadow-brutal"
                  >
                    <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    <span>Submit Application</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
