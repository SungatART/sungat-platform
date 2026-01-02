import { useState, useEffect, useMemo, memo } from 'react';
import {
  Briefcase, MapPin, Filter,
  Search, Star, TrendingUp, Users, Film, X, Send,
  Sparkles, ChevronRight, Building2, Clock, Target
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { logger } from '../lib/logger';
import { NoOpportunities, NoResultsFound } from './EmptyState';
import { SkeletonOpportunityCard } from './Skeleton';
import { Spotlight } from './Spotlight';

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
  { id: 'all', label: 'All Categories', icon: Briefcase },
  { id: 'talent', label: 'Talent Casting', icon: Users },
  { id: 'location', label: 'Space Scouting', icon: MapPin },
  { id: 'production', label: 'Production Crew', icon: Film },
];

export const OpportunitiesPage = memo(function OpportunitiesPage() {
  const { user } = useAuth();
  const [opportunities, setOpportunities] = useState<Opportunity[]>([]);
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
          posted_by: 'Authorized Agency',
          requirements: item.requirements || [],
          status: 'open',
          applications_count: item.applications_count || 0,
          is_featured: item.is_featured || false
        }));

        setOpportunities(mappedData);
      } catch (error) {
        logger.error('Error fetching opportunities:', error, 'OpportunitiesPage');
      } finally {
        setLoading(false);
      }
    };

    fetchOpportunities();
  }, []);

  const filteredOpportunities = useMemo(() => {
    let filtered = opportunities;
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(opp => opp.category === selectedCategory);
    }
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      filtered = filtered.filter(opp =>
        opp.title.toLowerCase().includes(q) ||
        opp.description.toLowerCase().includes(q) ||
        opp.location.toLowerCase().includes(q)
      );
    }
    return filtered;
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

      setShowApplicationModal(false);
      setApplicationMessage('');
      setSelectedOpportunity(null);
    } catch (error) {
      logger.error('Error applying:', error, 'OpportunitiesPage');
    }
  };

  const formatBudget = (min: number | null, max: number | null) => {
    if (!min && !max) return 'Budget TBD';
    if (min && max) return `PKR ${min.toLocaleString()} - ${max.toLocaleString()}`;
    if (min) return `PKR ${min.toLocaleString()}+`;
    return `Up to PKR ${max?.toLocaleString()}`;
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1] as [number, number, number, number]
      }
    }
  };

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
        <div className="mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 backdrop-blur-xl border border-white/10 rounded-full mb-8 shadow-2xl"
          >
            <Sparkles className="w-3 h-3 text-brand-gold animate-pulse" />
            <span className="text-gray-400 font-black uppercase tracking-[0.2em] text-[10px] italic">Active Board</span>
          </motion.div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12">
            <div>
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-6xl md:text-8xl lg:text-9xl font-black mb-10 tracking-tighter leading-[0.8] uppercase"
              >
                Production <br />
                <span className="text-brand-gold italic">Opportunities</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="text-xl md:text-2xl text-gray-500 max-w-2xl font-medium leading-relaxed uppercase tracking-tight"
              >
                Verified casting calls and industry career openings.
                <span className="text-white italic"> Connect with major local and global productions.</span>
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-zinc-950/40 backdrop-blur-3xl border border-white/5 p-8 rounded-[3rem] shadow-3xl flex items-center gap-6"
            >
              <div className="w-14 h-14 bg-brand-gold/10 rounded-2xl flex items-center justify-center border border-brand-gold/20 shadow-2xl shadow-brand-gold/10">
                <TrendingUp className="w-6 h-6 text-brand-gold" />
              </div>
              <div>
                <div className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-700 mb-1">Live Feed</div>
                <div className="text-3xl font-black text-white uppercase italic tracking-tighter">{filteredOpportunities.length} Active Listings</div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Search & Filters */}
        <div className="mb-20 space-y-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="relative"
          >
            <Search className="absolute left-8 top-1/2 -translate-y-1/2 w-6 h-6 text-brand-gold opacity-50" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="SEARCH BY ROLE, LOCATION, OR KEYWORD..."
              className="w-full pl-20 pr-10 py-8 bg-zinc-950/40 backdrop-blur-3xl border border-white/5 rounded-[2.5rem] focus:border-brand-gold/50 focus:outline-none transition-all text-sm font-black tracking-widest uppercase placeholder:text-gray-700 shadow-2xl"
            />
          </motion.div>

          <div className="flex flex-wrap items-center gap-4">
            <div className="bg-zinc-950/50 backdrop-blur-3xl p-4 border border-white/5 rounded-2xl shadow-xl">
              <Filter className="w-5 h-5 text-brand-gold" />
            </div>
            {CATEGORIES.map((category) => {
              const Icon = category.icon;
              const isActive = selectedCategory === category.id;
              return (
                <motion.button
                  key={category.id}
                  whileHover={{ y: -5 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`flex items-center gap-4 px-10 py-4 rounded-[2rem] font-black text-[10px] uppercase tracking-[0.3em] transition-all duration-500 border italic ${isActive
                    ? 'bg-brand-gold text-black border-brand-gold shadow-2xl shadow-brand-gold/20'
                    : 'bg-zinc-950/40 text-gray-500 border-white/5 hover:border-brand-gold/30 hover:text-white'
                    }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-black' : 'text-gray-700'}`} />
                  <span>{category.label}</span>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Content Section */}
        {loading ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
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
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 lg:grid-cols-2 gap-10"
          >
            {filteredOpportunities.map((opportunity) => (
              <motion.div
                key={opportunity.id}
                variants={itemVariants}
                whileHover={{ y: -10 }}
                onClick={() => {
                  setSelectedOpportunity(opportunity);
                  setShowApplicationModal(true);
                }}
                className="group bg-zinc-950/40 backdrop-blur-3xl border border-white/5 hover:border-brand-gold/40 transition-all duration-700 cursor-pointer p-10 rounded-[4rem] shadow-3xl relative overflow-hidden flex flex-col"
              >
                {/* Background Ornament for Card */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-brand-gold/5 blur-[60px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />

                <div className="flex items-start justify-between gap-6 mb-8 relative z-10">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-2 bg-brand-gold/10 rounded-lg border border-brand-gold/20">
                        {opportunity.category === 'talent' && <Users className="w-4 h-4 text-brand-gold" />}
                        {opportunity.category === 'location' && <MapPin className="w-4 h-4 text-brand-gold" />}
                        {opportunity.category === 'production' && <Film className="w-4 h-4 text-brand-gold" />}
                      </div>
                      <span className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] italic">
                        {opportunity.category} Division
                      </span>
                      {opportunity.is_featured && (
                        <div className="flex items-center gap-1.5 px-3 py-1 bg-brand-gold/10 border border-brand-gold/20 rounded-full">
                          <Star className="w-2.5 h-2.5 fill-brand-gold text-brand-gold" />
                          <span className="text-[8px] font-black text-brand-gold uppercase tracking-widest italic">Featured</span>
                        </div>
                      )}
                    </div>
                    <h3 className="text-3xl font-black text-white mb-2 tracking-tighter uppercase leading-tight group-hover:text-brand-gold transition-colors duration-500">
                      {opportunity.title}
                    </h3>
                    <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-gray-600 italic">
                      <Building2 className="w-3 h-3" />
                      <span>{opportunity.posted_by}</span>
                    </div>
                  </div>
                </div>

                <p className="text-gray-400 font-medium leading-relaxed mb-10 line-clamp-2 uppercase tracking-tight text-sm flex-1">
                  {opportunity.description}
                </p>

                <div className="grid grid-cols-2 gap-6 mb-10 relative z-10">
                  <div className="space-y-1">
                    <div className="text-[9px] font-black text-gray-700 uppercase tracking-widest italic">Location</div>
                    <div className="flex items-center gap-2 text-white font-black uppercase tracking-tighter">
                      <MapPin className="w-3.5 h-3.5 text-brand-gold" />
                      <span className="truncate text-sm">{opportunity.location}</span>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="text-[9px] font-black text-gray-700 uppercase tracking-widest italic">Budget / Pay</div>
                    <div className="flex items-center gap-2 text-white font-black uppercase tracking-tighter">
                      <Target className="w-3.5 h-3.5 text-brand-gold" />
                      <span className="truncate text-sm">{formatBudget(opportunity.budget_min, opportunity.budget_max)}</span>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="text-[9px] font-black text-gray-700 uppercase tracking-widest italic">Closing Date</div>
                    <div className="flex items-center gap-2 text-white font-black uppercase tracking-tighter">
                      <Clock className="w-3.5 h-3.5 text-brand-gold" />
                      <span className="text-sm">{new Date(opportunity.deadline).toLocaleDateString()}</span>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="text-[9px] font-black text-gray-700 uppercase tracking-widest italic">Applicants</div>
                    <div className="flex items-center gap-2 text-white font-black uppercase tracking-tighter">
                      <Users className="w-3.5 h-3.5 text-brand-gold" />
                      <span className="text-sm">{opportunity.applications_count} Entries</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-8 border-t border-white/5 relative z-10">
                  <div className="flex gap-2">
                    {opportunity.requirements.slice(0, 2).map((req, idx) => (
                      <span key={idx} className="px-4 py-1.5 bg-white/5 border border-white/5 text-gray-500 rounded-full text-[9px] font-black uppercase tracking-widest italic">
                        {req}
                      </span>
                    ))}
                    {opportunity.requirements.length > 2 && (
                      <span className="px-4 py-1.5 bg-brand-gold/5 border border-brand-gold/20 text-brand-gold rounded-full text-[9px] font-black uppercase tracking-widest italic">
                        +{opportunity.requirements.length - 2} More
                      </span>
                    )}
                  </div>
                  <motion.div
                    whileHover={{ x: 5 }}
                    className="flex items-center gap-3 text-brand-gold font-black uppercase tracking-[0.2em] text-[10px] italic"
                  >
                    View Details
                    <ChevronRight className="w-4 h-4" />
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>

      {/* Application Submission Modal */}
      <AnimatePresence>
        {showApplicationModal && selectedOpportunity && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowApplicationModal(false)}
              className="absolute inset-0 bg-black/90 backdrop-blur-2xl px-4"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 30 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="w-full max-w-2xl bg-zinc-950/80 backdrop-blur-3xl border border-white/10 rounded-[4rem] overflow-hidden shadow-[0_30px_100px_-20px_rgba(0,0,0,0.8)] relative z-20"
            >
              {/* Header Visual */}
              <div className="h-48 relative overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&q=80&w=800"
                  className="w-full h-full object-cover grayscale opacity-30"
                  alt="Production Header"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/50 to-transparent" />
                <button
                  onClick={() => setShowApplicationModal(false)}
                  aria-label="Close application modal"
                  className="absolute top-8 right-8 p-4 bg-black/40 backdrop-blur-xl border border-white/10 rounded-full text-white hover:bg-brand-gold hover:text-black transition-all group"
                  title="Close"
                >
                  <X className="w-5 h-5 group-hover:rotate-90 transition-transform duration-500" />
                </button>

                <div className="absolute bottom-8 left-10">
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-gold text-black rounded-full mb-3 shadow-2xl">
                    <Send className="w-3 h-3" />
                    <span className="text-[10px] font-black uppercase tracking-[0.2em] italic">Submission Deck</span>
                  </div>
                  <h2 className="text-4xl font-black text-white uppercase tracking-tighter italic">Apply Now</h2>
                </div>
              </div>

              <div className="p-10 lg:p-12">
                <div className="mb-10 p-8 bg-white/5 border border-white/5 rounded-3xl">
                  <div className="text-[10px] font-black text-gray-500 uppercase tracking-[0.3em] mb-3 italic">Position Title</div>
                  <h3 className="text-xl font-black text-brand-gold uppercase tracking-tight">{selectedOpportunity.title}</h3>
                  <div className="flex items-center gap-4 mt-4 text-[10px] font-black uppercase tracking-widest text-gray-600 italic">
                    <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" /> {selectedOpportunity.location}</span>
                    <span className="w-1 h-1 bg-gray-800 rounded-full" />
                    <span className="flex items-center gap-1.5"><Building2 className="w-3.5 h-3.5" /> {selectedOpportunity.posted_by}</span>
                  </div>
                </div>

                <div className="space-y-10">
                  <div>
                    <label className="block text-[10px] font-black text-gray-500 uppercase tracking-[0.3em] mb-4 italic">Introduction / Cover Note</label>
                    <textarea
                      value={applicationMessage}
                      onChange={(e) => setApplicationMessage(e.target.value)}
                      placeholder="TELL US WHY YOU'RE THE PERFECT FIT..."
                      className="w-full h-48 bg-white/5 border border-white/5 rounded-3xl p-8 text-white font-medium focus:outline-none focus:border-brand-gold/30 transition-all resize-none uppercase tracking-tight text-sm placeholder:text-gray-800"
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row gap-6">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={handleApply}
                      disabled={!applicationMessage.trim()}
                      className="flex-1 py-6 bg-brand-gold text-black font-black rounded-2xl flex items-center justify-center gap-4 uppercase tracking-[0.3em] text-[11px] italic shadow-2xl shadow-brand-gold/20 disabled:opacity-20 disabled:grayscale transition-all"
                    >
                      <Send className="w-5 h-5" />
                      Submit Application
                    </motion.button>

                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setShowApplicationModal(false)}
                      className="px-10 py-6 bg-white/5 border border-white/5 text-gray-500 font-black rounded-2xl hover:bg-white/10 transition-all uppercase tracking-[0.3em] text-[11px] italic"
                    >
                      Cancel
                    </motion.button>
                  </div>
                </div>
              </div>

              {/* Technical Indicator */}
              <div className="absolute bottom-6 right-10 flex items-center gap-3 opacity-20">
                <div className="w-1.5 h-1.5 rounded-full bg-brand-gold animate-ping" />
                <span className="text-[8px] font-black uppercase tracking-widest text-gray-500">Verified</span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
});
