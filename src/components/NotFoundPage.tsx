import { Home, Search, ArrowLeft, Sparkles } from 'lucide-react';
import { Spotlight } from './Spotlight';

interface NotFoundPageProps {
    onGoHome?: () => void;
    onGoBack?: () => void;
    onSearch?: () => void;
}

export function NotFoundPage({ onGoHome, onGoBack, onSearch }: NotFoundPageProps) {
    const handleGoHome = () => {
        if (onGoHome) {
            onGoHome();
        } else {
            window.location.href = '/';
        }
    };

    const handleGoBack = () => {
        if (onGoBack) {
            onGoBack();
        } else {
            window.history.back();
        }
    };

    return (
        <div className="min-h-screen bg-zinc-950 flex items-center justify-center p-6 font-body relative overflow-hidden">
            <Spotlight className="absolute inset-0 pointer-events-none" size={1200} color="rgba(212, 175, 55, 0.05)">
                <div />
            </Spotlight>

            <div className="max-w-4xl w-full text-center relative z-10">
                {/* Large 404 */}
                <div className="mb-20 relative">
                    <h1 className="text-[180px] sm:text-[300px] font-bold text-white/5 leading-none select-none tracking-tighter italic">
                        404
                    </h1>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <div className="inline-flex items-center gap-3 px-5 py-2.5 bg-brand-gold/10 backdrop-blur-xl border border-brand-gold/20 rounded-full mb-10 animate-fade-in shadow-lg">
                            <Sparkles className="w-4 h-4 text-brand-gold" />
                            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-gold">Signal Disconnected</span>
                        </div>
                        <h2 className="text-4xl sm:text-7xl font-bold text-white mb-6 tracking-tight leading-none italic">
                            Site <span className="text-brand-gold">Not Found</span>
                        </h2>
                        <p className="text-sm text-gray-500 font-medium tracking-wide">
                            The space you are looking for has been moved or retired.
                        </p>
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-24">
                    <button
                        onClick={handleGoHome}
                        className="flex items-center gap-4 px-12 py-5 bg-white text-black rounded-2xl font-bold uppercase tracking-widest text-xs hover:bg-brand-gold hover:text-white transition-all shadow-2xl active:scale-95 min-w-[260px] justify-center"
                    >
                        <Home className="w-4 h-4" />
                        Return to Hub
                    </button>

                    <button
                        onClick={handleGoBack}
                        className="flex items-center gap-4 px-12 py-5 bg-zinc-900/50 backdrop-blur-md text-white rounded-2xl font-bold uppercase tracking-widest text-xs hover:bg-zinc-800 transition-all border border-white/5 shadow-xl active:scale-95 min-w-[260px] justify-center"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Go Back
                    </button>
                </div>

                {/* Search Suggestion */}
                {onSearch && (
                    <div className="bg-white/5 border border-white/10 rounded-[2.5rem] p-12 max-w-lg mx-auto shadow-2xl group hover:border-brand-gold/30 transition-all duration-500">
                        <p className="text-[10px] text-gray-500 font-bold uppercase tracking-[0.2em] italic mb-8">
                            Looking for a specific script?
                        </p>
                        <button
                            onClick={onSearch}
                            className="flex items-center gap-4 px-10 py-4 bg-brand-gold text-white rounded-[1.25rem] font-bold uppercase tracking-widest text-[11px] hover:bg-white hover:text-black transition-all shadow-xl shadow-brand-gold/20 mx-auto"
                        >
                            <Search className="w-4 h-4" />
                            Scan System
                        </button>
                    </div>
                )}

                {/* Helpful Links */}
                <div className="mt-24 pt-16 border-t border-white/5">
                    <p className="text-[10px] text-gray-600 font-bold uppercase tracking-[0.4em] italic mb-10">System Shortcuts:</p>
                    <div className="flex flex-wrap gap-4 justify-center">
                        {[
                            { label: 'HOME', href: '/' },
                            { label: 'TALENT', href: '/talent' },
                            { label: 'PROJECTS', href: '/opportunities' },
                            { label: 'GUIDES', href: '/how-it-works' },
                            { label: 'SUPPORT', href: '/contact' }
                        ].map((link) => (
                            <a
                                key={link.label}
                                href={link.href}
                                className="px-8 py-3 bg-white/5 text-gray-400 border border-white/5 rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-white hover:text-black hover:border-transparent transition-all shadow-lg"
                            >
                                {link.label}
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
