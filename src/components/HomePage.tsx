import { Search, Users, MapPin, Building2, Sparkles, ArrowRight, Star } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useScrollReveal, useStaggerCards, useCountUp } from '../hooks/useGSAP';

gsap.registerPlugin(ScrollTrigger);

interface HomePageProps {
  onViewChange: (view: string) => void;
}

export function HomePage({ onViewChange }: HomePageProps) {
  const heroRef = useRef<HTMLDivElement>(null);
  const featuresRef = useRef<HTMLDivElement>(null);
  const stat1Ref = useRef<HTMLDivElement>(null);
  const stat2Ref = useRef<HTMLDivElement>(null);
  const stat3Ref = useRef<HTMLDivElement>(null);

  // Initialize scroll animations
  useScrollReveal();
  useStaggerCards(featuresRef);
  useCountUp(stat1Ref, 500, 2.5);
  useCountUp(stat2Ref, 100, 2.5);
  useCountUp(stat3Ref, 50, 2.5);

  useEffect(() => {
    // Hero title animation
    if (heroRef.current) {
      const tl = gsap.timeline();
      tl.fromTo(
        '.hero-title',
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1, ease: 'power3.out' }
      )
        .fromTo(
          '.hero-subtitle',
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
          '-=0.5'
        )
        .fromTo(
          '.hero-search',
          { opacity: 0, scale: 0.95 },
          { opacity: 1, scale: 1, duration: 0.8, ease: 'back.out(1.2)' },
          '-=0.4'
        );
    }

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  const features = [
    {
      icon: Users,
      title: 'Discover Talent',
      description: 'Browse through our curated database of actors, models, musicians, and more',
      action: () => onViewChange('talent'),
      stats: '500+ Professionals',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=60&w=800',
    },
    {
      icon: MapPin,
      title: 'Find Locations',
      description: 'Explore stunning locations with complete packages for your productions',
      action: () => onViewChange('locations'),
      stats: '100+ Locations',
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=60&w=800',
    },
    {
      icon: Building2,
      title: 'Production Houses',
      description: 'Connect with top production houses across Pakistan',
      action: () => onViewChange('productions'),
      stats: '50+ Studios',
      image: 'https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?auto=format&fit=crop&q=60&w=800',
    },
    {
      icon: Sparkles,
      title: 'Art Services',
      description: 'Complete art department solutions for your media projects',
      action: () => onViewChange('contact'),
      stats: 'Full Service',
      image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&q=60&w=800',
    },
  ];

  const testimonials = [
    {
      name: 'Ahmed Khan',
      role: 'Film Director',
      content: 'Sungat made finding the perfect cast incredibly easy. The platform is intuitive and professional.',
      rating: 5,
    },
    {
      name: 'Sara Ali',
      role: 'Production Manager',
      content: 'Best location scouting platform in Pakistan. Saved us weeks of work on our last project.',
      rating: 5,
    },
    {
      name: 'Bilal Sheikh',
      role: 'Commercial Producer',
      content: 'The production house network here is unmatched. Found amazing partners for our campaigns.',
      rating: 5,
    },
  ];

  return (
    <div className="flex-1 overflow-hidden font-montserrat">
      {/* Hero Section - Black Background */}
      <section
        ref={heroRef}
        className="relative min-h-[95vh] flex items-center justify-center overflow-hidden bg-black"
      >
        {/* Background Image with Overlay - Optimized */}
        <div className="absolute inset-0 z-0 select-none pointer-events-none">
          <img
            src="https://images.unsplash.com/photo-1574267432553-4b4628081c31?auto=format&fit=crop&q=60&w=1920"
            alt="Studio Background"
            className="w-full h-full object-cover opacity-40 animate-ken-burns will-change-transform"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/90 via-black/40 to-black"></div>
        </div>

        {/* Cinematic Grain/Pattern */}
        <div className="absolute inset-0 pattern-grid-white opacity-20 z-0 mix-blend-overlay"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 py-20 text-center">
          <div className="space-y-10">
            {/* Main Content - Quote Only */}
            <div className="flex flex-col items-center justify-center min-h-[30vh]">
              <h1 className="hero-subtitle text-3xl sm:text-4xl md:text-6xl text-white max-w-6xl mx-auto font-light leading-snug tracking-wider">
                The stories we tell define us.<br />
                <span className="block mt-2">The lessons we learn inspire us.</span>
                <span className="block mt-2">The ideas that we share ignite us.</span>
              </h1>
              <p className="hero-subtitle mt-12 text-sm sm:text-base md:text-lg text-gray-400 max-w-2xl mx-auto font-normal tracking-[0.2em] uppercase">
                For us helping you achieve your goal is our goal.
              </p>
            </div>

            {/* Search Bar */}
            <div className="hero-search max-w-3xl mx-auto px-4 w-full pt-8">
              <div className="glass-dark rounded-full p-2 flex flex-col sm:flex-row gap-2 shadow-2xl border border-white/20 hover:border-white/40 transition-colors duration-300">
                <div className="flex-1 flex items-center px-6 bg-white/5 rounded-full backdrop-blur-md border border-white/5 h-16 group focus-within:bg-white/10 transition-all">
                  <Search className="w-6 h-6 text-gray-400 mr-4 flex-shrink-0 group-focus-within:text-white transition-colors" />
                  <input
                    type="text"
                    placeholder="Scout talent, locations, studios..."
                    className="flex-1 bg-transparent text-white placeholder-gray-400 focus:outline-none font-medium text-lg min-w-0"
                  />
                </div>
                <button className="h-16 px-10 flex items-center justify-center space-x-2 whitespace-nowrap bg-white text-black hover:bg-gray-200 rounded-full transition-all duration-300 transform hover:scale-105">
                  <span className="font-bold text-lg">SCOUT</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="flex justify-center items-center gap-8 pt-4 opacity-70">
              <span className="text-xs font-bold tracking-[0.2em] text-white/60">ACTORS</span>
              <div className="w-1 h-1 bg-white/40 rounded-full"></div>
              <span className="text-xs font-bold tracking-[0.2em] text-white/60">LOCATIONS</span>
              <div className="w-1 h-1 bg-white/40 rounded-full"></div>
              <span className="text-xs font-bold tracking-[0.2em] text-white/60">CREW</span>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce cursor-pointer group" onClick={() => featuresRef.current?.scrollIntoView({ behavior: 'smooth' })}>
          <div className="flex flex-col items-center gap-3">
            <span className="text-[10px] uppercase tracking-[0.2em] text-white/50 group-hover:text-white transition-colors">Scroll to Discover</span>
            <div className="w-[1px] h-12 bg-gradient-to-b from-white to-transparent"></div>
          </div>
        </div>
      </section>

      {/* Features Section - White Background */}
      <section className="py-24 px-4 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col items-center text-center mb-16 px-4 gap-6">
            <div className="inline-block px-4 py-2 bg-black text-white rounded-full mb-2">
              <span className="text-sm font-bold tracking-widest uppercase">Production Essentials</span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-7xl font-black text-black leading-tight tracking-tight max-w-4xl">
              EVERYTHING YOU NEED
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-gray-500 via-black to-gray-500">
                IN ONE TAKE
              </span>
            </h2>
            <p className="text-lg md:text-xl text-gray-600 max-w-2xl leading-relaxed font-medium">
              From pre-production to post, find the right people and places to bring your script to life.
            </p>
          </div>

          <div ref={featuresRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 px-4">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  onClick={feature.action}
                  className="card-animate group relative h-[450px] rounded-[2rem] overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-700 ease-out"
                >
                  {/* Background Image - Full Color */}
                  <div className="absolute inset-0">
                    <img
                      src={feature.image}
                      alt={feature.title}
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent transition-opacity duration-300"></div>
                  </div>

                  {/* Content */}
                  <div className="absolute inset-0 p-8 flex flex-col justify-end text-white z-10 text-center items-center">
                    <div className="transform translate-y-8 group-hover:translate-y-0 transition-transform duration-500 ease-out flex flex-col items-center">
                      <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-xl flex items-center justify-center mb-6 border border-white/20 group-hover:bg-white group-hover:text-black transition-all duration-300">
                        <Icon className="w-7 h-7" />
                      </div>

                      <h3 className="text-2xl font-black mb-3 leading-none uppercase tracking-tight">
                        {feature.title}
                      </h3>

                      <p className="text-gray-200 text-sm mb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100 font-medium leading-relaxed">
                        {feature.description}
                      </p>

                      <div className="flex items-center text-sm font-bold tracking-widest uppercase">
                        <span className="border-b-2 border-white pb-1 group-hover:border-black group-hover:text-black transition-colors">Start Scouting</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stats Section - Black Background */}
      <section className="py-32 px-4 bg-black relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&q=60&w=1200"
            alt="Production Set"
            className="w-full h-full object-cover opacity-20 grayscale"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-black"></div>
        </div>
        <div className="absolute inset-0 pattern-grid-white opacity-10"></div>

        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="flex flex-col items-center text-center mb-20 gap-8">
            <div className="max-w-3xl">
              <h2 className="text-4xl md:text-5xl lg:text-7xl font-black text-white mb-6 uppercase tracking-tighter">
                Industry Standard
              </h2>
              <p className="text-xl text-gray-400 leading-relaxed max-w-2xl mx-auto">Join the network that powers Pakistan's most ambitious productions.</p>
            </div>

            <button className="px-8 py-4 border border-white/20 text-white rounded-full font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-300 backdrop-blur-sm">
              View Success Stories
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 border-t border-white/10 pt-16">
            <div className="group text-center">
              <div ref={stat1Ref} className="text-6xl md:text-7xl lg:text-8xl font-black text-white mb-2 leading-none">
                0+
              </div>
              <p className="text-lg text-gray-300 font-bold uppercase tracking-wider mb-2">Talent Profiles</p>
              <p className="text-sm text-gray-500">From emerging stars to industry veterans</p>
            </div>
            <div className="group text-center">
              <div ref={stat2Ref} className="text-6xl md:text-7xl lg:text-8xl font-black text-white mb-2 leading-none">
                0+
              </div>
              <p className="text-lg text-gray-300 font-bold uppercase tracking-wider mb-2">Unique Locations</p>
              <p className="text-sm text-gray-500">Scouted and verified for cinema</p>
            </div>
            <div className="group text-center">
              <div ref={stat3Ref} className="text-6xl md:text-7xl lg:text-8xl font-black text-white mb-2 leading-none">
                0+
              </div>
              <p className="text-lg text-gray-300 font-bold uppercase tracking-wider mb-2">Studios</p>
              <p className="text-sm text-gray-500">Professional production partners</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section - White Background */}
      <section className="py-24 px-4 bg-white border-b border-gray-100 relative">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <div className="inline-block px-4 py-2 bg-gray-100 text-black rounded-full mb-6">
              <span className="text-sm font-bold tracking-widest uppercase">Community</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-black mb-4 tracking-tight">
              DIRECTOR'S CUT
            </h2>
            <p className="text-xl text-gray-600 font-medium">Hear from the people shaping the industry</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-gray-50 p-10 rounded-3xl hover:shadow-xl transition-all duration-300 border border-gray-100 group"
              >
                <div className="flex gap-1 mb-8 opacity-50 group-hover:opacity-100 transition-opacity">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-black fill-black" />
                  ))}
                </div>
                <p className="text-xl text-black font-medium mb-8 leading-relaxed">
                  "{testimonial.content}"
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-black flex items-center justify-center text-white font-black text-lg">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-bold text-black uppercase tracking-wide text-sm">{testimonial.name}</p>
                    <p className="text-sm text-gray-500 font-medium">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section - Gray Background */}
      <section className="relative py-32 px-4 overflow-hidden bg-white">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?auto=format&fit=crop&q=60&w=1200"
            alt="Studio Background"
            className="w-full h-full object-cover opacity-10"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-white/90"></div>
        </div>
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <div className="bg-black rounded-[3rem] p-12 lg:p-24 shadow-2xl relative overflow-hidden group">
            {/* Background Gradient/Image */}
            <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-black to-gray-900 z-0"></div>
            <img
              src="https://images.unsplash.com/photo-1601506521937-0121a7fc2a6b?auto=format&fit=crop&q=60&w=1200"
              alt="Clapboard"
              className="absolute inset-0 w-full h-full object-cover opacity-20 mix-blend-overlay group-hover:scale-105 transition-transform duration-700"
              loading="lazy"
            />
            <div className="absolute inset-0 pattern-grid opacity-20 z-0 mix-blend-overlay"></div>
            <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.1),transparent_50%)]"></div>

            <div className="relative z-10">
              <h2 className="text-5xl md:text-6xl lg:text-8xl font-black text-white mb-8 tracking-tighter leading-none">
                QUIET ON SET.
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-gray-400 to-white">
                  WE'RE ROLLING.
                </span>
              </h2>
              <p className="text-xl md:text-2xl text-gray-400 mb-12 max-w-3xl mx-auto leading-relaxed">
                The industry is waiting for your next move. Join Sungat today and start creating.
              </p>
              <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
                <button
                  onClick={() => onViewChange('profiles')}
                  className="px-12 py-5 bg-white text-black text-lg font-black uppercase tracking-widest rounded-full hover:scale-105 transition-transform duration-300 shadow-[0_0_40px_rgba(255,255,255,0.3)] hover:shadow-[0_0_60px_rgba(255,255,255,0.5)]"
                >
                  Create Profile
                </button>
                <button
                  onClick={() => onViewChange('contact')}
                  className="px-12 py-5 border-2 border-white/20 text-white text-lg font-bold uppercase tracking-widest rounded-full hover:bg-white/10 transition-colors"
                >
                  Contact Us
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
