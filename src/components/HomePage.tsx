import { Search, Users, MapPin, Building2, ArrowRight, Star, Loader2, Sparkles as AISparkles, X, MessageSquare, Rocket, Calendar } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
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
  const valuePropsRef = useRef<HTMLDivElement>(null);
  const stat1Ref = useRef<HTMLDivElement>(null);
  const stat2Ref = useRef<HTMLDivElement>(null);
  const stat3Ref = useRef<HTMLDivElement>(null);

  const [query, setQuery] = useState('');
  const [isScouting, setIsScouting] = useState(false);
  const [aiResult, setAiResult] = useState<{ category: string, snippet: string } | null>(null);

  const { t } = useLanguage();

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
  useStaggerCards(valuePropsRef);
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

  const valueProps = [
    {
      icon: Rocket,
      title: 'Be Discovered',
      description: 'Showcase your portfolio, get matched with AI, and increase your visibility to top producers.',
    },
    {
      icon: Calendar,
      title: 'Stay Organized',
      description: 'Manage auditions, shoot schedules, and availability all in one synchronized calendar.',
    },
    {
      icon: MessageSquare,
      title: 'Collaborate Seamlessly',
      description: 'Connect directly with production teams, share files, and manage contracts in one place.',
    },
  ];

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
      title: 'Success Stories',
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
        className="relative min-h-[90vh] sm:min-h-[95vh] flex items-center justify-center overflow-hidden bg-black"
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

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20 text-center">
          <div className="space-y-10">
            {/* Main Content - Mission-Driven */}
            <div className="flex flex-col items-center justify-center min-h-[25vh] sm:min-h-[30vh]">
              <div className="mb-4 sm:mb-6 font-bold tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500 uppercase text-xs sm:text-sm md:text-base animate-fade-in-up">
                AMPLIFYING VOICES. CONNECTING TALENT. PRODUCING DREAMS.
              </div>
              <h1 className="hero-title text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl text-white max-w-6xl mx-auto font-black leading-[1.1] tracking-tight mb-6 sm:mb-8 px-4">
                Your Voice. Your Stage. <br className="hidden sm:block" /> Your Story.
              </h1>
              <p className="hero-subtitle mt-4 sm:mt-6 lg:mt-8 text-base sm:text-lg md:text-xl lg:text-2xl text-gray-300 max-w-3xl mx-auto font-normal leading-relaxed px-4">
                Sungat connects underrepresented artists with opportunities to shine. Join the platform dedicated to creative excellence.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-8 sm:mt-10 w-full sm:w-auto px-4 justify-center">
                <button
                  onClick={() => onViewChange('profile')}
                  className="px-8 sm:px-10 py-4 sm:py-5 bg-white text-black font-bold rounded-full hover:bg-gray-200 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 text-base sm:text-lg"
                >
                  Start Your Journey
                </button>
                <button
                  onClick={() => onViewChange('talent')}
                  className="px-8 sm:px-10 py-4 sm:py-5 border-2 border-white/30 text-white font-bold rounded-full hover:bg-white/10 transition-all duration-300 backdrop-blur-sm hover:border-white/50 text-base sm:text-lg"
                >
                  Find Your Team
                </button>
              </div>
            </div>

            {/* Search Bar - ChatGPT-Inspired Clean Design */}
            <div className="hero-search max-w-2xl mx-auto px-4 w-full pt-8 z-20 relative hidden lg:block animate-fade-in-up delay-300">
              <div className="relative">
                <div className="bg-white/10 backdrop-blur-xl rounded-full border border-white/20 hover:border-white/30 focus-within:border-white/40 transition-all duration-300 shadow-2xl">
                  <div className="flex items-center px-4 py-3">
                    <Search className={`w-5 h-5 text-gray-400 mr-3 transition-colors ${isScouting ? 'animate-pulse text-blue-400' : 'group-focus-within:text-white'}`} />
                    <input
                      type="text"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      onKeyDown={handleKeyDown}
                      placeholder={t('hero.searchPlaceholder') || "Ask Sungat anything (e.g. 'Find cameraman in Lahore')"}
                      className="flex-1 bg-transparent text-white placeholder-gray-400 focus:outline-none text-base w-full"
                      disabled={isScouting}
                    />
                    <button
                      onClick={handleScout}
                      disabled={isScouting || !query.trim()}
                      className="ml-3 p-2 bg-white/90 hover:bg-white text-black rounded-full transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed hover:scale-105 active:scale-95"
                    >
                      {isScouting ? (
                        <Loader2 className="w-5 h-5 animate-spin" />
                      ) : (
                        <ArrowRight className="w-5 h-5" />
                      )}
                    </button>
                  </div>
                </div>

                {/* AI Result Popover */}
                {aiResult && (
                  <div className="absolute top-full left-0 right-0 mt-4 animate-slide-up z-50">
                    <div className="bg-white/95 backdrop-blur-xl border border-gray-200 p-5 rounded-2xl shadow-2xl mx-2">
                      <div className="flex items-start gap-4">
                        <div className="bg-gradient-to-br from-blue-500 to-purple-600 p-2 rounded-xl flex-shrink-0">
                          <AISparkles className="w-5 h-5 text-white" />
                        </div>
                        <div className="flex-1 text-left">
                          <p className="text-gray-900 text-sm font-medium leading-relaxed">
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
                          className="text-gray-400 hover:text-gray-600 p-1 hover:bg-gray-100 rounded-lg"
                        >
                          <X className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 md:bottom-12 left-0 right-0 flex justify-center z-30">
          <div
            className="animate-bounce cursor-pointer group flex flex-col items-center gap-3"
            onClick={() => valuePropsRef.current?.scrollIntoView({ behavior: 'smooth' })}
          >
            <span className="text-[10px] md:text-xs uppercase tracking-[0.2em] text-white/70 group-hover:text-white transition-colors font-semibold">
              Discover Why
            </span>
            <div className="w-[2px] h-12 md:h-16 bg-gradient-to-b from-white via-white/50 to-transparent rounded-full"></div>
          </div>
        </div>
      </section>

      {/* 3 Pillars Section - "Why Sungat?" */}
      <section ref={valuePropsRef} className="py-20 sm:py-32 bg-zinc-900 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 sm:mb-24">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-6">Why Sungat?</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
            {valueProps.map((prop, index) => (
              <div key={index} className="text-center group stagger-card">
                <div className="w-20 h-20 mx-auto bg-white/5 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-white/10 transition-colors duration-300 border border-white/10 group-hover:border-white/20 hover:scale-110 transform transition-transform">
                  <prop.icon className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-4">{prop.title}</h3>
                <p className="text-gray-400 leading-relaxed text-sm sm:text-base">
                  {prop.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trusted Partners Marquee - Premium Addition */}
      <section className="py-8 bg-black border-t border-white/10 overflow-hidden relative z-20">
        <p className="text-center text-gray-500 text-xs font-bold tracking-[0.3em] uppercase mb-6">Trusted by Industry Leaders</p>
        <div className="relative w-full max-w-full overflow-hidden">
          <div className="flex animate-marquee gap-12 sm:gap-20 items-center min-w-full px-4">
            {/* Duplicate logos strictly for the marquee effect. Real logos would be images. Using placeholders. */}
            {[...Array(2)].map((_, i) => (
              <div key={i} className="flex gap-12 sm:gap-20 items-center flex-shrink-0">
                <span className="text-white/40 font-black text-xl sm:text-2xl uppercase tracking-tighter hover:text-white transition-colors cursor-default">ARY Digital</span>
                <span className="text-white/40 font-black text-xl sm:text-2xl uppercase tracking-tighter hover:text-white transition-colors cursor-default">HUM TV</span>
                <span className="text-white/40 font-black text-xl sm:text-2xl uppercase tracking-tighter hover:text-white transition-colors cursor-default">Geo Entertainment</span>
                <span className="text-white/40 font-black text-xl sm:text-2xl uppercase tracking-tighter hover:text-white transition-colors cursor-default">See Prime</span>
                <span className="text-white/40 font-black text-xl sm:text-2xl uppercase tracking-tighter hover:text-white transition-colors cursor-default">MD Productions</span>
                <span className="text-white/40 font-black text-xl sm:text-2xl uppercase tracking-tighter hover:text-white transition-colors cursor-default">7th Sky</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section ref={featuresRef} className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-black mb-4">Explore Our Services</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Everything you need to create your next masterpiece
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group relative h-[400px] rounded-2xl overflow-hidden cursor-pointer stagger-card"
                onClick={feature.action}
              >
                <div className="absolute inset-0">
                  <img
                    src={feature.image}
                    alt={feature.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300"></div>
                </div>

                <div className="absolute inset-0 p-6 flex flex-col justify-end">
                  <div className="bg-white/10 backdrop-blur-md w-12 h-12 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>

                  <h3 className="text-2xl font-bold text-white mb-2">{feature.title}</h3>
                  <p className="text-gray-300 text-sm mb-4 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                    {feature.description}
                  </p>

                  <div className="flex items-center justify-between border-t border-white/20 pt-4">
                    <span className="text-white/80 font-medium text-sm">{feature.stats}</span>
                    <div className="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center transform -rotate-45 group-hover:rotate-0 transition-transform duration-300">
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section with Parallax */}
      <section className="py-24 bg-zinc-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&q=80')] bg-fixed bg-cover bg-center"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div ref={stat1Ref} className="p-8">
              <div className="text-5xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500 mb-2 count-up">
                500+
              </div>
              <div className="text-gray-400 font-medium tracking-wide uppercase">Verified Talents</div>
            </div>
            <div ref={stat2Ref} className="p-8 border-t md:border-t-0 md:border-l border-white/10">
              <div className="text-5xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500 mb-2 count-up">
                100+
              </div>
              <div className="text-gray-400 font-medium tracking-wide uppercase">Production Locations</div>
            </div>
            <div ref={stat3Ref} className="p-8 border-t md:border-t-0 md:border-l border-white/10">
              <div className="text-5xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-red-500 mb-2 count-up">
                50+
              </div>
              <div className="text-gray-400 font-medium tracking-wide uppercase">Successful Projects</div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-black mb-4">What Prodcucers Say</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-gray-50 p-8 rounded-2xl border border-gray-100">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 italic mb-6">"{testimonial.content}"</p>
                <div>
                  <div className="font-bold text-black">{testimonial.name}</div>
                  <div className="text-sm text-gray-500">{testimonial.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-black text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 to-purple-900/20"></div>
        <div className="relative z-10 px-4">
          <h2 className="text-4xl md:text-6xl font-black mb-8">Ready to Start Your Journey?</h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-10">
            Join the fastest growing community of creative professionals in Pakistan.
          </p>
          <button
            onClick={() => onViewChange('talent')}
            className="px-10 py-5 bg-white text-black font-bold rounded-full text-lg hover:bg-gray-200 transition-transform hover:scale-105 shadow-xl"
          >
            Get Started Now
          </button>
        </div>
      </section>
    </div>
  );
}
