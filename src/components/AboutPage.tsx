import { Globe, Sparkles, Target, Award, Shield } from 'lucide-react';
import { motion } from 'framer-motion';
import { Spotlight } from './Spotlight';

export function AboutPage() {
    const values = [
        {
            icon: Target,
            title: "Merit First",
            description: "Every profile is meticulously verified. We eliminate the noise so true talent can connect with the right project.",
            tag: "ACCURACY"
        },
        {
            icon: Shield,
            title: "Seamless Workflow",
            description: "Centralizing the production pipeline. From initial casting calls to secure, reliable bookings.",
            tag: "RELIABILITY"
        },
        {
            icon: Globe,
            title: "Global Reach",
            description: "Sungat prepares local creators for the world stage, bridging the gap between Pakistan and global cinema.",
            tag: "VISION"
        }
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 40 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 1,
                ease: [0.16, 1, 0.3, 1] as [number, number, number, number]
            }
        }
    };

    return (
        <div className="min-h-screen bg-transparent pt-32 pb-24 font-body text-white relative overflow-hidden">
            <Spotlight className="absolute inset-0 pointer-events-none" size={1200} color="rgba(212, 175, 55, 0.03)">
                <div />
            </Spotlight>

            {/* Background elements */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden select-none">
                <div className="absolute top-[-10%] right-[-10%] w-[60%] h-[60%] bg-brand-gold/5 blur-[120px] rounded-full animate-pulse" />
                <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-zinc-900 blur-[100px] rounded-full" />
            </div>

            {/* Hero Section */}
            <div className="relative py-20 lg:py-32 mb-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 backdrop-blur-xl border border-white/10 rounded-full mb-8 shadow-2xl"
                    >
                        <Sparkles className="w-3 h-3 text-brand-gold animate-pulse" />
                        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 italic">Our Mission</span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.1 }}
                        className="text-6xl md:text-8xl lg:text-[10rem] font-black mb-12 tracking-tighter leading-[0.8] uppercase"
                    >
                        Building <br />
                        <span className="text-brand-gold italic">Industry Trust</span>
                    </motion.h1>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1, delay: 0.4 }}
                        className="flex flex-col md:flex-row md:items-end gap-10"
                    >
                        <p className="text-xl md:text-2xl text-gray-500 max-w-2xl font-medium leading-relaxed uppercase tracking-tight">
                            Sungat is Pakistan's premier digital hub for media professionals.
                            A platform built on <span className="text-white italic">verification, talent, and professionalism.</span>
                        </p>
                        <div className="hidden lg:block h-px flex-1 bg-gradient-to-r from-brand-gold/20 via-brand-gold/5 to-transparent mb-4" />
                    </motion.div>
                </div>
            </div>

            {/* Values Section */}
            <section className="py-32 relative z-10 transition-all">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                        className="grid md:grid-cols-3 gap-8 lg:gap-12"
                    >
                        {values.map((v, i) => (
                            <motion.div
                                key={i}
                                variants={itemVariants}
                                whileHover={{ y: -10 }}
                                className="group p-12 rounded-[3.5rem] bg-zinc-950/40 backdrop-blur-3xl border border-white/5 hover:border-brand-gold/30 transition-all duration-700 shadow-2xl relative overflow-hidden"
                            >
                                <div className="absolute top-10 right-10 flex flex-col items-end opacity-20 group-hover:opacity-100 transition-opacity duration-700">
                                    <span className="text-[10px] font-black tracking-[0.3em] text-brand-gold mb-1">{v.tag}</span>
                                    <div className="h-px w-8 bg-brand-gold/50" />
                                </div>

                                <div className="w-16 h-16 rounded-2xl bg-brand-gold/10 border border-brand-gold/20 flex items-center justify-center mb-10 group-hover:bg-brand-gold transition-all duration-700">
                                    <v.icon className="w-7 h-7 text-brand-gold group-hover:text-black transition-colors duration-700" />
                                </div>

                                <h3 className="text-3xl font-black mb-6 tracking-tight text-white uppercase">{v.title}</h3>
                                <p className="text-gray-500 font-medium leading-relaxed group-hover:text-gray-300 transition-colors duration-700 uppercase text-xs tracking-wider">
                                    {v.description}
                                </p>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* Stats Section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 mt-20 relative z-10">
                <motion.div
                    initial={{ opacity: 0, scale: 0.98 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1 }}
                    className="p-16 md:p-24 rounded-[4rem] bg-zinc-950/40 backdrop-blur-3xl border border-white/5 relative overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)]"
                >
                    <div className="absolute inset-0 bg-gradient-to-br from-brand-gold/5 via-transparent to-transparent opacity-50" />

                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-20 relative z-10">
                        {[
                            { value: "500+", label: "Verified Professionals" },
                            { value: "50+", label: "Production Houses" },
                            { value: "100+", label: "Studio Locations" },
                            { value: "200+", label: "Success Stories" }
                        ].map((stat, i) => (
                            <div key={i} className="group">
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1 + 0.5, duration: 0.8 }}
                                    className="text-6xl md:text-7xl font-black tracking-tighter text-white group-hover:text-brand-gold transition-colors duration-500 mb-4"
                                >
                                    {stat.value}
                                </motion.div>
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    whileInView={{ opacity: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1 + 0.7, duration: 0.8 }}
                                    className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-500 italic"
                                >
                                    {stat.label}
                                </motion.div>
                            </div>
                        ))}
                    </div>

                    {/* Decorative accent */}
                    <div className="absolute -right-20 -bottom-20 w-80 h-80 rounded-full border border-brand-gold/5 pointer-events-none" />
                </motion.div>
            </div>

            {/* Mission Statement Bottom */}
            <div className="max-w-4xl mx-auto px-4 mt-40 text-center relative z-10">
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="space-y-8"
                >
                    <div className="flex justify-center mb-8">
                        <Award className="w-12 h-12 text-brand-gold/30" />
                    </div>
                    <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter leading-tight italic">
                        "Empowering Pakistan's next generation of
                        <span className="text-brand-gold"> global creators</span>
                        through a professional industry hub."
                    </h2>
                    <div className="w-20 h-px bg-brand-gold mx-auto mt-12" />
                </motion.div>
            </div>
        </div>
    );
}
