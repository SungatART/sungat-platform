import { useState, useEffect, memo } from 'react';
import { Heart, Eye, Share2, TrendingUp, Sparkles, Users, MapPin, Building2, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { Spotlight } from './Spotlight';
import { recommendationService } from '../services/recommendationService';

interface FeedItem {
  id: string;
  type: 'talent' | 'location' | 'opportunity' | 'production';
  title: string;
  description: string;
  image: string;
  location?: string;
  views?: number;
  likes?: number;
  featured?: boolean;
}

export const ForYouFeed = memo(function ForYouFeed() {
  const { user, profile } = useAuth();
  const [feedItems, setFeedItems] = useState<FeedItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      fetchRecommendations();
    } else {
      fetchFeedItems();
    }
  }, [user]);

  const fetchRecommendations = async () => {
    setLoading(true);
    try {
      const recommendations = await recommendationService.getRecommendations(user?.id || null, 12);
      const items: FeedItem[] = recommendations.map(rec => ({
        id: rec.id,
        type: rec.type,
        title: rec.title,
        description: rec.description,
        image: rec.image,
        location: undefined,
        views: Math.floor(Math.random() * 1000) + 100,
        likes: Math.floor(Math.random() * 50) + 10,
        featured: rec.score > 0.7,
      }));
      setFeedItems(items);
    } catch (error) {
      console.error('Error fetching recommendations:', error);
      // Fallback to regular feed
      fetchFeedItems();
    } finally {
      setLoading(false);
    }
  };

  const fetchFeedItems = async () => {
    setLoading(true);
    try {
      // Fetch featured talent
      const { data: talentData } = await supabase
        .from('talent_profiles')
        .select(`
          id,
          category,
          portfolio_images,
          profiles (
            full_name,
            city
          )
        `)
        .eq('featured', true)
        .eq('available', true)
        .limit(6);

      // Fetch featured locations
      const { data: locationData } = await supabase
        .from('locations')
        .select('id, name, description, images, city, featured')
        .eq('featured', true)
        .eq('available', true)
        .limit(4);

      // Fetch open opportunities
      const { data: opportunityData } = await supabase
        .from('casting_calls')
        .select('id, title, description, location, is_featured')
        .eq('status', 'open')
        .order('is_featured', { ascending: false })
        .limit(4);

      const items: FeedItem[] = [];

      // Add talent items
      if (talentData) {
        talentData.forEach((talent: any) => {
          if (talent.portfolio_images && talent.portfolio_images.length > 0) {
            items.push({
              id: talent.id,
              type: 'talent',
              title: talent.profiles?.full_name || 'Talent',
              description: `${talent.category} • ${talent.profiles?.city || 'Pakistan'}`,
              image: talent.portfolio_images[0],
              location: talent.profiles?.city || undefined,
              views: Math.floor(Math.random() * 1000) + 100,
              likes: Math.floor(Math.random() * 50) + 10,
              featured: true,
            });
          }
        });
      }

      // Add location items
      if (locationData) {
        locationData.forEach((location: any) => {
          if (location.images && location.images.length > 0) {
            items.push({
              id: location.id,
              type: 'location',
              title: location.name,
              description: location.description || `${location.city} • Available for booking`,
              image: location.images[0],
              location: location.city,
              views: Math.floor(Math.random() * 500) + 50,
              likes: Math.floor(Math.random() * 30) + 5,
              featured: location.featured,
            });
          }
        });
      }

      // Add opportunity items
      if (opportunityData) {
        opportunityData.forEach((opp: any) => {
          items.push({
            id: opp.id,
            type: 'opportunity',
            title: opp.title,
            description: opp.description || 'New casting call',
            image: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&q=80&w=800',
            location: opp.location,
            views: Math.floor(Math.random() * 200) + 20,
            likes: Math.floor(Math.random() * 15) + 3,
            featured: opp.is_featured,
          });
        });
      }

      // Shuffle and limit items
      const shuffled = items.sort(() => Math.random() - 0.5);
      setFeedItems(shuffled.slice(0, 12));
    } catch (error) {
      console.error('Error fetching feed items:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-transparent pt-32 px-4 pb-24 flex items-center justify-center">
        <div className="text-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
            className="w-16 h-16 border-4 border-white/5 border-t-brand-gold rounded-full mx-auto mb-6"
          />
          <p className="text-gray-500 font-black uppercase tracking-[0.2em] text-[10px]">Loading your feed...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-transparent pt-32 pb-24 font-body text-white relative overflow-hidden">
      <Spotlight className="absolute inset-0 pointer-events-none" size={1400} color="rgba(212, 175, 55, 0.03)">
        <div />
      </Spotlight>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
        {/* Header */}
        <div className="mb-16 text-center md:text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 backdrop-blur-xl border border-white/10 rounded-full mb-8 shadow-2xl"
          >
            <Sparkles className="w-3 h-3 text-brand-gold animate-pulse" />
            <span className="text-gray-400 font-black uppercase tracking-[0.2em] text-[10px] italic">Personalized For You</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-6xl md:text-8xl font-black mb-6 tracking-tighter leading-[0.9] uppercase"
          >
            For <span className="text-brand-gold italic">You</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-xl md:text-2xl text-gray-500 max-w-2xl font-medium leading-relaxed"
          >
            Discover talent, locations, and opportunities curated just for you
          </motion.p>
        </div>

        {/* Feed Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          <AnimatePresence>
            {feedItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="group relative overflow-hidden bg-zinc-950/40 backdrop-blur-3xl border border-white/10 rounded-[2rem] hover:border-brand-gold/30 transition-all duration-500 cursor-pointer"
              >
                {/* Image */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/50 to-transparent" />
                  
                  {/* Type Badge */}
                  <div className="absolute top-4 left-4">
                    <div className="flex items-center gap-2 px-3 py-1.5 bg-black/60 backdrop-blur-xl rounded-xl border border-white/10">
                      {item.type === 'talent' && <Users className="w-3 h-3 text-brand-gold" />}
                      {item.type === 'location' && <MapPin className="w-3 h-3 text-brand-gold" />}
                      {item.type === 'opportunity' && <Star className="w-3 h-3 text-brand-gold" />}
                      {item.type === 'production' && <Building2 className="w-3 h-3 text-brand-gold" />}
                      <span className="text-[9px] font-black uppercase tracking-widest text-white">
                        {item.type}
                      </span>
                    </div>
                  </div>

                  {/* Featured Badge */}
                  {item.featured && (
                    <div className="absolute top-4 right-4">
                      <div className="px-3 py-1.5 bg-brand-gold/90 backdrop-blur-xl rounded-xl">
                        <TrendingUp className="w-3 h-3 text-black" />
                      </div>
                    </div>
                  )}

                  {/* Engagement Stats */}
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1.5 px-2 py-1 bg-black/60 backdrop-blur-xl rounded-lg">
                        <Eye className="w-3 h-3 text-gray-400" />
                        <span className="text-[10px] font-black text-white">{item.views}</span>
                      </div>
                      <div className="flex items-center gap-1.5 px-2 py-1 bg-black/60 backdrop-blur-xl rounded-lg">
                        <Heart className="w-3 h-3 text-gray-400" />
                        <span className="text-[10px] font-black text-white">{item.likes}</span>
                      </div>
                    </div>
                    <button className="p-2 bg-black/60 backdrop-blur-xl rounded-lg border border-white/10 hover:bg-brand-gold hover:border-brand-gold transition-all">
                      <Share2 className="w-3 h-3 text-white" />
                    </button>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-black text-white mb-2 uppercase tracking-tight line-clamp-1">
                    {item.title}
                  </h3>
                  <p className="text-gray-500 text-sm font-medium mb-3 line-clamp-2">
                    {item.description}
                  </p>
                  {item.location && (
                    <div className="flex items-center gap-2 text-gray-600 text-xs font-medium">
                      <MapPin className="w-3 h-3" />
                      <span>{item.location}</span>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Load More */}
        {feedItems.length > 0 && (
          <div className="mt-16 text-center">
            <button className="px-8 py-4 bg-brand-gold text-black rounded-2xl font-black text-xs uppercase tracking-widest hover:scale-105 transition-transform">
              Load More
            </button>
          </div>
        )}
      </div>
    </div>
  );
});

