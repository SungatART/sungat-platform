import { Spotlight } from './Spotlight';
import { Scale, Sparkles, CheckCircle } from 'lucide-react';

export function TermsPage() {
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
                            <Scale className="w-4 h-4 text-brand-gold" />
                            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-gold">Legal Framework</span>
                        </div>
                        <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold mb-10 tracking-tight leading-[0.9] animate-fade-in">
                            Terms of <br />
                            <span className="text-brand-gold italic">Service</span>
                        </h1>
                        <p className="text-xl md:text-2xl text-gray-400 font-medium max-w-2xl leading-relaxed">
                            The constitutional guidelines governing our creative marketplace, intellectual rights, and community conduct.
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
                            Version: 1.0.4 • Released Dec 2025
                        </div>

                        <article className="prose prose-invert prose-brand lg:prose-xl max-w-none space-y-20">
                            <section>
                                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-8 flex items-center gap-4">
                                    <span className="text-brand-gold/30 italic">01.</span> Agreement to Terms
                                </h2>
                                <p className="text-gray-400 leading-relaxed font-medium">
                                    These Terms of Service constitute a legally binding agreement between you, whether personally or on behalf of an entity ("you") and SUNGAT ("we," "us," or "our"). By accessing the platform, you acknowledge that you have read, understood, and agreed to be bound by all of these Terms of Service.
                                </p>
                            </section>

                            <section>
                                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-8 flex items-center gap-4">
                                    <span className="text-brand-gold/30 italic">02.</span> Intellectual Property Rights
                                </h2>
                                <p className="text-gray-400 leading-relaxed font-medium">
                                    Unless otherwise indicated, the platform and its entire contents—including logos, source code, data architectures, and creative designs—are our proprietary property. Your uploaded portfolios remain your property, but by using SUNGAT, you grant us a limited license to showcase your work for platform discovery purposes.
                                </p>
                            </section>

                            <section>
                                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-8 flex items-center gap-4">
                                    <span className="text-brand-gold/30 italic">03.</span> User Representations
                                </h2>
                                <p className="text-gray-400 leading-relaxed font-medium mb-10">
                                    By utilizing the marketplace, you warrant and represent the following:
                                </p>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                    {[
                                        "Credential Authenticity",
                                        "Compliance with Local Laws",
                                        "Professional Integrity",
                                        "Ownership of Portfolios"
                                    ].map((text, i) => (
                                        <div key={i} className="flex items-center gap-4 p-6 bg-zinc-950/50 rounded-2xl border border-white/5 group hover:border-brand-gold/30 transition-all">
                                            <CheckCircle className="w-5 h-5 text-brand-gold/40 group-hover:text-brand-gold" />
                                            <span className="text-sm font-bold text-gray-400 group-hover:text-white transition-colors">{text}</span>
                                        </div>
                                    ))}
                                </div>
                            </section>

                            <section>
                                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-8 flex items-center gap-4">
                                    <span className="text-brand-gold/30 italic">04.</span> Prohibited Activities
                                </h2>
                                <p className="text-gray-400 leading-relaxed font-medium">
                                    You may not use the platform for any mission other than those endorsed by SUNGAT. This includes but is not limited to: automated data scraping, identity falsification, bypass of security protocols, or interference with the platform's digital integrity.
                                </p>
                            </section>

                            <section>
                                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-8 flex items-center gap-4">
                                    <span className="text-brand-gold/30 italic">05.</span> System Oversight
                                </h2>
                                <p className="text-gray-400 leading-relaxed font-medium">
                                    We reserve the right to modify, pause, or terminate access for any user who violates these protocols. Our goal is to maintain a high-trust environment for the Pakistani creative industry.
                                </p>
                            </section>

                            <section>
                                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-8 flex items-center gap-4">
                                    <span className="text-brand-gold/30 italic">06.</span> Legal Contact
                                </h2>
                                <p className="text-gray-400 leading-relaxed font-medium mb-12">
                                    For any formal inquiries regarding these service terms, contact our legal unit:
                                </p>
                                <div className="inline-block p-1 bg-gradient-to-r from-brand-gold/20 via-brand-gold/50 to-brand-gold/20 rounded-[2rem] shadow-2xl">
                                    <div className="bg-zinc-950 px-16 py-10 rounded-[1.9rem] flex items-center gap-6 group hover:bg-zinc-900 transition-colors">
                                        <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center border border-white/5">
                                            <Scale className="w-6 h-6 text-brand-gold" />
                                        </div>
                                        <span className="text-2xl font-bold text-white tracking-tight group-hover:text-brand-gold transition-colors">legal@sungat.art</span>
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
