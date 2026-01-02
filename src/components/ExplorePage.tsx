import { useState, memo } from 'react';
import { Users, MapPin, Building2, Star, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAuth } from '../contexts/AuthContext';
import { Spotlight } from './Spotlight';

interface ExplorePageProps {
  onViewChange: (view: string) => void;
}

export const ExplorePage = memo(function ExplorePage({ onViewChange }: ExplorePageProps) {
  const { user } = useAuth();

  const exploreCategories = [
    {
      id: 'talent',
      icon: Users,
      title: 'Talent',
      description: 'Browse actors, models, musicians, and more',
      color: 'from-red-500/20 to-orange-500/20',
      hoverColor: 'hover:from-red-500/30 hover:to-orange-500/30',
      action: () => onViewChange('talent'),
    },
    {
      id: 'locations',
      icon: MapPin,
      title: 'Locations',
      description: 'Discover amazing filming locations',
      color: 'from-blue-500/20 to-cyan-500/20',
      hoverColor: 'hover:from-blue-500/30 hover:to-cyan-500/30',
      action: () => onViewChange('locations'),
    },
    {
      id: 'productions',
      icon: Building2,
      title: 'Productions',
      description: 'Find production houses and studios',
      color: 'from-purple-500/20 to-pink-500/20',
      hoverColor: 'hover:from-purple-500/30 hover:to-pink-500/30',
      action: () => onViewChange('productions'),
    },
    {
      id: 'opportunities',
      icon: Star,
      title: 'Opportunities',
      description: 'Explore casting calls and jobs',
      color: 'from-yellow-500/20 to-amber-500/20',
      hoverColor: 'hover:from-yellow-500/30 hover:to-amber-500/30',
      action: () => onViewChange('opportunities'),
    },
  ];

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
            <span className="text-gray-400 font-black uppercase tracking-[0.2em] text-[10px] italic">Discover Everything</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-6xl md:text-8xl font-black mb-6 tracking-tighter leading-[0.9] uppercase"
          >
            Explore
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-xl md:text-2xl text-gray-500 max-w-2xl font-medium leading-relaxed"
          >
            Browse talent, locations, productions, and opportunities all in one place
          </motion.p>
        </div>

        {/* Category Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {exploreCategories.map((category, index) => (
            <motion.button
              key={category.id}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.02, y: -4 }}
              whileTap={{ scale: 0.98 }}
              onClick={category.action}
              className={`group relative overflow-hidden bg-zinc-950/40 backdrop-blur-3xl border border-white/10 rounded-[2.5rem] p-8 md:p-12 hover:border-brand-gold/30 transition-all duration-500 text-left ${category.color} ${category.hoverColor}`}
            >
              <div className="relative z-10">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${category.color} group-hover:bg-brand-gold transition-all duration-500 flex items-center justify-center mb-6`}>
                  <category.icon className="w-8 h-8 text-white group-hover:text-black transition-colors" />
                </div>
                <h3 className="text-3xl md:text-4xl font-black text-white mb-3 uppercase tracking-tight">
                  {category.title}
                </h3>
                <p className="text-gray-500 text-base font-medium">
                  {category.description}
                </p>
              </div>
            </motion.button>
          ))}
        </div>

        {/* Quick Links */}
        <div className="mt-16 bg-zinc-950/40 backdrop-blur-3xl border border-white/5 rounded-[2.5rem] p-8 md:p-12">
          <h3 className="text-2xl font-black text-white mb-6 uppercase tracking-tight">Quick Links</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <button
              onClick={() => onViewChange('talent')}
              className="px-6 py-4 bg-white/5 border border-white/10 rounded-2xl text-white font-black text-xs uppercase tracking-widest hover:bg-brand-gold hover:text-black transition-all"
            >
              All Talent
            </button>
            <button
              onClick={() => onViewChange('locations')}
              className="px-6 py-4 bg-white/5 border border-white/10 rounded-2xl text-white font-black text-xs uppercase tracking-widest hover:bg-brand-gold hover:text-black transition-all"
            >
              All Locations
            </button>
            <button
              onClick={() => onViewChange('productions')}
              className="px-6 py-4 bg-white/5 border border-white/10 rounded-2xl text-white font-black text-xs uppercase tracking-widest hover:bg-brand-gold hover:text-black transition-all"
            >
              All Studios
            </button>
            <button
              onClick={() => onViewChange('opportunities')}
              className="px-6 py-4 bg-white/5 border border-white/10 rounded-2xl text-white font-black text-xs uppercase tracking-widest hover:bg-brand-gold hover:text-black transition-all"
            >
              All Jobs
            </button>
          </div>
        </div>
      </div>
    </div>
  );
});

