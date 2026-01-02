import { Quote, ArrowRight, Star, Sparkles, Target, Shield } from 'lucide-react';
import { motion } from 'framer-motion';
import { memo } from 'react';
import { Spotlight } from './Spotlight';

export const SuccessStoriesPage = memo(function SuccessStoriesPage() {
    const stories = [
        {
            name: "Ali Raza",
            role: "Actor / Model",
            image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=400",
            quote: "Sungat accelerated my career faster than I ever imagined. From local auditions to leading roles in international projects within months.",
            project: "Umeed Web Series",
            year: "2024",
            tag: "ACCELERATION"
        },
        {
            name: "Sarah Khan",
            role: "Cinematographer",
            image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400",
            quote: "The level of professional vetting on Sungat is unmatched. It ensures that every connection I make is with a high-caliber production team.",
            project: "Global Commercial",
            year: "2024",
            tag: "COLLABORATION"
        },
        {
            name: "Nida Yasir",
            role: "Art Director",
            image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400",
            quote: "My entire production workflow has been redefined. Sungat is now the central hub for all my professional creative collaborations.",
            project: "Raat Feature Film",
            year: "2023",
            tag: "EVOLUTION"
        }
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
                delayChildren: 0.3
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
                duration: 1,
                ease: [0.16, 1, 0.3, 1] as [number, number, number, number]
            }
        }
    };

    return (
        <div className="min-h-screen bg-transparent pt-32 pb-24 font-body text-white relative overflow-hidden">
            <Spotlight className="absolute inset-0 pointer-events-none" size={1400} color="rgba(212, 175, 55, 0.03)">
                <div />
            </Spotlight>

            {/* Background Ornaments */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden select-none">
                <div className="absolute top-[10%] left-[-10%] w-[50%] h-[50%] bg-brand-gold/5 blur-[120px] rounded-full" />
                <div className="absolute bottom-[10%] right-[-5%] w-[40%] h-[40%] bg-zinc-900 blur-[100px] rounded-full" />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
                {/* Header Section */}
                <div className="mb-32 text-center md:text-left">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 backdrop-blur-xl border border-white/10 rounded-full mb-8 shadow-2xl"
                    >
                        <Sparkles className="w-3 h-3 text-brand-gold animate-pulse" />
                        <span className="text-gray-400 font-black uppercase tracking-[0.2em] text-[10px] italic">Industry Success</span>
                    </motion.div>

                    <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12">
                        <div className="max-w-4xl">
                            <motion.h1
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8 }}
                                className="text-6xl md:text-8xl lg:text-[10rem] font-black mb-10 tracking-tighter leading-[0.8] uppercase"
                            >
                                Success <br />
                                <span className="text-brand-gold italic">Stories</span>
                            </motion.h1>

                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 0.1 }}
                                className="text-xl md:text-2xl text-gray-500 max-w-2xl font-medium leading-relaxed uppercase tracking-tight"
                            >
                                Celebrating the growth of Pakistani storytellers.
                                <span className="text-white italic"> Empowered by the Sungat professional ecosystem.</span>
                            </motion.p>
                        </div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="hidden lg:flex items-center gap-6 bg-zinc-950/40 backdrop-blur-3xl border border-white/5 p-8 rounded-[3rem] shadow-3xl"
                        >
                            <div className="w-16 h-16 bg-brand-gold rounded-[1.5rem] flex items-center justify-center shadow-2xl shadow-brand-gold/20">
                                <Target className="w-8 h-8 text-black" />
                            </div>
                            <div>
                                <div className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-700 mb-1">MARKET REACH</div>
                                <div className="text-3xl font-black text-white uppercase italic tracking-tighter">Growth Index 1.0</div>
                            </div>
                        </motion.div>
                    </div>
                </div>

                {/* Narrative Grid */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-16"
                >
                    {stories.map((story, index) => (
                        <motion.div
                            key={index}
                            variants={itemVariants}
                            whileHover={{ y: -10 }}
                            className="group bg-zinc-950/40 backdrop-blur-3xl border border-white/5 rounded-[4rem] overflow-hidden transition-all duration-700 hover:border-brand-gold/40 shadow-3xl relative flex flex-col"
                        >
                            {/* Visual Asset Container */}
                            <div className="aspect-[4/5] overflow-hidden relative grayscale group-hover:grayscale-0 transition-all duration-1000">
                                <img
                                    src={story.image}
                                    alt={story.name}
                                    loading="lazy"
                                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-70 group-hover:opacity-100"
                                />
                                <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black via-black/40 to-transparent" />

                                <div className="absolute top-10 left-10 flex gap-1.5 bg-black/40 backdrop-blur-xl p-2.5 rounded-full border border-white/10 shadow-2xl">
                                    {[1, 2, 3, 4, 5].map(s => <Star key={s} className="w-3 h-3 fill-brand-gold text-brand-gold" />)}
                                </div>

                                <div className="absolute top-10 right-10">
                                    <span className="text-[9px] font-black text-white bg-white/10 backdrop-blur-xl border border-white/10 px-4 py-2 rounded-full uppercase tracking-[0.3em] italic">
                                        {story.tag}
                                    </span>
                                </div>

                                <div className="absolute bottom-12 left-12 right-12">
                                    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
                                        <div className="text-5xl font-black leading-[0.9] mb-4 text-white tracking-tighter uppercase italic">{story.name}</div>
                                        <div className="inline-flex items-center gap-3 bg-brand-gold/10 backdrop-blur-xl border border-brand-gold/20 px-4 py-1.5 rounded-full shadow-2xl">
                                            <span className="text-brand-gold text-[10px] font-black tracking-widest uppercase italic">{story.role}</span>
                                        </div>
                                    </motion.div>
                                </div>
                            </div>

                            {/* Content Section */}
                            <div className="p-12 lg:p-14 flex-1 flex flex-col">
                                <div className="mb-12 relative flex-1">
                                    <Quote className="absolute -top-8 -left-8 w-16 h-16 text-brand-gold opacity-5 group-hover:opacity-10 transition-opacity duration-700" />
                                    <p className="text-xl md:text-2xl text-gray-400 font-bold tracking-tight leading-tight relative z-10 italic uppercase">
                                        "{story.quote}"
                                    </p>
                                </div>

                                <div className="flex items-center justify-between border-t border-white/5 pt-12">
                                    <div className="space-y-2">
                                        <div className="text-[10px] text-gray-700 uppercase tracking-[0.4em] font-black italic">Key Project</div>
                                        <div className="font-black text-white tracking-tighter text-lg uppercase group-hover:text-brand-gold transition-colors duration-500">{story.project}</div>
                                    </div>
                                    <div className="flex flex-col items-end shrink-0">
                                        <div className="text-brand-gold text-4xl font-black italic opacity-20 group-hover:opacity-100 transition-all duration-1000 tracking-tighter">'{story.year.slice(-2)}</div>
                                        <div className="text-[8px] text-zinc-800 font-black uppercase tracking-[0.4em] mt-1">Year</div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                {/* CTA Section */}
                <motion.div
                    initial={{ opacity: 0, y: 60 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mt-48 relative overflow-hidden rounded-[5rem] group"
                >
                    <div className="absolute inset-0 bg-zinc-950/60 backdrop-blur-3xl border border-white/10 transition-colors duration-1000 group-hover:border-brand-gold/20 shadow-3xl"></div>

                    {/* Background Ornaments for CTA */}
                    <div className="absolute -left-20 -top-20 w-96 h-96 bg-brand-gold/5 blur-[120px] rounded-full animate-pulse opacity-50" />
                    <div className="absolute -right-20 -bottom-20 w-96 h-96 bg-white/5 blur-[120px] rounded-full" />

                    <div className="relative z-10 p-16 md:p-32 text-center">
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="text-5xl md:text-8xl lg:text-9xl font-black mb-16 tracking-tighter text-white uppercase leading-[0.85]"
                        >
                            Start Your <br />
                            <span className="text-brand-gold italic">Career Journey</span>
                        </motion.h2>

                        <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
                            <motion.button
                                whileHover={{ scale: 1.05, x: 5 }}
                                whileTap={{ scale: 0.95 }}
                                className="w-full sm:w-auto px-16 py-8 bg-brand-gold text-black font-black rounded-3xl shadow-3xl shadow-brand-gold/30 flex items-center justify-center gap-6 uppercase tracking-[0.3em] text-[11px] group transition-all italic"
                            >
                                <Shield className="w-5 h-5" />
                                Join the Network
                                <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-500" />
                            </motion.button>

                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="w-full sm:w-auto px-16 py-8 bg-white/5 border border-white/10 text-white font-black rounded-3xl hover:bg-white/10 transition-all uppercase tracking-[0.3em] text-[11px] italic"
                            >
                                How it Works
                            </motion.button>
                        </div>
                    </div>

                    {/* Technical Aesthetic Tags */}
                    <div className="absolute bottom-12 left-12 hidden lg:flex items-center gap-6 opacity-20">
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-brand-gold animate-ping" />
                            <span className="text-[10px] font-black uppercase tracking-widest text-gray-500">Industry Verified</span>
                        </div>
                        <div className="h-px w-12 bg-white/10" />
                        <span className="text-[10px] font-black uppercase tracking-widest text-gray-500">Powered by Sungat</span>
                    </div>
                </motion.div>
            </div>
        </div>
    );
});

