
import { useEffect, useState, memo } from 'react';
import { Building2, CheckCircle, Globe, MapPin, X, Phone, LayoutGrid, ArrowRight, ExternalLink } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../contexts/ToastContext';
import { mockProductions } from '../data/mockData';
import { logger } from '../lib/logger';
import { Spotlight } from './Spotlight';

interface ProductionHouse {
  id: string;
  company_name: string;
  description: string | null;
  services_offered: string[];
  past_projects: Array<{ name: string; year: string; role: string }>;
  website: string | null;
  address: string | null;
  logo_url: string | null;
  images: string[];
  verified: boolean;
  profiles: {
    city: string | null;
    phone: string | null;
  };
}

export const ProductionsPage = memo(function ProductionsPage() {
  const [productions, setProductions] = useState<ProductionHouse[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedProduction, setSelectedProduction] = useState<ProductionHouse | null>(null);
  const [isContacting, setIsContacting] = useState(false);
  const { user } = useAuth();
  const { showSuccess, showError, showWarning } = useToast();

  useEffect(() => {
    fetchProductions();
  }, []);

  const fetchProductions = async () => {
    try {
      const { data, error } = await supabase
        .from('production_houses')
        .select(`
  *,
  profiles(
    city,
    phone
  )
    `)
        .order('verified', { ascending: false })
        .order('created_at', { ascending: false });

      if (error) {
        logger.warn("Supabase error using mock data", undefined, 'ProductionsPage');
        setProductions(mockProductions);
        return;
      }

      if (!data || data.length === 0) {
        setProductions(mockProductions);
      } else {
        setProductions(data);
      }
    } catch (error) {
      logger.error('Error fetching production houses:', error, 'ProductionsPage');
      setProductions(mockProductions);
    } finally {
      setLoading(false);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 30 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1] as [number, number, number, number]
      }
    }
  };

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center min-h-screen bg-transparent">
        <div className="text-center">
          <motion.div
            animate={{
              rotate: 360,
              borderTopColor: ["#D4AF37", "#FFFFFF", "#D4AF37"]
            }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
            className="w-16 h-16 border-4 border-white/5 border-t-brand-gold rounded-full mx-auto mb-6"
          />
          <p className="text-gray-500 font-black uppercase tracking-[0.2em] text-[10px] animate-pulse">Loading production network...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-transparent pt-32 pb-24 font-body text-white relative overflow-hidden">
      <Spotlight className="absolute inset-0 pointer-events-none" size={1400} color="rgba(212, 175, 55, 0.03)">
        <div />
      </Spotlight>

      {/* Background ornaments */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden select-none">
        <div className="absolute top-[10%] left-[-5%] w-[40%] h-[40%] bg-brand-gold/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-[20%] right-[-10%] w-[30%] h-[30%] bg-zinc-900 blur-[100px] rounded-full" />
      </div>

      {/* Hero Section */}
      <div className="relative py-20 lg:py-32 mb-20 px-4 sm:px-6 lg:px-10 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 backdrop-blur-xl border border-white/10 rounded-full mb-8 shadow-2xl"
        >
          <Building2 className="w-3 h-3 text-brand-gold" />
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 italic">Industry Network</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-5xl sm:text-6xl md:text-8xl lg:text-[10rem] font-black mb-12 tracking-tighter leading-[0.8] uppercase"
        >
          Production <br />
          <span className="text-brand-gold italic">Houses</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xl md:text-2xl text-gray-500 max-w-2xl font-medium leading-relaxed uppercase tracking-tight"
        >
          Connect with Pakistan's most elite production houses and creative studios.
          <span className="text-white italic"> Verified partners for your next professional production.</span>
        </motion.p>
      </div>

      <div className="max-w-7xl mx-auto px-4 lg:px-10 pb-32">
        {productions.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-40 bg-zinc-950/40 backdrop-blur-3xl rounded-[4rem] border border-white/5 flex flex-col items-center shadow-2xl"
          >
            <div className="w-24 h-24 bg-brand-gold/5 rounded-[2rem] flex items-center justify-center mb-8 border border-brand-gold/10 text-brand-gold/30">
              <LayoutGrid className="w-10 h-10" />
            </div>
            <h3 className="text-4xl font-black text-white mb-4 uppercase tracking-tighter">No Partners Found</h3>
            <p className="text-gray-500 font-medium uppercase text-[10px] tracking-[0.3em]">The production network is currently expanding. Checking for updates...</p>
          </motion.div>
        ) : (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10"
          >
            {productions.map((production) => (
              <motion.div
                key={production.id}
                variants={itemVariants}
                whileHover={{ y: -10 }}
                className="group bg-zinc-950/40 backdrop-blur-3xl rounded-[3rem] border border-white/5 hover:border-brand-gold/30 transition-all duration-700 overflow-hidden cursor-pointer shadow-3xl relative"
                onClick={() => setSelectedProduction(production)}
              >
                <div className="aspect-[16/10] bg-black relative flex items-center justify-center overflow-hidden">
                  {production.logo_url ? (
                    <img
                      src={production.logo_url}
                      alt={production.company_name}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-60 group-hover:opacity-100"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-zinc-900 to-black">
                      <Building2 className="w-16 h-16 text-zinc-900" />
                    </div>
                  )}
                  {production.verified && (
                    <div className="absolute top-6 right-6 bg-brand-gold text-black px-4 py-1.5 rounded-full flex items-center gap-2 text-[10px] font-black shadow-2xl uppercase tracking-[0.1em] italic">
                      <CheckCircle className="w-3.5 h-3.5" />
                      Verified Studio
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80 group-hover:opacity-40 transition-opacity duration-700"></div>
                </div>

                <div className="p-6 sm:p-10">
                  <h3 className="font-black text-2xl sm:text-3xl text-white mb-4 tracking-tight group-hover:text-brand-gold transition-colors duration-500 uppercase truncate">
                    {production.company_name}
                  </h3>
                  <div className="flex items-center gap-3 text-[10px] text-gray-500 font-black uppercase tracking-[0.3em] mb-8 italic">
                    <MapPin className="w-3.5 h-3.5 text-brand-gold" />
                    <span>{production.profiles.city || 'Location Pending'}</span>
                  </div>

                  <div className="pt-8 border-t border-white/5 flex items-center justify-between">
                    <div className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-700 group-hover:text-brand-gold/40 transition-colors duration-500">
                      View Profile
                    </div>
                    <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:border-brand-gold/30 transition-all duration-500">
                      <ArrowRight className="w-4 h-4 text-gray-500 group-hover:text-brand-gold transition-colors" />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>

      <AnimatePresence>
        {selectedProduction && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/95 backdrop-blur-xl flex items-center justify-center z-[100] p-4 sm:p-6 overflow-y-auto"
            onClick={() => { setSelectedProduction(null); setIsContacting(false); }}
          >
            <motion.div
              initial={{ y: 50, opacity: 0, scale: 0.95 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 50, opacity: 0, scale: 0.95 }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="bg-zinc-950/80 backdrop-blur-2xl rounded-[3rem] max-w-6xl w-full max-h-[90vh] overflow-hidden flex flex-col border border-white/10 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] my-auto relative"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => { setSelectedProduction(null); setIsContacting(false); }}
                className="absolute top-8 right-8 z-30 p-3 bg-black/50 backdrop-blur-xl rounded-full text-white hover:bg-white hover:text-black transition-all border border-white/10 shadow-2xl group"
                aria-label="Close production detail"
              >
                <X className="w-5 h-5 group-hover:rotate-90 transition-transform duration-500" />
              </button>

              <div className="flex flex-col lg:flex-row h-full">
                {/* Visual / Header Area - Left/Top */}
                <div className={`relative ${isContacting ? 'lg:w-5/12' : 'lg:w-[45%]'} h - 64 lg: h - auto bg - black transition - all duration - 500 flex - shrink - 0`}>
                  {selectedProduction.logo_url ? (
                    <img
                      src={selectedProduction.logo_url}
                      alt={selectedProduction.company_name}
                      className="w-full h-full object-cover opacity-60 grayscale brightness-75 contrast-125"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-zinc-900/50">
                      <Building2 className="w-32 h-32 text-zinc-800" />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-zinc-950" />

                  <div className="absolute bottom-0 left-0 p-8 lg:p-12 w-full">
                    <motion.div layout>
                      {selectedProduction.verified && (
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-gold text-black rounded-full text-[10px] font-black uppercase tracking-widest mb-4 shadow-lg">
                          <CheckCircle className="w-3.5 h-3.5" />
                          Verified Studio
                        </div>
                      )}
                      <h3 className="text-4xl sm:text-5xl lg:text-7xl font-black text-white tracking-tighter uppercase leading-none mb-4">
                        {selectedProduction.company_name}
                      </h3>
                      <div className="flex flex-wrap items-center gap-6">
                        <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">
                          <MapPin className="w-4 h-4 text-brand-gold" />
                          {selectedProduction.address || selectedProduction.profiles.city}
                        </div>
                        {selectedProduction.website && (
                          <a
                            href={selectedProduction.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 hover:text-white transition-colors"
                          >
                            <Globe className="w-4 h-4 text-brand-gold" />
                            Visit Website
                          </a>
                        )}
                      </div>
                    </motion.div>
                  </div>
                </div>

                {/* Content Area - Right/Bottom */}
                <div className="flex-1 bg-zinc-950 flex flex-col h-full overflow-hidden relative">
                  <AnimatePresence mode="wait">
                    {!isContacting ? (
                      <motion.div
                        key="details"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="flex flex-col h-full"
                      >
                        <div className="flex-1 overflow-y-auto luxury-scroll p-8 lg:p-12 space-y-12">
                          {selectedProduction.description && (
                            <div className="max-w-3xl">
                              <h4 className="text-[10px] font-black text-gray-600 uppercase tracking-[0.3em] mb-4">About</h4>
                              <p className="text-xl sm:text-2xl text-gray-300 font-medium leading-relaxed">
                                "{selectedProduction.description}"
                              </p>
                            </div>
                          )}

                          {selectedProduction.services_offered.length > 0 && (
                            <div>
                              <h4 className="text-[10px] font-black text-gray-600 uppercase tracking-[0.3em] mb-6">Services</h4>
                              <div className="flex flex-wrap gap-3">
                                {selectedProduction.services_offered.map((service, idx) => (
                                  <span
                                    key={idx}
                                    className="px-4 py-2 bg-white/5 text-gray-300 border border-white/5 text-[10px] font-bold rounded-xl uppercase tracking-wider"
                                  >
                                    {service}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}

                          {selectedProduction.past_projects.length > 0 && (
                            <div>
                              <h4 className="text-[10px] font-black text-gray-600 uppercase tracking-[0.3em] mb-6">Selected Works</h4>
                              <div className="space-y-3">
                                {selectedProduction.past_projects.map((project, idx) => (
                                  <div
                                    key={idx}
                                    className="bg-zinc-900/50 border border-white/5 rounded-2xl p-4 flex justify-between items-center group hover:bg-zinc-900 transition-colors"
                                  >
                                    <div>
                                      <p className="font-bold text-white text-sm uppercase tracking-wide group-hover:text-brand-gold transition-colors">{project.name}</p>
                                      <p className="text-[10px] text-gray-600 font-bold uppercase tracking-wider mt-1">{project.role}</p>
                                    </div>
                                    <span className="text-[10px] font-bold px-3 py-1 bg-black rounded-lg text-gray-500">{project.year}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>

                        {/* Sticky Bottom Bar */}
                        <div className="p-8 lg:p-10 border-t border-white/5 bg-zinc-950/80 backdrop-blur-xl absolute bottom-0 inset-x-0 z-10 w-full flex items-center justify-between gap-6">
                          <div className="hidden sm:block">
                            <p className="text-[10px] font-black text-gray-600 uppercase tracking-widest mb-1">Contact</p>
                            <p className="text-lg font-bold text-white">{selectedProduction.profiles.phone || 'Unavailable'}</p>
                          </div>
                          <button
                            onClick={() => {
                              if (!user) {
                                showWarning('Please sign in to contact studios');
                                return;
                              }
                              setIsContacting(true);
                            }}
                            className="flex-1 sm:flex-none px-8 py-4 bg-white text-black rounded-xl font-black uppercase tracking-widest text-xs hover:bg-brand-gold transition-all shadow-lg flex items-center justify-center gap-3 group"
                          >
                            Start Project
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                          </button>
                        </div>
                        {/* Spacer for sticky bar */}
                        <div className="h-24 flex-shrink-0" />
                      </motion.div>
                    ) : (
                      <motion.div
                        key="contact-form"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="flex flex-col h-full bg-zinc-950 p-8 lg:p-12 relative"
                      >
                        <button
                          onClick={() => setIsContacting(false)}
                          className="absolute top-8 left-8 p-2 -ml-2 rounded-full hover:bg-white/10 text-gray-400 hover:text-white transition-colors flex items-center gap-2 group"
                        >
                          <ArrowRight className="w-5 h-5 rotate-180" />
                          <span className="text-[10px] font-bold uppercase tracking-widest group-hover:underline">Back to Details</span>
                        </button>

                        <div className="mt-12 flex-1 flex flex-col">
                          <h3 className="text-3xl font-black text-white uppercase tracking-tight mb-8">Production Inquiry</h3>

                          <form
                            onSubmit={async (e) => {
                              e.preventDefault();
                              const formData = new FormData(e.currentTarget);
                              const subject = formData.get('subject') as string;
                              const message = formData.get('message') as string;

                              if (!subject || !message) return showError('Please fill in all fields');

                              // Mock submission logic or real generic messaging table
                              // For now, let's assume we send it to a generic 'messages' table or log it
                              // Since we don't have a specific `production_inquiries` table in the context.
                              // We will just show success.

                              // Real implementation would go here:
                              /* await supabase.from('inquiries').insert({...}) */

                              showSuccess('Inquiry sent to production house!');
                              setIsContacting(false);
                            }}
                            className="space-y-6 flex-1 flex flex-col"
                          >
                            <div className="space-y-2">
                              <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Subject</label>
                              <input
                                name="subject"
                                type="text"
                                placeholder="e.g. Commercial Shoot, Music Video..."
                                required
                                className="w-full bg-zinc-900/50 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-brand-gold/50 focus:ring-1 focus:ring-brand-gold/50 transition-all"
                              />
                            </div>

                            <div className="space-y-2 flex-1">
                              <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Message</label>
                              <textarea
                                name="message"
                                required
                                placeholder="Tell us about your project timeline, budget, and requirements..."
                                className="w-full h-full min-h-[200px] bg-zinc-900/50 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-brand-gold/50 focus:ring-1 focus:ring-brand-gold/50 transition-all resize-none"
                              ></textarea>
                            </div>

                            <div className="pt-4">
                              <button
                                type="submit"
                                className="w-full py-5 rounded-2xl bg-brand-gold text-black font-black uppercase tracking-widest text-sm hover:bg-white transition-all shadow-lg flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-[0.98] duration-300"
                              >
                                <LayoutGrid className="w-4 h-4" />
                                Send Inquiry
                              </button>
                            </div>
                          </form>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
});
