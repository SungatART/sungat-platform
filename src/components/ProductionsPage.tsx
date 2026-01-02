import { useEffect, useState, memo } from 'react';
import { Building2, CheckCircle, Globe, MapPin, X, Phone, LayoutGrid, ArrowRight, ExternalLink } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { supabase } from '../lib/supabase';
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

  useEffect(() => {
    fetchProductions();
  }, []);

  const fetchProductions = async () => {
    try {
      const { data, error } = await supabase
        .from('production_houses')
        .select(`
          *,
          profiles (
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
          className="text-6xl md:text-8xl lg:text-[10rem] font-black mb-12 tracking-tighter leading-[0.8] uppercase"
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

                <div className="p-10">
                  <h3 className="font-black text-3xl text-white mb-4 tracking-tight group-hover:text-brand-gold transition-colors duration-500 uppercase truncate">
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
            className="fixed inset-0 bg-black/95 backdrop-blur-xl flex items-end sm:items-center justify-center z-[100] p-0 sm:p-6"
            onClick={() => setSelectedProduction(null)}
          >
            <motion.div
              initial={{ y: "100%", opacity: 0, scale: 0.95 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: "100%", opacity: 0, scale: 0.95 }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="bg-zinc-950/80 backdrop-blur-2xl rounded-t-[4rem] sm:rounded-[4rem] max-w-6xl w-full max-h-[95vh] sm:max-h-[90vh] overflow-hidden flex flex-col border border-white/10 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)]"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header Image Area */}
              <div className="relative h-64 sm:h-[450px] bg-black overflow-hidden flex-shrink-0">
                {selectedProduction.logo_url ? (
                  <img
                    src={selectedProduction.logo_url}
                    alt={selectedProduction.company_name}
                    loading="lazy"
                    className="w-full h-full object-cover opacity-50"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-zinc-900/50">
                    <Building2 className="w-32 h-32 text-zinc-900" />
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent"></div>

                <button
                  onClick={() => setSelectedProduction(null)}
                  className="absolute top-8 right-8 p-4 bg-black/50 backdrop-blur-xl rounded-full text-white hover:bg-brand-gold hover:text-black transition-all border border-white/10 shadow-2xl z-20 group"
                  title="Close Detail View"
                  aria-label="Close production detail"
                >
                  <X className="w-6 h-6 group-hover:rotate-90 transition-transform duration-500" />
                </button>

                <div className="absolute bottom-12 left-12 right-12">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="flex flex-col gap-6"
                  >
                    <div className="flex items-center gap-4">
                      <h3 className="text-4xl sm:text-7xl lg:text-8xl font-black text-white tracking-tighter uppercase leading-none">
                        {selectedProduction.company_name}
                      </h3>
                      {selectedProduction.verified && (
                        <div className="w-10 h-10 bg-brand-gold text-black rounded-full flex items-center justify-center p-2 shadow-3xl">
                          <CheckCircle className="w-full h-full" />
                        </div>
                      )}
                    </div>
                    <div className="flex flex-wrap items-center gap-8">
                      <div className="flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.3em] text-brand-gold italic">
                        <MapPin className="w-4 h-4" />
                        {selectedProduction.address || selectedProduction.profiles.city}
                      </div>
                      {selectedProduction.website && (
                        <a
                          href={selectedProduction.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group/link flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.3em] text-white/50 hover:text-white transition-colors border-l border-white/10 pl-8"
                        >
                          <Globe className="w-4 h-4 text-brand-gold" />
                          Explore Portfolio
                          <ExternalLink className="w-3 h-3 group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform" />
                        </a>
                      )}
                    </div>
                  </motion.div>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto luxury-scroll p-12 sm:p-20 space-y-20">
                {selectedProduction.description && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="max-w-4xl"
                  >
                    <h4 className="text-[10px] font-black text-gray-700 uppercase tracking-[0.4em] mb-8 italic">About Us</h4>
                    <p className="text-2xl md:text-3xl text-gray-400 leading-tight font-black uppercase tracking-tighter italic">
                      "{selectedProduction.description}"
                    </p>
                  </motion.div>
                )}

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
                  {selectedProduction.services_offered.length > 0 && (
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.5 }}
                    >
                      <h4 className="text-[10px] font-black text-gray-700 uppercase tracking-[0.4em] mb-10 italic">Expertise</h4>
                      <div className="flex flex-wrap gap-4">
                        {selectedProduction.services_offered.map((service, idx) => (
                          <span
                            key={idx}
                            className="px-6 py-3 bg-white/5 text-white/70 border border-white/5 text-[10px] font-black rounded-2xl uppercase tracking-[0.2em] hover:bg-brand-gold/10 hover:border-brand-gold/30 hover:text-brand-gold transition-all duration-500"
                          >
                            {service}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {selectedProduction.past_projects.length > 0 && (
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.6 }}
                    >
                      <h4 className="text-[10px] font-black text-gray-700 uppercase tracking-[0.4em] mb-10 italic">Selected Work</h4>
                      <div className="space-y-4">
                        {selectedProduction.past_projects.map((project, idx) => (
                          <div
                            key={idx}
                            className="bg-black/40 backdrop-blur-md border border-white/5 rounded-3xl p-8 hover:border-brand-gold/30 transition-all duration-500 group"
                          >
                            <div className="flex justify-between items-center">
                              <div>
                                <p className="font-black text-xl text-white tracking-tighter uppercase group-hover:text-brand-gold transition-colors duration-500">{project.name}</p>
                                <p className="text-[10px] text-gray-600 font-black uppercase tracking-widest mt-2 italic">{project.role}</p>
                              </div>
                              <div className="h-10 w-px bg-white/5 mx-6" />
                              <span className="text-[10px] font-black px-4 py-2 bg-zinc-950 border border-white/5 rounded-xl text-gray-500 group-hover:text-white transition-colors">{project.year}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </div>
              </div>

              {/* Sticky Bottom Actions */}
              <div className="p-10 sm:p-14 bg-black/60 backdrop-blur-3xl border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-10">
                <div className="flex items-center gap-8">
                  <div className="w-16 h-16 rounded-[2rem] bg-brand-gold flex items-center justify-center text-black shadow-3xl shadow-brand-gold/20 flex-shrink-0">
                    <Phone className="w-7 h-7" />
                  </div>
                  <div className="flex flex-col">
                    <p className="text-[10px] font-black text-gray-700 uppercase tracking-[0.3em] mb-1 italic">Contact Number</p>
                    <p className="text-3xl font-black tracking-tighter text-white uppercase italic">{selectedProduction.profiles.phone || 'Not Listed'}</p>
                  </div>
                </div>
                <div className="flex gap-4 w-full sm:w-auto">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setSelectedProduction(null)}
                    className="hidden sm:block px-10 py-5 bg-zinc-900 border border-white/10 rounded-2xl text-white/50 font-black uppercase tracking-[0.2em] text-[10px] hover:text-white transition-all"
                  >
                    Close
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex-1 sm:flex-none px-12 py-5 bg-white text-black rounded-3xl font-black uppercase tracking-tighter text-sm hover:bg-brand-gold transition-all shadow-3xl flex items-center justify-center gap-6 group/btn"
                    title="Send Inquiry"
                  >
                    Send Inquiry
                    <ArrowRight className="w-6 h-6 group-hover/btn:translate-x-2 transition-transform duration-500" />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
});
