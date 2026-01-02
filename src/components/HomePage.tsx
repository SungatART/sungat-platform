import { memo, useRef, useState, useEffect } from 'react';
import { Search, Users, MapPin, Building2, Star, ArrowRight, Play, TrendingUp, Award, Sparkles, Heart, Eye, Share2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { useScrollReveal, useStaggerCards, useWordReveal, useMagneticButton, useScaleOnScroll, useHeroReveal, useParallax, useParallaxImages } from '../hooks/useGSAP';
import { SpotlightGrid } from './Spotlight';
import { BorderBeam } from './BorderBeam';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';

interface HomePageProps {
  onViewChange: (view: string) => void;
  onSearchClick: () => void;
}

export const HomePage = memo(function HomePage({ onViewChange, onSearchClick }: HomePageProps) {
  const heroRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const mainHeadingRef = useRef<HTMLHeadingElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const scoutBtnRef = useRef<HTMLButtonElement>(null);
  const pillarsRef = useRef<HTMLDivElement>(null);
  const portalRef = useRef<HTMLDivElement>(null);
  const heroVideoRef = useRef<HTMLDivElement>(null);

  // Initialize animations
  useScrollReveal();
  useStaggerCards(pillarsRef);
  useParallaxImages(pillarsRef);
  useScaleOnScroll(portalRef);
  useWordReveal(titleRef);
  useHeroReveal(mainHeadingRef);
  useWordReveal(taglineRef);
  useParallax(heroVideoRef);
  useMagneticButton(scoutBtnRef);

  const features = [
    {
      icon: Users,
      title: 'Discover Talent',
      description: 'Browse amazing actors, models, and performers. Find your perfect match for your next project.',
      action: () => onViewChange('talent'),
      stats: '500+ TALENT',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=800',
    },
    {
      icon: MapPin,
      title: 'Amazing Locations',
      description: 'Explore stunning filming locations from heritage sites to modern spaces across Pakistan.',
      action: () => onViewChange('locations'),
      stats: '120+ LOCATIONS',
      image: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&q=80&w=800',
    },
    {
      icon: Building2,
      title: 'Production Studios',
      description: 'Connect with professional production houses and studios ready to bring your vision to life.',
      action: () => onViewChange('productions'),
      stats: '45+ STUDIOS',
      image: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&q=80&w=800',
    },
    {
      icon: Star,
      title: 'Success Stories',
      description: 'See how talented creators found their opportunities and made their dreams come true.',
      action: () => onViewChange('success-stories'),
      stats: '8K+ STORIES',
      image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=800',
    },
  ];

  const stats = [
    { label: 'Active Talent', value: '10K+', icon: Users },
    { label: 'Projects Completed', value: '5K+', icon: Award },
    { label: 'Success Rate', value: '98%', icon: TrendingUp },
    { label: 'Client Satisfaction', value: '4.9/5', icon: Star },
  ];

  return (
    <div className="flex-1 overflow-hidden font-body relative bg-transparent">
      {/* Subtle Pattern Overlay */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-[0.03] pattern-dots invert" />

      {/* Hero Section */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 pb-20 md:pb-0">
        {/* Subtle Video Background */}
        <div ref={heroVideoRef} className="absolute inset-0 z-0 select-none pointer-events-none">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover opacity-[0.07] grayscale"
          >
            <source src="/video-background.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-b from-void/50 via-transparent to-void" />
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 text-center py-20 md:py-32">
          {/* Premium Badge */}
          <div className="inline-flex items-center gap-3 px-5 py-2 md:px-6 md:py-2.5 bg-white/5 backdrop-blur-3xl border border-white/10 rounded-2xl shadow-2xl mb-10 md:mb-12 animate-fade-in">
            <div className="w-1.5 h-1.5 bg-brand-gold rounded-full animate-pulse shadow-[0_0_12px_rgba(212,175,55,1)]" />
            <span className="text-[9px] md:text-[10px] font-black uppercase tracking-[0.25em] md:tracking-[0.3em] text-white/50 italic">Pakistan's Premier Media Hub</span>
          </div>

          {/* Brand Motto */}
          <div className="space-y-8 md:space-y-10 mb-12 md:mb-16">
            <div className="space-y-2 md:space-y-3">
              <p ref={titleRef} className="text-2xl md:text-5xl lg:text-6xl font-light text-white/70 leading-relaxed tracking-wide italic animate-fade-in">
                The stories we tell define us.
              </p>
              <p className="text-2xl md:text-5xl lg:text-6xl font-light text-white/60 leading-relaxed tracking-wide italic animate-fade-in stagger-1">
                The lessons we learn inspire us.
              </p>
              <p className="text-2xl md:text-5xl lg:text-6xl font-light text-white/50 leading-relaxed tracking-wide italic animate-fade-in stagger-2">
                The ideas we share ignite us.
              </p>
            </div>

            <div className="h-px w-20 md:w-32 bg-gradient-to-r from-transparent via-brand-gold to-transparent mx-auto my-8 md:my-12" />

            <h2 ref={mainHeadingRef} className="text-4xl md:text-7xl lg:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-br from-white via-brand-gold to-yellow-600 leading-[1.1] tracking-tighter uppercase animate-fade-in stagger-3 px-2">
              <span className="hero-line block">Find Your Next</span>
              <span className="hero-line italic block md:inline mt-2 md:mt-0"> Iconic Talent</span>
            </h2>
          </div>

          {/* Mission Statement */}
          <div className="max-w-3xl mx-auto mb-12 md:mb-16 animate-fade-in stagger-2 px-4">
            <p ref={taglineRef} className="text-gray-400 text-lg md:text-2xl font-medium leading-relaxed italic">
              To make you reach your goal is our goal.
            </p>
            <p className="text-gray-500 text-sm md:text-lg font-normal leading-relaxed mt-4 md:mt-6 max-w-2xl mx-auto">
              Connect with Pakistan's most prestigious pool of verified professional talent, premium locations, and world-class production facilities.
            </p>
          </div>

          {/* Search/CTA */}
          <div className="w-full max-w-3xl mx-auto mb-16 md:mb-20 animate-fade-in stagger-3 px-2">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-brand-gold/20 via-white/5 to-brand-gold/20 rounded-[2rem] blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
              <div className="relative flex flex-col md:flex-row items-center bg-zinc-950/50 backdrop-blur-3xl border border-white/5 rounded-[2rem] p-2 md:p-3 gap-3 shadow-2xl overflow-hidden hover:border-brand-gold/30 transition-all duration-500">
                <div className="flex-1 flex items-center w-full px-4 md:px-6 gap-3 md:gap-4 py-2 md:py-0">
                  <Search className="w-5 h-5 md:w-6 md:h-6 text-gray-600 group-focus-within:text-brand-gold transition-colors" />
                  <input
                    type="text"
                    placeholder="Search talent, locations, or studios..."
                    className="w-full bg-transparent border-none text-white placeholder-gray-700 py-2 md:py-4 focus:outline-none font-bold text-base md:text-lg"
                  />
                </div>
                <button
                  ref={scoutBtnRef}
                  onClick={onSearchClick}
                  className="w-full md:w-auto px-8 md:px-12 py-4 md:py-5 bg-brand-gold text-black rounded-3xl font-black text-[10px] md:text-xs uppercase tracking-[0.2em] hover:scale-105 active:scale-95 transition-all shadow-2xl shadow-brand-gold/20 flex items-center justify-center gap-3"
                >
                  <Search className="w-4 h-4" />
                  <span>Start Searching</span>
                </button>
              </div>
            </div>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 max-w-5xl mx-auto border-t border-white/5 pt-12 md:pt-16 mt-8 animate-fade-in stagger-4">
            {stats.map((stat, i) => (
              <div key={i} className="text-center group cursor-default p-2">
                <div className="text-2xl md:text-3xl font-black text-white tracking-tighter group-hover:text-brand-gold transition-colors">
                  {stat.value}
                </div>
                <div className="text-[8px] md:text-[10px] font-black text-gray-600 uppercase tracking-widest mt-1 opacity-50 group-hover:opacity-100 transition-opacity">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-6 md:bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 opacity-30 pointer-events-none">
          <div className="w-[1px] h-8 md:h-12 bg-gradient-to-b from-transparent via-brand-gold to-transparent" />
          <span className="text-[8px] font-black uppercase tracking-[0.4em] text-brand-gold">Explore More</span>
        </div>
      </section>

      {/* Primary Focus Grid */}
      <section className="py-20 md:py-32 relative bg-void">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-16 md:mb-24 gap-8">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3 text-brand-gold mb-4 md:mb-6">
                <Star className="w-4 h-4 md:w-5 md:h-5 fill-brand-gold" />
                <span className="text-[10px] md:text-xs font-black uppercase tracking-[0.3em]">Our Platform</span>
              </div>
              <h2 className="text-4xl md:text-5xl lg:text-7xl font-black text-white tracking-tighter leading-tight uppercase">
                Everything You Need,<br />
                <span className="italic text-brand-gold">All In One Place</span>
              </h2>
              <p className="text-gray-500 text-base md:text-xl font-medium mt-6 leading-relaxed border-l-2 border-brand-gold/20 pl-6 md:pl-8">
                Discover amazing talent, explore beautiful locations, and connect with production studios. Your next opportunity is just a click away.
              </p>
            </div>
            <button
              onClick={() => onViewChange('talent')}
              className="group flex items-center gap-4 text-[10px] md:text-xs font-black uppercase tracking-[0.3em] text-white hover:text-brand-gold transition-colors mt-4 md:mt-0"
            >
              Browse All
              <ArrowRight className="w-4 h-4 md:w-5 md:h-5 group-hover:translate-x-2 transition-transform" />
            </button>
          </div>

          <SpotlightGrid className="grid grid-cols-1 gap-16 max-w-3xl mx-auto">
            {features.map((feature, i) => (
              <div
                key={i}
                className="card-premium card-animate group relative overflow-hidden h-[400px] md:h-[500px] flex flex-col justify-between"
              >
                <div className="absolute inset-0 z-0 parallax-img-container">
                  <img
                    src={feature.image}
                    alt={feature.title}
                    loading="lazy"
                    className="w-full h-full object-cover opacity-20 group-hover:opacity-40 group-hover:scale-110 transition-all duration-1000 grayscale group-hover:grayscale-0"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/80 to-transparent" />
                </div>

                <div className="relative z-10 p-8 md:p-10 pt-12 md:pt-16">
                  <div className="w-14 h-14 md:w-16 md:h-16 rounded-[1.5rem] bg-white/5 border border-white/10 flex items-center justify-center mb-8 md:mb-10 group-hover:bg-brand-gold transition-all duration-500">
                    <feature.icon className="w-6 h-6 md:w-8 md:h-8 text-gray-400 group-hover:text-black transition-colors" />
                  </div>
                  <div className="mb-6">
                    <div className="text-[10px] font-black text-brand-gold/60 uppercase tracking-widest mb-3 italic">
                      {feature.stats}
                    </div>
                    <h3 className="text-2xl md:text-3xl font-black text-white mb-4 tracking-tight italic uppercase">
                      {feature.title}
                    </h3>
                    <p className="text-gray-400 text-sm md:text-base font-medium leading-relaxed opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-700">
                      {feature.description}
                    </p>
                  </div>
                </div>

                <div className="relative z-10 p-8 md:p-10 pt-0">
                  <button
                    onClick={feature.action}
                    aria-label={`Explore ${feature.title}`}
                    className="w-full py-4 md:py-5 bg-white/5 border border-white/10 text-white rounded-[1.5rem] font-black text-[10px] uppercase tracking-widest group-hover:bg-brand-gold group-hover:text-black group-hover:border-brand-gold transition-all duration-500 italic flex items-center justify-center gap-3"
                  >
                    Explore Now
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </SpotlightGrid>
        </div>
      </section>

      {/* Cinematic Pulse / Portal Section */}
      <section className="py-24 md:py-40 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] bg-brand-gold opacity-[0.03] blur-[150px] rounded-full" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div ref={portalRef} className="bg-zinc-900/40 backdrop-blur-3xl border border-white/5 rounded-[2.5rem] md:rounded-[4rem] p-8 md:p-24 relative overflow-hidden group shadow-[0_100px_200px_rgba(0,0,0,0.8)]">
            <BorderBeam
              size={400}
              duration={20}
              colorFrom="var(--color-brand-gold)"
              colorTo="rgba(255, 255, 255, 0.5)"
            />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-20 items-center">
              <div className="space-y-8 md:space-y-10 order-2 lg:order-1">
                <div className="inline-flex items-center gap-3 px-5 py-2 bg-brand-gold/10 border border-brand-gold/20 rounded-2xl text-brand-gold">
                  <Sparkles className="w-4 h-4 fill-brand-gold" />
                  <span className="text-[10px] font-black uppercase tracking-[0.3em] italic">The Next Horizon</span>
                </div>
                <h2 className="text-4xl md:text-5xl lg:text-8xl font-black text-white italic leading-[1] uppercase tracking-tighter">
                  Beyond The <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-gold via-white to-brand-gold text-glow-gold">Interface</span>
                </h2>
                <p className="text-gray-500 text-base md:text-xl font-medium leading-relaxed max-w-xl italic">
                  Sungat is more than a hub. It is a cinematic nervous system designed to fuel the massive creative renaissance in Pakistan.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 md:gap-6">
                  <button className="px-8 md:px-10 py-5 bg-white text-black rounded-[2rem] font-black text-xs uppercase tracking-[0.2em] shadow-2xl hover:bg-brand-gold transition-all italic flex items-center justify-center gap-3">
                    Launch Sandbox
                    <Play className="w-4 h-4 fill-black" />
                  </button>
                  <button className="px-8 md:px-10 py-5 bg-white/5 border border-white/10 text-white rounded-[2rem] font-black text-xs uppercase tracking-[0.2em] transition-all italic hover:bg-white/10">
                    Platform Deck
                  </button>
                </div>
              </div>

              <div className="relative order-1 lg:order-2">
                <div className="absolute -inset-10 bg-brand-gold/20 blur-[100px] rounded-full animate-pulse-slow opacity-20" />
                <div className="relative aspect-video rounded-[2rem] md:rounded-[3rem] overflow-hidden border border-white/10 group shadow-2xl">
                  <img
                    src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&q=80&w=1200"
                    alt="Cinematic Still"
                    className="w-full h-full object-cover grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-1000 scale-110 group-hover:scale-100"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-white/10 backdrop-blur-3xl border border-white/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                      <Play className="w-6 h-6 md:w-8 md:h-8 text-white fill-white" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trending Now Section */}
      <section className="py-20 md:py-32 relative bg-void/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between mb-12 md:mb-16">
            <div>
              <div className="flex items-center gap-3 text-brand-gold mb-4">
                <TrendingUp className="w-5 h-5 fill-brand-gold" />
                <span className="text-[10px] md:text-xs font-black uppercase tracking-[0.3em]">Trending Now</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-black text-white tracking-tighter uppercase">
                What's <span className="italic text-brand-gold">Hot</span> Right Now
              </h2>
            </div>
          </div>

          {/* Quick Action Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mb-16">
            <motion.button
              onClick={() => onViewChange('talent')}
              whileHover={{ scale: 1.02, y: -4 }}
              whileTap={{ scale: 0.98 }}
              className="group relative overflow-hidden bg-zinc-950/40 backdrop-blur-3xl border border-white/10 rounded-[2rem] p-8 hover:border-brand-gold/30 transition-all duration-500 text-left"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-brand-gold/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-brand-gold/20 group-hover:bg-brand-gold transition-colors flex items-center justify-center mb-6">
                  <Users className="w-7 h-7 text-brand-gold group-hover:text-black transition-colors" />
                </div>
                <h3 className="text-xl font-black text-white mb-2 uppercase tracking-tight">Browse Talent</h3>
                <p className="text-gray-500 text-sm font-medium">Discover amazing actors, models, and performers</p>
              </div>
            </motion.button>

            <motion.button
              onClick={() => onViewChange('opportunities')}
              whileHover={{ scale: 1.02, y: -4 }}
              whileTap={{ scale: 0.98 }}
              className="group relative overflow-hidden bg-zinc-950/40 backdrop-blur-3xl border border-white/10 rounded-[2rem] p-8 hover:border-brand-gold/30 transition-all duration-500 text-left"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-brand-gold/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-brand-gold/20 group-hover:bg-brand-gold transition-colors flex items-center justify-center mb-6">
                  <Star className="w-7 h-7 text-brand-gold group-hover:text-black transition-colors" />
                </div>
                <h3 className="text-xl font-black text-white mb-2 uppercase tracking-tight">Find Opportunities</h3>
                <p className="text-gray-500 text-sm font-medium">Explore casting calls and job openings</p>
              </div>
            </motion.button>

            <motion.button
              onClick={() => onViewChange('locations')}
              whileHover={{ scale: 1.02, y: -4 }}
              whileTap={{ scale: 0.98 }}
              className="group relative overflow-hidden bg-zinc-950/40 backdrop-blur-3xl border border-white/10 rounded-[2rem] p-8 hover:border-brand-gold/30 transition-all duration-500 text-left"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-brand-gold/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-brand-gold/20 group-hover:bg-brand-gold transition-colors flex items-center justify-center mb-6">
                  <MapPin className="w-7 h-7 text-brand-gold group-hover:text-black transition-colors" />
                </div>
                <h3 className="text-xl font-black text-white mb-2 uppercase tracking-tight">Explore Locations</h3>
                <p className="text-gray-500 text-sm font-medium">Find the perfect filming location</p>
              </div>
            </motion.button>
          </div>

          {/* Featured Content Feed Preview */}
          <div className="bg-zinc-950/40 backdrop-blur-3xl border border-white/5 rounded-[2.5rem] p-8 md:p-12">
            <p className="text-gray-500 text-sm font-medium mb-6 text-center">
              Discover trending talent, popular locations, and exciting opportunities
            </p>
            <div className="flex justify-center gap-4">
              <button
                onClick={() => onViewChange('talent')}
                className="px-6 py-3 bg-brand-gold text-black rounded-2xl font-black text-xs uppercase tracking-widest hover:scale-105 transition-transform"
              >
                Explore All
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Grid */}
      <section className="py-20 md:py-32 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-[10px] font-black text-gray-600 uppercase tracking-[0.5em] mb-12 md:mb-20 italic">Validated By Industry Titans</p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-24 opacity-30 grayscale hover:grayscale-0 transition-all duration-1000">
            {/* Simple Logo Stand-ins */}
            <div className="text-xl md:text-2xl font-black text-white italic tracking-tighter">PARO</div>
            <div className="text-xl md:text-2xl font-black text-white italic tracking-tighter">HUM TV</div>
            <div className="text-xl md:text-2xl font-black text-white italic tracking-tighter">ARY DIGITAL</div>
            <div className="text-xl md:text-2xl font-black text-white italic tracking-tighter">GEO FILMS</div>
            <div className="text-xl md:text-2xl font-black text-white italic tracking-tighter">BOL</div>
          </div>
        </div>
      </section>
    </div>
  );
});
