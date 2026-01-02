import { Spotlight } from './Spotlight';
import { Shield, Sparkles } from 'lucide-react';

export function PrivacyPage() {
    return (
        <div className="flex-1 bg-zinc-950 font-body text-white min-h-screen relative overflow-hidden">
            <Spotlight className="absolute inset-0 pointer-events-none" size={1200} color="rgba(212, 175, 55, 0.05)">
                <div />
            </Spotlight>

            {/* Hero Section */}
            <div className="relative pt-40 pb-24 overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="max-w-4xl">
                        <div className="inline-flex items-center gap-3 px-5 py-2.5 bg-brand-gold/10 backdrop-blur-xl border border-brand-gold/20 rounded-full mb-8 animate-fade-in shadow-lg">
                            <Shield className="w-4 h-4 text-brand-gold" />
                            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-gold">Trust & Compliance</span>
                        </div>
                        <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold mb-10 tracking-tight leading-[0.9] animate-fade-in">
                            Privacy <br />
                            <span className="text-brand-gold italic">Policy</span>
                        </h1>
                        <p className="text-xl md:text-2xl text-gray-400 font-medium max-w-2xl leading-relaxed">
                            How we handle your data, protect your identity, and ensure a secure environment for creative collaboration.
                        </p>
                    </div>
                </div>
            </div>

            <div className="max-w-5xl mx-auto px-4 pb-32 relative z-10">
                <div className="bg-zinc-900/40 backdrop-blur-2xl p-12 sm:p-24 rounded-[4rem] border border-white/5 shadow-2xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-12 hidden sm:block opacity-10">
                        <Sparkles className="w-24 h-24 text-brand-gold" />
                    </div>

                    <div className="relative z-10">
                        <div className="inline-flex items-center gap-2 text-brand-gold bg-brand-gold/10 border border-brand-gold/20 px-6 py-2.5 rounded-full text-[10px] font-bold uppercase tracking-widest mb-16 shadow-lg">
                            Last Modified: December 13, 2025
                        </div>

                        <article className="prose prose-invert prose-brand lg:prose-xl max-w-none space-y-20">
                            <section>
                                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-8 flex items-center gap-4">
                                    <span className="text-brand-gold/30 italic">01.</span> Introduction
                                </h2>
                                <p className="text-gray-400 leading-relaxed font-medium">
                                    Welcome to SUNGAT ("we," "our," or "us"). We are deeply committed to protecting your personal information and your right to privacy. This policy outlines how we collect, utilize, and safeguard your data within our ecosystem. If you have any questions regarding our practices, please reach out to <span className="text-brand-gold font-bold">privacy@sungat.art</span>.
                                </p>
                            </section>

                            <section>
                                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-8 flex items-center gap-4">
                                    <span className="text-brand-gold/30 italic">02.</span> Data Acquisition
                                </h2>
                                <p className="text-gray-400 leading-relaxed font-medium mb-10">
                                    We collect information that you voluntarily provide to us when you register on the platform, express interest in our services, or participate in creative campaigns.
                                </p>
                                <ul className="space-y-6 list-none p-0">
                                    {[
                                        { label: "Personal Data", text: "Name, email identity, contact sequences, and authentication tokens." },
                                        { label: "Professional Data", text: "Career history, portfolio media, skills certificates, and industry credits." },
                                        { label: "Usage Data", text: "Interaction logs, preference matrices, and platform navigation patterns." }
                                    ].map((item, i) => (
                                        <li key={i} className="flex gap-6 p-8 bg-zinc-950/50 rounded-3xl border border-white/5 group hover:border-brand-gold/20 transition-all">
                                            <div className="w-1.5 h-1.5 bg-brand-gold rounded-full mt-2.5 shadow-[0_0_10px_rgba(212,175,55,0.8)]" />
                                            <div>
                                                <span className="block font-bold text-white text-sm uppercase tracking-widest mb-1">{item.label}</span>
                                                <span className="text-gray-500 text-sm font-medium">{item.text}</span>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            </section>

                            <section>
                                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-8 flex items-center gap-4">
                                    <span className="text-brand-gold/30 italic">03.</span> Utilization Strategies
                                </h2>
                                <p className="text-gray-400 leading-relaxed font-medium mb-10">
                                    The information we acquire is used to optimize your experience and facilitate professional connections:
                                </p>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {[
                                        "Account & Identity Management",
                                        "Professional Credibility Verification",
                                        "Direct Peer-to-Peer Communication",
                                        "Strategic Analytics & Improvement",
                                        "Customized Opportunity Routing",
                                        "Compliance & Quality Assurance"
                                    ].map((text, i) => (
                                        <div key={i} className="flex items-center gap-4 p-5 bg-white/5 rounded-2xl border border-white/5">
                                            <CheckCircle className="w-5 h-5 text-brand-gold/40" />
                                            <span className="text-sm font-semibold text-gray-300">{text}</span>
                                        </div>
                                    ))}
                                </div>
                            </section>

                            <section>
                                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-8 flex items-center gap-4">
                                    <span className="text-brand-gold/30 italic">04.</span> Distribution
                                </h2>
                                <p className="text-gray-400 leading-relaxed font-medium">
                                    Your data is never sold to third parties. We only share information with your explicit consent, to comply with legal mandates, or to essential partners required to fulfill our service core (such as secure hosting or identity verification layers).
                                </p>
                            </section>

                            <section>
                                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-8 flex items-center gap-4">
                                    <span className="text-brand-gold/30 italic">05.</span> Contact Gateway
                                </h2>
                                <p className="text-gray-400 leading-relaxed font-medium mb-12">
                                    For any inquiries regarding this policy or to request data modification, utilize the gateway below:
                                </p>
                                <div className="bg-zinc-950 p-12 rounded-[2.5rem] border border-brand-gold/20 shadow-2xl relative group">
                                    <div className="absolute top-0 right-0 p-8">
                                        <Shield className="w-12 h-12 text-brand-gold/10 group-hover:text-brand-gold/20 transition-all pointer-events-none" />
                                    </div>
                                    <div className="space-y-2">
                                        <p className="text-2xl font-bold text-white tracking-tight">Sungat HQ</p>
                                        <p className="text-gray-500 font-medium">G8 Ground Floor, Al Mariam Arcade</p>
                                        <p className="text-gray-500 font-medium">Soldier Bazaar, Karachi, Pakistan</p>
                                        <div className="pt-8 flex items-center gap-4">
                                            <a href="mailto:privacy@sungat.art" className="text-brand-gold font-bold hover:underline underline-offset-8">privacy@sungat.art</a>
                                        </div>
                                    </div>
                                </div>
                            </section>
                        </article>
                    </div>
                </div>
            </div>
        </div>
    );
}

const CheckCircle = ({ className }: { className?: string }) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></svg>;
