import { Search, Users, MapPin, Building2, Star, Clapperboard, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Spotlight, SpotlightGrid } from './Spotlight';
import { BorderBeam } from './BorderBeam';
import { useRef } from 'react';
import { useScrollReveal, useStaggerCards, useWordReveal, useMagneticButton } from '../hooks/useGSAP';

interface HomePageProps {
  onViewChange: (view: string) => void;
}

export function HomePage({ onViewChange }: HomePageProps) {
  const heroRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const scoutBtnRef = useRef<HTMLButtonElement>(null);
  const featuresRef = useRef<HTMLDivElement>(null);

  // Initialize animations
  useScrollReveal();
  useStaggerCards(featuresRef);
  useWordReveal(titleRef);
  useWordReveal(taglineRef);
  useMagneticButton(scoutBtnRef);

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


  return (
    <div className="flex-1 overflow-hidden font-montserrat">
      <section ref={heroRef} className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Cinematic Background */}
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

          {/* Cinematic Overlay UI */}
          <div className="absolute top-10 left-10 z-30 hidden lg:block">
            <div className="flex items-center gap-3 text-white/20 font-bold tracking-[0.2em] text-xs uppercase">
              <div className="w-2 h-2 rounded-full bg-record-red animate-pulse" />
              REC: LIVE SCENE 01
            </div>
          </div>
          <div className="absolute bottom-10 right-10 z-30 hidden lg:block">
            <div className="text-white/20 font-bold tracking-[0.2em] text-xs uppercase">
              SNGT_PLTFRM_V2.0.4
            </div>
          </div>
        </div>

        <Spotlight className="relative z-30 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center" size={800} color="rgba(59, 130, 246, 0.2)">
          <div className="space-y-8 max-w-5xl mx-auto">
            <h1 ref={titleRef} className="text-5xl sm:text-6xl md:text-8xl font-black tracking-tighter text-white mb-6 uppercase drop-shadow-2xl">
              Pakistan's Premier <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-electric-blue to-talent-purple">Media Hub</span>
            </h1>

            <div className="space-y-4 mb-8">
              <p ref={taglineRef} className="text-xl sm:text-2xl text-white/90 font-light tracking-wider leading-relaxed italic border-l-2 border-electric-blue pl-6 py-2 max-w-2xl mx-auto text-left lg:text-center lg:border-l-0 lg:pl-0">
                The stories we tell define us. The lessons we learn inspire us. The ideas that we share ignite us.
              </p>
            </div>

            {/* Cinematic Search Bar */}
            <div className="max-w-2xl mx-auto relative group mt-12">
              <div className="absolute -inset-1 bg-gradient-to-r from-electric-blue to-talent-purple rounded-2xl opacity-10 group-hover:opacity-30 blur transition duration-700" />
              <BorderBeam size={200} duration={12} delay={0} />

              <div className="relative flex items-center bg-black/40 backdrop-blur-2xl border border-white/10 rounded-2xl p-2 transition-all duration-500 hover:border-white/30 hover:shadow-2xl">
                <div className="pl-4 flex items-center gap-2">
                  <Search className="w-5 h-5 text-gray-400 group-focus-within:text-electric-blue transition-colors" />
                </div>
                <input
                  type="text"
                  placeholder="Seach talent, roles, production houses..."
                  className="w-full bg-transparent border-none text-white placeholder-gray-500 focus:ring-0 text-lg px-4 py-3"
                />

                <div className="hidden sm:flex items-center gap-2 mr-2 px-2 py-1 bg-white/5 rounded-md border border-white/10">
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">⌘ K</span>
                </div>

                <button
                  ref={scoutBtnRef}
                  className="bg-white text-black px-8 py-3 rounded-xl font-bold hover:bg-gray-200 transition-all duration-300 shadow-[0_0_20px_rgba(255,255,255,0.3)]"
                >
                  Scout
                </button>
              </div>
            </div>

            {/* Trust Badges */}
            <div className="pt-12 flex flex-wrap justify-center gap-8 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
              {['GEO', 'ARY', 'HUM TV', 'Green'].map((network) => (
                <span key={network} className="text-xl font-bold text-white/40 hover:text-white transition-colors cursor-default">{network}</span>
              ))}
            </div>
          </div>
        </Spotlight>
      </section>

      {/* 3 Pillars Section - "Why Sungat?" */}
      <section ref={featuresRef} className="py-24 sm:py-32 bg-cinema relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16 sm:mb-24">
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-black text-white mb-6 uppercase tracking-tight">The <span className="text-transparent bg-clip-text bg-gradient-to-r from-electric-blue to-talent-purple">3 Pillars</span></h2>
            <p className="text-gray-400 text-lg sm:text-xl max-w-2xl mx-auto">
              Empowering the industry through connection, creation, and growth.
            </p>
          </div>

          <SpotlightGrid className="w-full max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row gap-6 items-stretch w-full">
              {[
                {
                  title: "For Talent",
                  icon: Users,
                  description: "Build your legacy portfolio manually or import socially. Get verified.",
                  gradient: "from-blue-500 to-cyan-500",
                  delay: "delay-0"
                },
                {
                  title: "For Production",
                  icon: Clapperboard,
                  description: "Post casting calls, scout verified talent, and manage auditions seamlessly.",
                  gradient: "from-purple-500 to-pink-500",
                  delay: "delay-100"
                },
                {
                  title: "For Industry",
                  icon: Building2,
                  description: "A unified directory of verified resources, locations, and professionals.",
                  gradient: "from-amber-400 to-orange-500",
                  delay: "delay-200"
                }
              ].map((prop, i) => (
                <div key={i} className={`card-glass p-8 sm:p-10 text-center group relative overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] ${prop.delay} flex-1 hover:flex-[1.6] min-w-0 flex flex-col items-center justify-center`}>
                  {i === 1 && <BorderBeam size={250} duration={10} colorFrom="#8b5cf6" colorTo="#3b82f6" />}
                  <div className={`w-20 h-20 sm:w-24 sm:h-24 mb-8 rounded-full bg-gradient-to-br ${prop.gradient} p-[2px] shadow-glow-blue group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}>
                    <div className="w-full h-full rounded-full bg-black/80 flex items-center justify-center backdrop-blur-xl">
                      <prop.icon className="w-10 h-10 text-white" />
                    </div>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4 uppercase tracking-wide whitespace-nowrap group-hover:text-electric-blue transition-colors">{prop.title}</h3>
                  <p className="text-gray-400 leading-relaxed text-base sm:text-lg line-clamp-3 group-hover:text-gray-200 transition-colors">
                    {prop.description}
                  </p>
                </div>
              ))}
            </div>
          </SpotlightGrid>
        </div>
      </section>

      {/* Trusted Partners Marquee - Premium Addition */}
      <section className="py-6 sm:py-8 bg-black border-t border-white/10 overflow-hidden relative z-20">
        <p className="text-center text-gray-500 text-[10px] sm:text-xs font-bold tracking-[0.25em] sm:tracking-[0.3em] uppercase mb-4 sm:mb-6">Trusted by Industry Leaders</p>
        <div className="relative w-full max-w-full overflow-hidden">
          <div className="flex animate-marquee gap-8 sm:gap-12 lg:gap-20 items-center min-w-full px-4">
            {/* Duplicate logos strictly for the marquee effect. Real logos would be images. Using placeholders. */}
            {[...Array(2)].map((_, i) => (
              <div key={i} className="flex gap-8 sm:gap-12 lg:gap-20 items-center flex-shrink-0">
                <span className="text-white/40 font-black text-base sm:text-xl lg:text-2xl uppercase tracking-tighter hover:text-white transition-colors cursor-default">ARY Digital</span>
                <span className="text-white/40 font-black text-base sm:text-xl lg:text-2xl uppercase tracking-tighter hover:text-white transition-colors cursor-default">HUM TV</span>
                <span className="text-white/40 font-black text-base sm:text-xl lg:text-2xl uppercase tracking-tighter hover:text-white transition-colors cursor-default">Geo Entertainment</span>
                <span className="text-white/40 font-black text-base sm:text-xl lg:text-2xl uppercase tracking-tighter hover:text-white transition-colors cursor-default">See Prime</span>
                <span className="text-white/40 font-black text-base sm:text-xl lg:text-2xl uppercase tracking-tighter hover:text-white transition-colors cursor-default">MD Productions</span>
                <span className="text-white/40 font-black text-base sm:text-xl lg:text-2xl uppercase tracking-tighter hover:text-white transition-colors cursor-default">7th Sky</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section - Cinematic Showcase */}
      <section ref={featuresRef} className="py-24 sm:py-32 bg-void relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16 sm:mb-24">
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-black text-white mb-6 uppercase tracking-tight">
              Discover <span className="text-transparent bg-clip-text bg-gradient-to-r from-electric-blue to-talent-purple">Your Path</span>
            </h2>
            <p className="text-gray-400 text-lg sm:text-xl max-w-2xl mx-auto">
              Four powerful portals to transform your creative vision into reality
            </p>
          </div>

          <SpotlightGrid className="w-full">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="group relative h-[400px] sm:h-[450px] rounded-2xl overflow-hidden cursor-pointer transition-all duration-500 hover:-translate-y-2"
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
                  <div className="absolute inset-0 p-6 sm:p-8 flex flex-col justify-end">
                    {/* Icon */}
                    <div className="mb-6 transform group-hover:scale-110 transition-transform duration-500">
                      <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br from-electric-blue/20 to-talent-purple/20 backdrop-blur-xl border border-white/10 flex items-center justify-center shadow-glow-blue">
                        <feature.icon className="w-7 h-7 sm:w-8 sm:h-8 text-white" />
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="text-2xl sm:text-3xl font-black text-white mb-3 uppercase tracking-wide group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-electric-blue group-hover:to-talent-purple transition-all duration-300">
                      {feature.title}
                    </h3>

                    {/* Description */}
                    <p className="text-gray-400 text-sm sm:text-base mb-4 leading-relaxed opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 delay-75">
                      {feature.description}
                    </p>

                    {/* Stats & Arrow */}
                    <div className="flex items-center justify-between border-t border-white/10 pt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                      <span className="text-electric-blue font-bold text-sm uppercase tracking-wider">{feature.stats}</span>
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-electric-blue to-talent-purple flex items-center justify-center transform -rotate-45 group-hover:rotate-0 transition-transform duration-500 shadow-glow-blue">
                        <ArrowRight className="w-5 h-5 text-white" />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </SpotlightGrid>
        </div>
      </section>

      {/* Cinematic Milestones - The Film-Strip Journey */}
      <section className="py-24 sm:py-32 bg-cinema relative overflow-hidden film-grain">
        {/* Film Strip Borders */}
        <div className="absolute top-0 left-0 w-full h-12 sprocket-holes opacity-20" />
        <div className="absolute bottom-0 left-0 w-full h-12 sprocket-holes opacity-20" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16 sm:mb-24">
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-black text-white mb-6 uppercase tracking-tight">
              Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-electric-blue to-talent-purple">Cinematic Journey</span>
            </h2>
            <p className="text-gray-400 text-lg sm:text-xl max-w-2xl mx-auto font-light">
              From a visionary blueprint to Pakistan's biggest creative infrastructure.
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
                  image: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&q=80&w=800',
                  tag: 'The Genesis'
                },
                {
                  year: '2024',
                  title: 'Network Alliance',
                  description: 'Forged historic partnerships with HUM, ARY, and GEO, integrating directly with Pakistan\'s broadcast giants.',
                  image: 'https://images.unsplash.com/photo-1492691523567-61723429a3d2?auto=format&fit=crop&q=80&w=800',
                  tag: 'The Network'
                },
                {
                  year: '2025',
                  title: 'The Digital Screen',
                  description: 'Launched our AI-driven casting engine, verifying over 500 professionals and 100+ cinematic locations.',
                  image: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&q=80&w=800',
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
                        <p className="text-electric-blue font-bold uppercase tracking-[0.3em] text-[10px]">{milestone.tag}</p>
                        <h3 className="text-3xl font-black text-white uppercase tracking-tight group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-white/60 transition-all duration-500">
                          {milestone.title}
                        </h3>
                        <p className="text-gray-400 text-sm leading-relaxed max-w-md group-hover:text-white transition-colors duration-500 line-clamp-3">
                          {milestone.description}
                        </p>

                        <div className="pt-4 flex items-center gap-4 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                          <div className="h-px w-12 bg-white/20" />
                          <span className="text-[10px] font-black text-white uppercase tracking-widest">View Archive</span>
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
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-black text-white mb-6 uppercase tracking-tight">
              Voices of <span className="text-transparent bg-clip-text bg-gradient-to-r from-talent-purple to-electric-blue">Industry</span>
            </h2>
            <p className="text-gray-400 text-lg sm:text-xl max-w-2xl mx-auto">
              Hear from the professionals transforming Pakistan's creative landscape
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
                content: "Finally, a platform that understands the cinematic workflow. Seamless, professional, and absolutely essential for modern production.",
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
                      className="w-5 h-5 fill-electric-blue text-electric-blue"
                    />
                  ))}
                </div>

                {/* Testimonial Content */}
                <p className="text-lg sm:text-xl text-gray-200 font-light leading-relaxed mb-8 relative z-10 italic">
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
                    <div className="font-black text-white text-lg sm:text-xl uppercase tracking-wide">
                      {testimonial.name}
                    </div>
                    <div className="text-electric-blue text-sm sm:text-base font-semibold">
                      {testimonial.role}
                    </div>
                    <div className="text-gray-500 text-xs sm:text-sm font-medium">
                      {testimonial.company}
                    </div>
                  </div>

                  {/* Verified Badge */}
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-8 h-8 rounded-full bg-electric-blue/20 border border-electric-blue/40 flex items-center justify-center">
                      <CheckCircle2 className="w-5 h-5 text-electric-blue" />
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

      {/* CTA Section - Cinematic Finale */}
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
          <h2 className="text-4xl sm:text-6xl md:text-7xl font-black mb-8 text-white uppercase tracking-tighter">
            Ready to <span className="text-transparent bg-clip-text bg-gradient-to-r from-electric-blue to-talent-purple">Broadcast</span> Your Vision?
          </h2>
          <p className="text-xl sm:text-2xl text-gray-400 max-w-2xl mx-auto mb-12 font-light">
            Join the fastest growing community of creative professionals in Pakistan.
          </p>
          <button
            onClick={() => onViewChange('talent')}
            className="btn-primary text-lg px-12 py-5 shadow-glow-blue hover:shadow-glow-purple"
          >
            Get Started Now
          </button>
        </div>
      </section>
    </div>
  );
}
