import { useState, useEffect } from 'react';
import {
  Briefcase, MapPin, DollarSign, Calendar, Filter,
  Search, Star, TrendingUp, Users, Film, X, Send
} from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { NoOpportunities, NoResultsFound } from './EmptyState';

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
      <div className="max-w-7xl mx-auto px-4 py-8 sm:py-12">
        {/* Header */}
        <div className="mb-8 sm:mb-12">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-black mb-2">
                Opportunities
              </h1>
              <p className="text-base sm:text-lg text-gray-600">
                Find projects and gigs that match your profile
              </p>
            </div>
            <div className="flex items-center gap-2 text-sm sm:text-base">
              <TrendingUp className="w-5 h-5 text-black" />
              <span className="font-semibold text-black">{filteredOpportunities.length} Active</span>
            </div>
          </div>

          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search opportunities by title, description, or location..."
              className="w-full pl-12 pr-4 py-3 sm:py-4 border-2 border-gray-200 rounded-xl sm:rounded-2xl focus:border-black focus:outline-none transition-colors text-sm sm:text-base"
            />
          </div>
        </div>

        {/* Category Filters */}
        <div className="mb-6 sm:mb-8">
          <div className="flex items-center gap-2 mb-3 sm:mb-4">
            <Filter className="w-4 h-4 sm:w-5 sm:h-5 text-black" />
            <span className="font-bold text-black text-sm sm:text-base">Filter by Category</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3">
            {CATEGORIES.map((category) => {
              const Icon = category.icon;
              return (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`p-3 sm:p-4 rounded-lg sm:rounded-xl font-semibold text-xs sm:text-sm transition-all border-2 ${selectedCategory === category.id
                    ? 'bg-black text-white border-black shadow-brutal'
                    : 'bg-white text-black border-gray-200 hover:border-black'
                    }`}
                >
                  <Icon className="w-4 h-4 sm:w-5 sm:h-5 mx-auto mb-1 sm:mb-2" />
                  <span className="block">{category.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Opportunities Grid */}


        {loading ? (
          <div className="text-center py-12 sm:py-20">
            <div className="inline-block w-12 h-12 sm:w-16 sm:h-16 border-4 border-gray-200 border-t-black rounded-full animate-spin"></div>
            <p className="mt-4 text-gray-600 text-sm sm:text-base">Loading opportunities...</p>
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
        <div className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4 font-montserrat">
          <div className="bg-white rounded-2xl sm:rounded-3xl w-full max-w-2xl animate-scale-in border-2 border-black shadow-brutal">
            <div className="p-4 sm:p-6 md:p-8">
              {/* Header */}
              <div className="flex items-start justify-between gap-4 mb-6">
                <div className="flex-1 min-w-0">
                  <h2 className="text-2xl sm:text-3xl font-black text-black mb-2">Apply for Opportunity</h2>
                  <p className="text-sm sm:text-base text-gray-600 line-clamp-1">{selectedOpportunity.title}</p>
                </div>
                <button
                  onClick={() => {
                    setShowApplicationModal(false);
                    setApplicationMessage('');
                  }}
                  className="flex-shrink-0 p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  aria-label="Close"
                >
                  <X className="w-5 h-5 sm:w-6 sm:h-6" />
                </button>
              </div>

              {/* Opportunity Details */}
              <div className="bg-gray-50 rounded-xl p-4 mb-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                  <div>
                    <span className="text-gray-600">Location:</span>
                    <span className="ml-2 font-semibold text-black">{selectedOpportunity.location}</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Budget:</span>
                    <span className="ml-2 font-semibold text-black">
                      {formatBudget(selectedOpportunity.budget_min, selectedOpportunity.budget_max)}
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-600">Deadline:</span>
                    <span className="ml-2 font-semibold text-black">
                      {new Date(selectedOpportunity.deadline).toLocaleDateString()}
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-600">Applications:</span>
                    <span className="ml-2 font-semibold text-black">{selectedOpportunity.applications_count}</span>
                  </div>
                </div>
              </div>

              {/* Application Message */}
              <div className="mb-6">
                <label className="block text-sm font-bold text-black mb-2">
                  Cover Message *
                </label>
                <textarea
                  value={applicationMessage}
                  onChange={(e) => setApplicationMessage(e.target.value)}
                  className="input-modern min-h-[150px] text-sm sm:text-base"
                  placeholder="Introduce yourself and explain why you're a great fit for this opportunity..."
                />
                <p className="text-xs text-gray-500 mt-2">
                  Tip: Highlight your relevant experience and availability
                </p>
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => {
                    setShowApplicationModal(false);
                    setApplicationMessage('');
                  }}
                  className="btn-secondary flex-1 text-sm sm:text-base py-2.5 sm:py-3"
                >
                  Cancel
                </button>
                <button
                  onClick={handleApply}
                  disabled={!applicationMessage.trim()}
                  className="btn-primary flex-1 flex items-center justify-center gap-2 text-sm sm:text-base py-2.5 sm:py-3 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send className="w-4 h-4 sm:w-5 sm:h-5" />
                  Submit Application
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
