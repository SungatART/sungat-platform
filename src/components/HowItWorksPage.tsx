import { UserPlus, Search, Calendar, CheckCircle, ArrowRight, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { Spotlight } from './Spotlight';

export function HowItWorksPage() {
    const steps = {
        talent: [
            {
                icon: UserPlus,
                title: 'Initialize Profile',
                description: 'Build your professional portfolio and get verified by the Sungat network elite.'
            },
            {
                icon: Search,
                title: 'Discover Opportunities',
                description: 'Access curated casting calls filtered by premium production requirements.'
            },
            {
                icon: Calendar,
                title: 'Secure Bookings',
                description: 'Finalize auditions and contracts within our secure, high-end digital pipeline.'
            }
        ],
        producers: [
            {
                icon: Search,
                title: 'Scout Talent',
                description: 'Scan our verified talent database using AI-driven precision parameters.'
            },
            {
                icon: Calendar,
                title: 'Manage Projects',
                description: 'Coordinate production timelines and manage your casting directives seamlessly.'
            },
            {
                icon: CheckCircle,
                title: 'Finalize Cast',
                description: 'Secure legal contracts and initiate your production workflow with confidence.'
            }
        ]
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
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.8,
                ease: [0.16, 1, 0.3, 1]
            }
        }
    } as const;

    return (
        <div className="min-h-screen bg-transparent pt-32 pb-24 font-body text-white relative overflow-hidden">
            <Spotlight className="absolute inset-0 pointer-events-none" size={1400} color="rgba(212, 175, 55, 0.03)">
                <div />
            </Spotlight>
            {/* Header Section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 mb-32 text-center relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 backdrop-blur-xl border border-white/10 rounded-full mb-6"
                >
                    <Sparkles className="w-3 h-3 text-brand-gold animate-pulse" />
                    <span className="text-gray-400 font-black uppercase tracking-[0.2em] text-[10px] italic">Methodology</span>
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.1 }}
                    className="text-6xl md:text-8xl lg:text-9xl font-black mb-8 tracking-tighter uppercase leading-[0.85]"
                >
                    The Sungat <br />
                    <span className="text-brand-gold italic">Workflow</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="text-lg md:text-xl text-gray-500 max-w-2xl mx-auto font-medium leading-relaxed"
                >
                    A precision-engineered ecosystem designed for the new era of media production.
                </motion.p>
            </div>

            {/* Talent Section */}
            <section className="mb-40 relative z-10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="flex items-center gap-6 mb-20"
                    >
                        <h2 className="text-sm font-black uppercase tracking-[0.3em] text-white">FOR <span className="text-brand-gold italic">TALENT</span></h2>
                        <div className="h-px flex-1 bg-gradient-to-r from-brand-gold/50 via-brand-gold/10 to-transparent" />
                    </motion.div>

                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="grid grid-cols-1 md:grid-cols-3 gap-10"
                    >
                        {steps.talent.map((step, index) => (
                            <motion.div
                                key={index}
                                variants={itemVariants}
                                whileHover={{ y: -5 }}
                                className="group relative p-10 bg-zinc-950/40 backdrop-blur-3xl border border-white/5 rounded-[2.5rem] hover:border-brand-gold/30 transition-all duration-500 shadow-2xl"
                            >
                                <div className="absolute top-10 right-10 text-5xl font-black text-white/5 italic">0{index + 1}</div>
                                <div className="w-16 h-16 bg-brand-gold/10 border border-brand-gold/20 rounded-[1.25rem] flex items-center justify-center mb-10 group-hover:bg-brand-gold transition-all duration-500">
                                    <step.icon className="w-8 h-8 text-brand-gold group-hover:text-black transition-colors" />
                                </div>
                                <h3 className="text-3xl font-black mb-4 text-white uppercase tracking-tight">{step.title}</h3>
                                <p className="text-gray-500 leading-relaxed font-medium text-base group-hover:text-gray-400 transition-colors uppercase text-xs tracking-wider">{step.description}</p>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* Producer Section */}
            <section className="mb-40 relative z-10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="flex items-center gap-6 mb-20 flex-row-reverse"
                    >
                        <h2 className="text-sm font-black uppercase tracking-[0.3em] text-white text-right">FOR <span className="text-brand-gold italic">PRODUCTION</span></h2>
                        <div className="h-px flex-1 bg-gradient-to-l from-brand-gold/50 via-brand-gold/10 to-transparent" />
                    </motion.div>

                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="grid grid-cols-1 md:grid-cols-3 gap-10"
                    >
                        {steps.producers.map((step, index) => (
                            <motion.div
                                key={index}
                                variants={itemVariants}
                                whileHover={{ y: -5 }}
                                className="group relative p-10 bg-zinc-950/40 backdrop-blur-3xl border border-white/5 rounded-[2.5rem] hover:border-brand-gold/30 transition-all duration-500 shadow-2xl text-right"
                            >
                                <div className="absolute top-10 left-10 text-5xl font-black text-white/5 italic">0{index + 1}</div>
                                <div className="w-16 h-16 bg-brand-gold/10 border border-brand-gold/20 rounded-[1.25rem] flex items-center justify-center mb-10 ml-auto group-hover:bg-brand-gold transition-all duration-500">
                                    <step.icon className="w-8 h-8 text-brand-gold group-hover:text-black transition-colors" />
                                </div>
                                <h3 className="text-3xl font-black mb-4 text-white uppercase tracking-tight">{step.title}</h3>
                                <p className="text-gray-500 leading-relaxed font-medium text-base group-hover:text-gray-400 transition-colors uppercase text-xs tracking-wider">{step.description}</p>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* Final Call to Action Ornaments */}
            <div className="max-w-7xl mx-auto px-4 mt-20 relative z-10">
                <motion.button
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    className="w-full p-16 bg-zinc-950/40 backdrop-blur-3xl border border-white/5 text-white rounded-[3rem] font-black uppercase text-4xl md:text-6xl tracking-tighter hover:border-brand-gold/50 transition-all shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] flex items-center justify-between group overflow-hidden relative"
                >
                    <div className="absolute inset-0 bg-brand-gold/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                    <span className="relative z-10 group-hover:text-brand-gold transition-colors duration-500">Initialize <span className="italic">Now</span></span>
                    <ArrowRight className="w-16 h-16 relative z-10 group-hover:translate-x-6 transition-all duration-700 text-brand-gold" />

                    {/* Decorative Ring */}
                    <div className="absolute -right-20 -bottom-20 w-80 h-80 rounded-full border border-brand-gold/5 group-hover:border-brand-gold/20 transition-all duration-1000 group-hover:scale-125" />
                </motion.button>
            </div>
        </div>
    );
}
