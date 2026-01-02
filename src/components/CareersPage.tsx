import { Zap, Heart, Shield, Sparkles, ArrowRight, Briefcase } from 'lucide-react';
import { motion } from 'framer-motion';
import { Spotlight } from './Spotlight';

export function CareersPage() {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15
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
                <div className="absolute top-[10%] right-[-5%] w-[50%] h-[50%] bg-brand-gold/5 blur-[120px] rounded-full animate-pulse" />
                <div className="absolute bottom-[20%] left-[-10%] w-[40%] h-[40%] bg-zinc-900 blur-[100px] rounded-full" />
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
                        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 italic">Join the Crew</span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.1 }}
                        className="text-6xl md:text-8xl lg:text-[10rem] font-black mb-12 tracking-tighter leading-[0.8] uppercase"
                    >
                        Build the <br />
                        <span className="text-brand-gold italic">Future</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-xl md:text-2xl text-gray-500 max-w-2xl font-medium leading-relaxed uppercase tracking-tight"
                    >
                        Join a team of visionaries revolutionizing the creative landscape.
                        We are building the <span className="text-white italic">digital spine for professional storytellers.</span>
                    </motion.p>
                </div>
            </div>

            {/* Values Section */}
            <section className="py-32 relative z-10 transition-all">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="flex items-center gap-6 mb-20"
                    >
                        <h2 className="text-sm font-black uppercase tracking-[0.3em] text-white">OUR CORE <span className="text-brand-gold italic">VALUES</span></h2>
                        <div className="h-px flex-1 bg-gradient-to-r from-brand-gold/50 via-brand-gold/10 to-transparent" />
                    </motion.div>

                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="grid md:grid-cols-3 gap-8 lg:gap-12"
                    >
                        {[
                            { icon: Zap, title: 'Rapid Innovation', desc: 'Solve real-world creative bottlenecks with cutting-edge digital solutions.', tag: 'SPEED' },
                            { icon: Heart, title: 'Deep Impact', desc: 'Directly empower thousands of artists and creators across the industry.', tag: 'PURPOSE' },
                            { icon: Shield, title: 'Human First', desc: 'A culture built on open communication, radical transparency, and trust.', tag: 'CULTURE' }
                        ].map((val, i) => (
                            <motion.div
                                key={i}
                                variants={itemVariants}
                                whileHover={{ y: -10 }}
                                className="group p-12 bg-zinc-950/40 backdrop-blur-3xl border border-white/5 rounded-[3.5rem] hover:border-brand-gold/30 transition-all duration-700 shadow-2xl relative overflow-hidden"
                            >
                                <div className="absolute top-10 right-10 flex flex-col items-end opacity-20 group-hover:opacity-100 transition-opacity duration-700">
                                    <span className="text-[10px] font-black tracking-[0.3em] text-brand-gold mb-1">{val.tag}</span>
                                    <div className="h-px w-8 bg-brand-gold/50" />
                                </div>

                                <div className="w-16 h-16 rounded-2xl bg-brand-gold/10 border border-brand-gold/20 flex items-center justify-center mb-10 group-hover:bg-brand-gold transition-all duration-700">
                                    <val.icon className="w-7 h-7 text-brand-gold group-hover:text-black transition-colors duration-700" />
                                </div>

                                <h3 className="text-3xl font-black mb-6 tracking-tight text-white uppercase">{val.title}</h3>
                                <p className="text-gray-500 font-medium leading-relaxed group-hover:text-gray-300 transition-colors duration-700 uppercase text-xs tracking-wider">
                                    {val.desc}
                                </p>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* Openings Section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 mt-20 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="p-12 md:p-24 bg-zinc-950/40 backdrop-blur-3xl border border-white/5 rounded-[4rem] shadow-2xl relative overflow-hidden"
                >
                    <div className="absolute top-0 right-0 p-12 md:p-24 opacity-5 pointer-events-none">
                        <Briefcase className="w-64 h-64 md:w-96 md:h-96 text-white" />
                    </div>

                    <div className="relative z-10 max-w-4xl">
                        <h2 className="text-4xl md:text-6xl font-black mb-20 tracking-tighter uppercase">Current <span className="text-brand-gold italic">Openings</span></h2>

                        <div className="space-y-6">
                            {[
                                { title: 'Senior Full Stack Engineer', dept: 'Engineering', loc: 'Remote / Karachi', type: 'Full-Time' },
                                { title: 'Lead Product Designer', dept: 'Design', loc: 'Karachi', type: 'Full-Time' },
                                { title: 'Head of Growth', dept: 'Marketing', loc: 'Remote', type: 'Full-Time' }
                            ].map((job, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1 + 0.5 }}
                                    className="group p-8 md:p-12 bg-black/40 backdrop-blur-md rounded-[2.5rem] border border-white/5 hover:border-brand-gold/30 transition-all duration-500 flex flex-col md:flex-row justify-between items-center gap-10 shadow-xl"
                                >
                                    <div className="text-center md:text-left">
                                        <h3 className="text-3xl font-black text-white tracking-tighter uppercase group-hover:text-brand-gold transition-colors duration-500">{job.title}</h3>
                                        <div className="flex flex-wrap justify-center md:justify-start items-center gap-4 mt-4 text-[10px] font-black uppercase tracking-[0.2em] text-gray-600 italic">
                                            <span className="text-brand-gold/60">{job.dept}</span>
                                            <div className="w-1 h-1 bg-zinc-800 rounded-full hidden sm:block" />
                                            <span>{job.loc}</span>
                                            <div className="w-1 h-1 bg-zinc-800 rounded-full hidden sm:block" />
                                            <span>{job.type}</span>
                                        </div>
                                    </div>
                                    <motion.button
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        className="px-10 py-5 bg-white text-black rounded-2xl font-black uppercase tracking-tighter text-xs hover:bg-brand-gold transition-all shadow-2xl flex items-center gap-4 group/btn"
                                    >
                                        Apply Now
                                        <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                                    </motion.button>
                                </motion.div>
                            ))}
                        </div>

                        <div className="mt-24 text-center md:text-left">
                            <p className="text-[10px] text-gray-600 font-black uppercase tracking-[0.3em] italic">
                                No matching role? Contact our scouts
                                <span className="text-brand-gold border-b border-brand-gold/30 ml-2 hover:border-brand-gold transition-colors cursor-pointer">careers@sungat.art</span>
                            </p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
