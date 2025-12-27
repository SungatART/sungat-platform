import { Search, Users, MapPin, Building2, Star, Clapperboard, ArrowRight, CheckCircle2 } from 'lucide-react';
import { SpotlightGrid } from './Spotlight';
import { BorderBeam } from './BorderBeam';
import { useRef } from 'react';
import { useScrollReveal, useStaggerCards, useWordReveal, useMagneticButton } from '../hooks/useGSAP';

interface HomePageProps {
  onViewChange: (view: string) => void;
  onSearchClick: () => void;
}

export function HomePage({ onViewChange, onSearchClick }: HomePageProps) {
  const heroRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const scoutBtnRef = useRef<HTMLButtonElement>(null);
  const pillarsRef = useRef<HTMLDivElement>(null);
  const portalRef = useRef<HTMLDivElement>(null);

  // Initialize animations
  useScrollReveal();
  useStaggerCards(pillarsRef);
  useStaggerCards(portalRef);
  useWordReveal(titleRef);
  useWordReveal(taglineRef);
  useMagneticButton(scoutBtnRef);

  const features = [
    {
      icon: Users,
      title: 'Discover Talent',
      description: 'Connect with Pakistan\'s most prestigious pool of verified professional actors and models.',
      action: () => onViewChange('talent'),
      stats: '500+ Verified',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=1200',
    },
    {
      icon: MapPin,
      title: 'Premium Locations',
      description: 'Access exclusive heritage sites and modern architectural marvels for your production.',
      action: () => onViewChange('locations'),
      stats: '120+ Prime Sites',
      image: 'https://images.unsplash.com/photo-1478720568477-152d9baf1df4?auto=format&fit=crop&q=80&w=1200',
    },
    {
      icon: Building2,
      title: 'Digital Studios',
      description: 'State-of-the-art production facilities equipped with world-class gear and tech.',
      action: () => onViewChange('productions'),
      stats: '45+ Smart Studios',
      image: 'https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?auto=format&fit=crop&q=80&w=1200',
    },
    {
      icon: Star,
      title: 'Success Stories',
      description: 'Explore how we\'ve empowered the next generation of professional storytellers.',
      action: () => onViewChange('success-stories'),
      stats: '8K+ Applications',
      image: 'https://images.unsplash.com/photo-1493666438817-866a91353ca9?auto=format&fit=crop&q=80&w=1200',
    },
  ];


  return (
    <div className="flex-1 overflow-hidden font-body relative">
      {/* Cinematic "Living" Background Layer - Drifting Lights */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        {/* Deep Green Ambient Pulse */}
        <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-tv-green/5 rounded-full blur-[100px] animate-drift opacity-50" />
        {/* White Highlight Drift */}
        <div className="absolute bottom-[20%] right-[-5%] w-[40vw] h-[40vw] bg-white/5 rounded-full blur-[120px] animate-drift-slow opacity-30" />
      </div>
      <section ref={heroRef} className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Heritage Background */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[#030305]/70 z-10" />
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover opacity-60 scale-105"
          >
            <source src="https://assets.mixkit.co/videos/preview/mixkit-set-of-lights-in-a-television-studio-34449-large.mp4" type="video/mp4" />
          </video>
          {/* Spotlight Effect Overlay */}
          <div className="absolute inset-0 z-20 pointer-events-none bg-gradient-to-b from-void/20 via-transparent to-void" />

          {/* Heritage Overlay UI */}
          <div className="absolute top-10 left-10 z-30 hidden lg:block">
            <div className="flex items-center gap-3 text-white/20 font-bold tracking-[0.2em] text-xs uppercase">
              <div className="w-2 h-2 rounded-full bg-record-red animate-pulse" />
              REC: LIVE SCENE 01
            </div>
          </div>
          <div className="absolute bottom-10 right-10 z-30 hidden lg:block">
            <div className="text-white/20 font-bold tracking-[0.2em] text-xs uppercase">
              SNGT_EXT_01 // V2.0.4
            </div>
          </div>
        </div>

        {/* Cinematic Background Video */}
        <div className="absolute inset-x-0 top-0 h-[100svh] z-0 overflow-hidden pointer-events-none">
          <video
            key="hero-video"
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover opacity-60 scale-105"
          >
            <source src="https://videos.pexels.com/video-files/3045163/3045163-hd_1920_1080_24fps.mp4" type="video/mp4" />
          </video>
          {/* Cinematic Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-void" />
        </div>

        <div className="relative z-30 w-full h-full flex items-center justify-center min-h-[90vh]">
          <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pt-24 sm:pt-32">

            <div className="flex flex-col items-center justify-center text-center w-full space-y-8 sm:space-y-12">

              {/* Logo Mark - Minimal Centerpiece */}
              <div className="flex flex-col items-center space-y-8 animate-fade-in py-12">
                <div className="relative group cursor-pointer">
                  <div className="absolute -inset-4 bg-tv-green/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                  <img
                    src={`${import.meta.env.BASE_URL}sungat-logo.png`}
                    alt="SUNGAT"
                    className="w-20 h-20 sm:w-32 sm:h-32 object-contain invert brightness-0 filter drop-shadow-[0_0_25px_rgba(255,255,255,0.3)] hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <span className="text-tv-green font-display font-black text-[10px] sm:text-xs md:text-sm uppercase tracking-[0.5em] opacity-60 border-b border-tv-green/10 pb-4">
                  Legacy
                </span>
              </div>

              {/* Mission Statement - Static & Centered */}
              <div className="w-full py-8 sm:py-12 border-y border-white/5 bg-black/40 backdrop-blur-md relative overflow-hidden group">
                {/* Cinematic Ambient Glow */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-tv-green/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />

                <div className="max-w-4xl mx-auto px-4 text-center">
                  <div className="space-y-4 sm:space-y-6">
                    {/* Poetic Lines */}
                    <p className="text-white/60 font-body text-sm sm:text-base md:text-lg tracking-widest uppercase font-light leading-relaxed">
                      <span className="block hover:text-white transition-colors duration-500">The stories we tell define us.</span>
                      <span className="block mt-2 hover:text-white transition-colors duration-500">The lessons we learn inspire us.</span>
                      <span className="block mt-2 hover:text-white transition-colors duration-500">The ideas that we share ignite us.</span>
                    </p>

                    {/* Divider Icon */}
                    <div className="flex justify-center py-2">
                      <div className="w-1 h-8 bg-gradient-to-b from-transparent via-tv-green/50 to-transparent" />
                    </div>

                    {/* Core Promise - Impact Text */}
                    <p className="font-display font-black text-lg sm:text-xl md:text-2xl lg:text-3xl text-white uppercase tracking-tight leading-tight">
                      <span className="text-tv-green drop-shadow-[0_0_15px_rgba(34,197,94,0.4)]">
                        Helping you achieve your goal is our goal.
                      </span>
                    </p>
                  </div>
                </div>
              </div>

              {/* Main Search Module */}
              <div className="w-full max-w-3xl mx-auto">
                <div className="relative group">
                  <div className="absolute -inset-1 bg-tv-green rounded-2xl opacity-10 group-hover:opacity-30 blur transition duration-700" />
                  <BorderBeam size={200} duration={12} delay={0} colorFrom="#22c55e" colorTo="#ffffff" />

                  <div className="relative flex flex-col sm:flex-row items-center bg-black/60 backdrop-blur-2xl border border-white/5 rounded-2xl p-2 sm:p-3 gap-2 transition-all duration-500 hover:border-white/20 hover:shadow-[0_0_50px_rgba(34,197,94,0.1)]">
                    <div className="flex items-center flex-1 w-full pl-2 sm:pl-4">
                      <Search className="w-5 h-5 text-gray-500 group-focus-within:text-tv-green transition-colors flex-shrink-0" />
                      <input
                        type="text"
                        onClick={onSearchClick}
                        readOnly
                        placeholder="Search talent, roles, production houses..."
                        className="w-full bg-transparent border-none text-white placeholder-gray-600 focus:ring-0 text-sm sm:text-base lg:text-lg px-3 py-2 sm:py-3 font-body cursor-pointer"
                      />
                      <div className="hidden lg:flex items-center gap-2 mr-3 px-2 py-1 bg-white/5 rounded-md border border-white/10 flex-shrink-0">
                        <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest whitespace-nowrap">⌘ K</span>
                      </div>
                    </div>

                    <button
                      ref={scoutBtnRef}
                      onClick={() => onViewChange('talent')}
                      className="w-full sm:w-auto bg-tv-green text-black px-8 sm:px-10 py-3 sm:py-3.5 rounded-xl font-black uppercase tracking-widest hover:bg-white hover:scale-105 transition-all duration-500 shadow-glow-white text-sm sm:text-base font-display"
                    >
                      Discover
                    </button>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* 3 Pillars Section - "Why Sungat?" */}
      <section ref={pillarsRef} className="py-24 sm:py-32 bg-cinema relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16 sm:mb-24">
            <h2 className="text-4xl sm:text-6xl font-display font-black text-white mb-6 uppercase tracking-tighter">The <span className="text-tv-green">3 Pillars</span></h2>
            <p className="text-script text-lg sm:text-xl max-w-2xl mx-auto font-medium">
              Empowering the industry through connection, creation, and growth.
            </p>
          </div>

          <SpotlightGrid interactive={false} className="w-full max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row gap-6 items-stretch w-full">
              {[
                {
                  title: "For Talent",
                  icon: Users,
                  description: "Build your legacy portfolio manually or import socially. Get verified.",
                  gradient: "hover:bg-tv-green/5",
                  delay: "delay-0"
                },
                {
                  title: "For Production",
                  icon: Clapperboard,
                  description: "Post casting calls, scout verified talent, and manage auditions seamlessly.",
                  gradient: "hover:bg-tv-green/10",
                  delay: "delay-100"
                },
                {
                  title: "For Industry",
                  icon: Building2,
                  description: "A unified directory of verified resources, locations, and professionals.",
                  gradient: "hover:bg-tv-green/5",
                  delay: "delay-200"
                }
              ].map((prop, i) => (
                <div key={i} className={`card-glass card-animate p-8 sm:p-10 text-center group relative overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] ${prop.delay} flex-1 hover:flex-[1.6] min-w-0 flex flex-col items-center justify-center ${prop.gradient}`}>
                  {i === 1 && <BorderBeam size={250} duration={10} colorFrom="#22c55e" colorTo="#ffffff" />}
                  <div className={`w-20 h-20 sm:w-24 sm:h-24 mb-8 rounded-2xl bg-black/40 border border-white/10 flex items-center justify-center shadow-[0_0_20px_rgba(34,197,94,0)] group-hover:shadow-[0_0_30px_rgba(34,197,94,0.2)] group-hover:bg-tv-green group-hover:border-tv-green transition-all duration-700`}>
                    <prop.icon className="w-10 h-10 text-white group-hover:text-black transition-colors" />
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-display font-black text-white mb-4 uppercase tracking-tighter group-hover:text-tv-green transition-colors">{prop.title}</h3>
                  <p className="text-script leading-relaxed text-base sm:text-lg line-clamp-3 group-hover:text-white transition-colors font-medium">
                    {prop.description}
                  </p>
                </div>
              ))}
            </div>
          </SpotlightGrid>
        </div>
      </section>

      {/* Trusted Partners Marquee - Premium Addition */}
      <section className="py-12 bg-black border-y border-white/5 overflow-hidden relative z-20">
        <div className="container mx-auto px-4">
          <h2 className="text-center text-white font-display font-black text-3xl sm:text-5xl lg:text-6xl uppercase tracking-tighter mb-4 sm:mb-6 italic">Trusted by <span className="text-tv-green">Industry Powerhouses</span></h2>
          <div className="w-24 h-1 bg-tv-green mx-auto mb-12 opacity-50" />
          <div className="relative w-full overflow-hidden">
            <div className="flex animate-marquee gap-24 lg:gap-48 items-center min-w-full justify-around py-8">
              <span className="text-white/10 font-display font-black text-2xl sm:text-4xl lg:text-6xl uppercase tracking-tighter hover:text-white transition-all duration-700 cursor-default hover:scale-110">ARY Digital</span>
              <span className="text-white/10 font-display font-black text-2xl sm:text-4xl lg:text-6xl uppercase tracking-tighter hover:text-white transition-all duration-700 cursor-default hover:scale-110">HUM TV</span>
              <span className="text-white/10 font-display font-black text-2xl sm:text-4xl lg:text-6xl uppercase tracking-tighter hover:text-white transition-all duration-700 cursor-default hover:scale-110">Geo Ent</span>
              <span className="text-white/10 font-display font-black text-2xl sm:text-4xl lg:text-6xl uppercase tracking-tighter hover:text-white transition-all duration-700 cursor-default hover:scale-110">See Prime</span>
              <span className="text-white/10 font-display font-black text-2xl sm:text-4xl lg:text-6xl uppercase tracking-tighter hover:text-white transition-all duration-700 cursor-default hover:scale-110">MD Productions</span>
              <span className="text-white/10 font-display font-black text-2xl sm:text-4xl lg:text-6xl uppercase tracking-tighter hover:text-white transition-all duration-700 cursor-default hover:scale-110">7th Sky</span>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section - Legacy Showcase */}
      <section ref={portalRef} className="py-24 sm:py-32 bg-void relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16 sm:mb-24">
            <h2 className="text-4xl sm:text-6xl font-display font-black text-white mb-6 uppercase tracking-tighter">
              The <span className="text-tv-green">Archive</span>
            </h2>
            <p className="text-script text-lg sm:text-xl max-w-2xl mx-auto font-medium">
              Four specialized gateways to synchronize your creative ambition with Pakistan's media heritage.
            </p>
          </div>

          <SpotlightGrid interactive={false} className="w-full">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="group relative h-[400px] sm:h-[450px] rounded-2xl overflow-hidden cursor-pointer transition-all duration-500 hover:-translate-y-2 card-animate"
                  onClick={feature.action}
                >
                  {/* Background Image */}
                  <div className="absolute inset-0">
                    <img
                      src={feature.image}
                      alt={feature.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-void via-void/60 to-transparent opacity-90 group-hover:opacity-95 transition-opacity duration-300"></div>
                  </div>

                  {/* Glass Border Effect */}
                  <div className="absolute inset-0 rounded-2xl border border-white/10 group-hover:border-white/40 transition-colors duration-500"></div>
                  <div className="absolute inset-0 bg-gradient-to-tr from-electric-blue/5 to-talent-purple/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                  <BorderBeam className="opacity-0 group-hover:opacity-100 transition-opacity duration-500" size={150} duration={8} />

                  {/* Content */}
                  <div className="absolute inset-0 p-8 flex flex-col justify-end">
                    {/* Icon */}
                    <div className="mb-6 transform group-hover:scale-110 transition-transform duration-700">
                      <div className="w-16 h-16 rounded-2xl bg-black/80 backdrop-blur-xl border border-white/10 flex items-center justify-center shadow-[0_0_20px_rgba(34,197,94,0.3)] group-hover:bg-tv-green transition-colors duration-500">
                        <feature.icon className="w-8 h-8 text-white group-hover:text-black transition-colors" />
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="text-3xl font-display font-black text-white mb-3 uppercase tracking-tight group-hover:text-tv-green transition-colors duration-300">
                      {feature.title}
                    </h3>

                    {/* Description */}
                    <p className="text-script text-sm font-medium mb-4 leading-relaxed opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 delay-75">
                      {feature.description}
                    </p>

                    {/* Stats & Arrow */}
                    <div className="flex items-center justify-between border-t border-white/5 pt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                      <span className="text-tv-green font-black text-xs uppercase tracking-widest">{feature.stats}</span>
                      <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center transform hover:bg-white hover:text-black transition-all duration-300">
                        <ArrowRight className="w-5 h-5" />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </SpotlightGrid>
        </div>
      </section>

      {/* Milestone Journey - The Heritage Path */}
      <section className="py-24 sm:py-32 bg-cinema relative overflow-hidden film-grain">
        {/* Film Strip Borders */}
        <div className="absolute top-0 left-0 w-full h-12 sprocket-holes opacity-20" />
        <div className="absolute bottom-0 left-0 w-full h-12 sprocket-holes opacity-20" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16 sm:mb-24">
            <h2 className="text-4xl sm:text-6xl font-display font-black text-white mb-6 uppercase tracking-tighter">
              Our <span className="text-tv-green">Historic Path</span>
            </h2>
            <p className="text-script text-lg sm:text-xl max-w-2xl mx-auto font-medium">
              From the first frame to a national network of media powerhouses.
            </p>
          </div>

          <div className="relative">
            {/* Horizontal Film Strip */}
            <div className="flex flex-col lg:flex-row gap-8 items-stretch">
              {[
                {
                  year: '2023',
                  title: 'The Blueprint',
                  description: 'Sungat was founded with a singular vision: to bridge the gap between street talent and screen legend.',
                  image: 'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?auto=format&fit=crop&q=80&w=1200',
                  tag: 'The Genesis'
                },
                {
                  year: '2024',
                  title: 'Network Alliance',
                  description: 'Forged historic partnerships with HUM, ARY, and GEO, integrating directly with Pakistan\'s broadcast giants.',
                  image: 'https://images.unsplash.com/photo-1542204165-65bf26472b9b?auto=format&fit=crop&q=80&w=1200',
                  tag: 'The Network'
                },
                {
                  year: '2025',
                  title: 'The Digital Screen',
                  description: 'Launched our professional matching engine, verifying over 500 graduates and 100+ prestigious sites.',
                  image: 'https://images.unsplash.com/photo-1585674736671-b27b92723924?auto=format&fit=crop&q=80&w=1200',
                  tag: 'Current Era'
                }
              ].map((milestone, idx) => (
                <div key={idx} className="flex-1 group relative">
                  {/* Frame Container */}
                  <div className="relative h-[500px] rounded-sm overflow-hidden border-[12px] border-black shadow-2xl transition-all duration-700 group-hover:scale-[1.02] group-hover:border-white/5">
                    {/* Background Image (Desaturated by default) */}
                    <div className="absolute inset-0">
                      <img
                        src={milestone.image}
                        alt={milestone.title}
                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 ease-in-out scale-110 group-hover:scale-100"
                      />
                      <div className="absolute inset-0 bg-black/60 group-hover:bg-black/20 transition-all duration-700" />
                    </div>

                    {/* Sprocket Holes on Card */}
                    <div className="absolute left-2 top-0 bottom-0 w-2 flex flex-col justify-around py-4 opacity-40">
                      {[...Array(8)].map((_, i) => (idx % 2 === 0 ? <div key={i} className="w-1.5 h-3 bg-white/20 rounded-sm" /> : null))}
                    </div>
                    <div className="absolute right-2 top-0 bottom-0 w-2 flex flex-col justify-around py-4 opacity-40">
                      {[...Array(8)].map((_, i) => (idx % 2 === 0 ? <div key={i} className="w-1.5 h-3 bg-white/20 rounded-sm" /> : null))}
                    </div>

                    {/* Content Overlay */}
                    <div className="absolute inset-0 p-8 flex flex-col justify-between">
                      <div className="flex justify-between items-start">
                        <span className="px-4 py-2 bg-white/10 backdrop-blur-md border border-white/20 text-white font-black text-sm tracking-widest uppercase rounded">
                          0{idx + 1}
                        </span>
                        <span className="text-white/40 font-black text-6xl tracking-tighter group-hover:text-white transition-colors duration-700">
                          {milestone.year}
                        </span>
                      </div>

                      <div className="space-y-4">
                        <p className="text-tv-green font-black uppercase tracking-[0.3em] text-[10px]">{milestone.tag}</p>
                        <h3 className="text-3xl font-display font-black text-white uppercase tracking-tight group-hover:text-tv-green transition-all duration-500">
                          {milestone.title}
                        </h3>
                        <p className="text-script text-sm font-medium leading-relaxed max-w-md group-hover:text-white transition-colors duration-500 line-clamp-3">
                          {milestone.description}
                        </p>

                        <div className="pt-4 flex items-center gap-4 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                          <div className="h-px w-12 bg-tv-green" />
                          <span className="text-[10px] font-black text-white uppercase tracking-widest">Explore Era</span>
                        </div>
                      </div>
                    </div>

                    {/* Developing Blur Effect */}
                    <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none backdrop-blur-[2px] group-hover:backdrop-blur-0" />
                  </div>
                </div>
              ))}
            </div>

            {/* Visual Continuity Line */}
            <div className="hidden lg:block absolute top-1/2 left-0 w-full h-[1px] bg-white/5 -z-10" />
          </div>
        </div>
      </section>


      {/* Testimonials - Editorial Showcase */}
      <section className="py-24 sm:py-32 bg-void relative overflow-hidden">
        {/* Ambient Background Effects */}
        <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-gradient-radial from-talent-purple/10 to-transparent blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-gradient-radial from-electric-blue/10 to-transparent blur-3xl pointer-events-none" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-5" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Section Header */}
          <div className="text-center mb-16 sm:mb-24">
            <h2 className="text-4xl sm:text-6xl font-display font-black text-white mb-6 uppercase tracking-tighter">
              Voices of <span className="text-tv-green">Industry</span>
            </h2>
            <p className="text-script text-lg sm:text-xl max-w-2xl mx-auto font-medium">
              Join the professionals defining Pakistan's next historic chapter.
            </p>
          </div>

          {/* Testimonials Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {[
              {
                name: "Sarah Khan",
                role: "Casting Director",
                company: "Hum Films",
                content: "Sungat isn't just a database; it's a curated ecosystem. The verified talent pool saved us weeks of pre-production time.",
                rating: 5,
                avatar: "SK"
              },
              {
                name: "Ahmed Ali",
                role: "Producer",
                company: "ARY Digital",
                content: "Finally, a platform that understands the professional workflow. Seamless, professional, and absolutely essential for modern production.",
                rating: 5,
                avatar: "AA"
              }
            ].map((testimonial, i) => (
              <div
                key={i}
                className="card-glass p-8 sm:p-10 relative group hover:bg-white/10 transition-all duration-500 hover:-translate-y-1"
              >
                {/* Decorative Quote Mark */}
                <div className="absolute top-6 left-6 text-7xl font-serif text-white/5 leading-none select-none">"</div>

                {/* Star Rating */}
                <div className="flex gap-1 mb-6 relative z-10">
                  {[...Array(testimonial.rating)].map((_, index) => (
                    <Star
                      key={index}
                      className="w-5 h-5 fill-tv-green text-tv-green"
                    />
                  ))}
                </div>

                {/* Testimonial Content */}
                <p className="text-lg sm:text-xl text-white font-medium leading-relaxed mb-8 relative z-10 italic">
                  {testimonial.content}
                </p>

                {/* Author Info */}
                <div className="flex items-center gap-4 relative z-10">
                  {/* Avatar */}
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gradient-to-br from-electric-blue to-talent-purple flex items-center justify-center text-white font-black text-lg border-2 border-white/10 shadow-glow-blue">
                    {testimonial.avatar}
                  </div>

                  {/* Name & Role */}
                  <div className="flex-1">
                    <div className="font-display font-black text-white text-lg sm:text-xl uppercase tracking-tighter">
                      {testimonial.name}
                    </div>
                    <div className="text-tv-green text-sm sm:text-base font-black uppercase tracking-widest">
                      {testimonial.role}
                    </div>
                    <div className="text-script text-xs sm:text-sm font-medium">
                      {testimonial.company}
                    </div>
                  </div>

                  {/* Verified Badge */}
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-8 h-8 rounded-full bg-tv-green/20 border border-tv-green/40 flex items-center justify-center">
                      <CheckCircle2 className="w-5 h-5 text-tv-green" />
                    </div>
                  </div>
                </div>

                {/* Gradient Border Effect */}
                <div className="absolute inset-0 rounded-2xl border border-white/5 group-hover:border-white/10 transition-colors duration-300 pointer-events-none" />
              </div>
            ))}
          </div>

          {/* Call to Action */}
          <div className="text-center mt-16">
            <p className="text-gray-400 text-base sm:text-lg mb-6">
              Join hundreds of satisfied industry professionals
            </p>
            <button className="btn-primary px-8 py-4 text-base sm:text-lg font-bold uppercase tracking-wider">
              Share Your Story
            </button>
          </div>
        </div>
      </section>

      {/* CTA Section - The Final Broadcast */}
      <section className="py-32 bg-cinema relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-void via-transparent to-void z-10 pointer-events-none"></div>
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-20 mix-blend-screen grayscale"
        >
          <source src="https://assets.mixkit.co/videos/preview/mixkit-curvy-lines-of-colors-moving-in-the-darkness-34448-large.mp4" type="video/mp4" />
        </video>

        <div className="relative z-20 max-w-5xl mx-auto px-4 text-center">
          <h2 className="text-5xl sm:text-7xl md:text-8xl font-display font-black mb-8 text-white uppercase tracking-tighter leading-none">
            Ready to <span className="text-tv-green">Broadcast</span> Your Vision?
          </h2>
          <p className="text-xl sm:text-2xl text-script max-w-2xl mx-auto mb-12 font-medium">
            Join the fastest growing community of creative professionals in Pakistan.
          </p>
          <button
            onClick={() => onViewChange('talent')}
            className="bg-tv-green text-black px-12 py-5 rounded-2xl font-black uppercase tracking-widest hover:bg-white hover:scale-105 transition-all duration-500 shadow-glow-white text-lg"
          >
            Get Started Now
          </button>
        </div>
      </section>
    </div>
  );
}
