import { Search, Users, MapPin, Building2, ArrowRight, Star, Loader2, Sparkles as AISparkles, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { smartSearch } from '../lib/ai';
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

  const [query, setQuery] = useState('');
  const [isScouting, setIsScouting] = useState(false);
  const [aiResult, setAiResult] = useState<{ category: string, snippet: string } | null>(null);

  const handleScout = async () => {
    if (!query.trim()) return;

    setIsScouting(true);
    setAiResult(null);

    // Simulate AI thinking time for effect + API call
    const result = await smartSearch(query);

    setIsScouting(false);
    setAiResult(result);

    // Auto-redirect after a delay if it's a specific category
    if (result.category !== 'general') {
      setTimeout(() => {
        onViewChange(result.category);
      }, 2500);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleScout();
    }
  };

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
      icon: Star,
      title: 'Real Stories',
      description: 'See how Sungat is launching careers and powering productions across Pakistan',
      action: () => onViewChange('success-stories'),
      stats: 'Case Studies',
      image: 'https://images.unsplash.com/photo-1519999482648-25049ddd37b1?auto=format&fit=crop&q=60&w=800',
    },
  ];

  const testimonials = [
    {
      name: 'Zain Ahmed',
      role: 'Casting Director',
      content: 'Sungat has revolutionized how we cast for TV serials. The talent pool is diverse, professional, and easily accessible.',
      rating: 5,
    },
    {
      name: 'Zara Sheikh',
      role: 'Line Producer',
      content: 'Finding verified locations used to take weeks. With Sungat, we secured our entire shoot schedule in just two days.',
      rating: 5,
    },
    {
      name: 'Rafay Mahmood',
      role: 'Music Video Director',
      content: 'The most comprehensive database for art directors and crew in Pakistan. Essential for any serious production.',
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
            {/* Main Content - Mission-Driven */}
            <div className="flex flex-col items-center justify-center min-h-[30vh]">
              <div className="mb-6 font-bold tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500 uppercase text-sm md:text-base animate-fade-in-up">
                Amplifying voices. Connecting talent. Producing dreams.
              </div>
              <h1 className="hero-subtitle text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-white max-w-6xl mx-auto font-black leading-tight tracking-tight mb-8">
                The Stage is Yours.
              </h1>
              <p className="hero-subtitle mt-8 text-lg sm:text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto font-normal leading-relaxed">
                Sungat connects underrepresented artists with visionary producers in Pakistan’s first digital ecosystem for the creative arts.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mt-8">
                <button
                  onClick={() => onViewChange('talent')}
                  className="px-8 py-4 bg-white text-black font-bold rounded-full hover:bg-gray-200 transition-colors shadow-lg hover:shadow-xl"
                >
                  Find Talent
                </button>
                <button
                  onClick={() => onViewChange('profiles')}
                  className="px-8 py-4 border-2 border-white/30 text-white font-bold rounded-full hover:bg-white/10 transition-colors backdrop-blur-sm"
                >
                  List Your Profile
                </button>
              </div>
            </div>

            {/* Search Bar - ChatGPT-Inspired Clean Design */}
            <div className="hero-search max-w-3xl mx-auto px-4 sm:px-6 w-full pt-8 sm:pt-12 z-20 relative">
              {/* Main Search Container */}
              <div className="relative">
                <div className="bg-white/10 backdrop-blur-xl rounded-full border-2 border-white/20 hover:border-white/30 focus-within:border-white/40 transition-all duration-300 shadow-2xl hover:shadow-[0_20px_60px_rgba(255,255,255,0.15)]">
                  <div className="flex items-center px-5 sm:px-6 py-3 sm:py-4">
                    {/* Search Icon */}
                    <Search className={`w-5 h-5 sm:w-6 sm:h-6 text-gray-400 mr-3 sm:mr-4 flex-shrink-0 transition-colors ${isScouting ? 'animate-pulse text-blue-400' : 'group-focus-within:text-white'}`} />

                    {/* Input */}
                    <input
                      type="text"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      onKeyDown={handleKeyDown}
                      placeholder="Ask Sungat anything..."
                      className="flex-1 bg-transparent text-white placeholder-gray-400 focus:outline-none font-normal text-base sm:text-lg min-w-0"
                      disabled={isScouting}
                    />

                    {/* Scout Button - Integrated */}
                    <button
                      onClick={handleScout}
                      disabled={isScouting || !query.trim()}
                      className="ml-2 sm:ml-3 p-2.5 sm:p-3 bg-white/90 hover:bg-white text-black rounded-full transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed hover:scale-110 active:scale-95 flex-shrink-0"
                      title="Scout with AI"
                    >
                      {isScouting ? (
                        <Loader2 className="w-5 h-5 sm:w-6 sm:h-6 animate-spin" />
                      ) : (
                        <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6" />
                      )}
                    </button>
                  </div>
                </div>

                {/* AI Result Popover - Clean Design */}
                {aiResult && (
                  <div className="absolute top-full left-0 right-0 mt-4 animate-slide-up">
                    <div className="bg-white/95 backdrop-blur-xl border border-gray-200 p-4 sm:p-5 rounded-2xl shadow-2xl mx-4">
                      <div className="flex items-start space-x-3 sm:space-x-4">
                        <div className="bg-gradient-to-br from-blue-500 to-purple-600 p-2 rounded-xl flex-shrink-0">
                          <AISparkles className="w-5 h-5 text-white" />
                        </div>
                        <div className="flex-1 text-left min-w-0">
                          <p className="text-gray-900 text-sm sm:text-base font-medium leading-relaxed">
                            {aiResult.snippet}
                          </p>
                          {aiResult.category !== 'general' && (
                            <p className="text-xs text-gray-500 mt-2 flex items-center gap-1">
                              <span className="inline-block w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse"></span>
                              Redirecting to {aiResult.category}...
                            </p>
                          )}
                        </div>
                        <button
                          onClick={() => setAiResult(null)}
                          className="text-gray-400 hover:text-gray-600 flex-shrink-0 p-1 hover:bg-gray-100 rounded-lg transition-colors"
                        >
                          <X className="w-4 h-4 sm:w-5 sm:h-5" />
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Subtle Helper Text */}
              <p className="text-center text-gray-500 text-xs sm:text-sm mt-4 font-light">
                Search for talent, locations, or production opportunities
              </p>
            </div>
          </div>
        </div>

        {/* Scroll Indicator - Centered */}
        <div className="absolute bottom-8 md:bottom-12 left-0 right-0 flex justify-center z-30">
          <div
            className="animate-bounce cursor-pointer group flex flex-col items-center gap-3"
            onClick={() => featuresRef.current?.scrollIntoView({ behavior: 'smooth' })}
          >
            <span className="text-[10px] md:text-xs uppercase tracking-[0.2em] text-white/70 group-hover:text-white transition-colors font-semibold">
              Scroll to Discover
            </span>
            <div className="w-[2px] h-12 md:h-16 bg-gradient-to-b from-white via-white/50 to-transparent rounded-full"></div>
          </div>
        </div>
      </section>

      {/* User Type Selection - Quick Start */}
      <section className="py-20 px-4 bg-gradient-to-b from-black to-gray-900 relative overflow-hidden border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Choose Your Path
            </h2>
            <p className="text-gray-400 text-lg">
              Whether you're looking to be discovered or discover talent, we've got you covered.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* For Talent */}
            <div className="group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 hover:bg-white/10 hover:border-white/30 transition-all duration-500 cursor-pointer">
              <div className="absolute top-4 right-4 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-300">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-black text-white mb-4 mt-8">For Talent</h3>
              <p className="text-gray-300 mb-6 leading-relaxed">
                Actors, models, voice artists, and crew members looking to showcase their skills and get discovered.
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start gap-3 text-gray-400">
                  <div className="w-1.5 h-1.5 bg-white rounded-full mt-2 flex-shrink-0"></div>
                  <span>Create your portfolio</span>
                </li>
                <li className="flex items-start gap-3 text-gray-400">
                  <div className="w-1.5 h-1.5 bg-white rounded-full mt-2 flex-shrink-0"></div>
                  <span>Get matched with opportunities</span>
                </li>
                <li className="flex items-start gap-3 text-gray-400">
                  <div className="w-1.5 h-1.5 bg-white rounded-full mt-2 flex-shrink-0"></div>
                  <span>Manage your schedule</span>
                </li>
              </ul>
              <button
                onClick={() => onViewChange('talent')}
                className="w-full py-4 bg-white text-black font-bold rounded-xl hover:bg-gray-200 transition-all duration-300 group-hover:shadow-xl"
              >
                Browse Opportunities
              </button>
            </div>

            {/* For Producers */}
            <div className="group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 hover:bg-white/10 hover:border-white/30 transition-all duration-500 cursor-pointer">
              <div className="absolute top-4 right-4 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-300">
                <Building2 className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-black text-white mb-4 mt-8">For Producers</h3>
              <p className="text-gray-300 mb-6 leading-relaxed">
                Production houses, casting directors, and clients looking to find the perfect team for their projects.
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start gap-3 text-gray-400">
                  <div className="w-1.5 h-1.5 bg-white rounded-full mt-2 flex-shrink-0"></div>
                  <span>Post casting calls</span>
                </li>
                <li className="flex items-start gap-3 text-gray-400">
                  <div className="w-1.5 h-1.5 bg-white rounded-full mt-2 flex-shrink-0"></div>
                  <span>AI-powered talent matching</span>
                </li>
                <li className="flex items-start gap-3 text-gray-400">
                  <div className="w-1.5 h-1.5 bg-white rounded-full mt-2 flex-shrink-0"></div>
                  <span>Organize production schedules</span>
                </li>
              </ul>
              <button
                onClick={() => onViewChange('productions')}
                className="w-full py-4 bg-white text-black font-bold rounded-xl hover:bg-gray-200 transition-all duration-300 group-hover:shadow-xl"
              >
                Find Your Team
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section - White Background */}
      <section className="py-24 px-4 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col items-center text-center mb-16 px-4 gap-6">
            <div
              className="inline-block px-4 py-2 bg-black text-white rounded-full mb-2 cursor-pointer hover:bg-gray-800 transition-colors"
              onClick={() => onViewChange('how-it-works')}
            >
              <span className="text-sm font-bold tracking-widest uppercase">How Sungat Works</span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-7xl font-black text-black leading-tight tracking-tight max-w-4xl">
              THREE PILLARS
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-gray-500 via-black to-gray-500">
                ONE PLATFORM
              </span>
            </h2>
            <p className="text-lg md:text-xl text-gray-600 max-w-2xl leading-relaxed font-medium">
              Everything you need to be discovered, stay organized, and collaborate seamlessly.
            </p>
          </div>

          <div ref={featuresRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 px-4">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  onClick={feature.action}
                  className="card-animate group relative h-[380px] sm:h-[450px] rounded-[2rem] overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-700 ease-out"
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

            <button
              onClick={() => onViewChange('success-stories')}
              className="px-8 py-4 border border-white/20 text-white rounded-full font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-300 backdrop-blur-sm"
            >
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
