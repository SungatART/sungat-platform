import React, { useState } from 'react';
import { TalentProfileEditor } from './TalentProfileEditor';
import { LocationProfileEditor } from './LocationProfileEditor';
import { ProductionProfileEditor } from './ProductionProfileEditor';
import { User, MapPin, Building2, Sparkles, ArrowRight, Shield } from 'lucide-react';
import { motion } from 'framer-motion';

export type CategoryType = 'talent' | 'location' | 'production';

interface CategoryUXManagerProps {
    currentCategory: string | null;
    onCategorySelect: (category: string) => void;
    // profile prop removed as it was unused and 'any' typed
}

export const CategoryUXManager: React.FC<CategoryUXManagerProps> = ({
    currentCategory,
    onCategorySelect
}) => {
    const [isSelecting, setIsSelecting] = useState(!currentCategory);

    const categories = [
        {
            id: 'talent',
            title: 'Creative Talent',
            description: 'Actors, models, and performers defining the new cinematic era.',
            icon: User,
            color: 'tv-green',
            detail: '5.2K Active Nodes'
        },
        {
            id: 'location',
            title: 'Location Bureau',
            description: 'Heritage sites and architectural marvels across the region.',
            icon: MapPin,
            color: 'electric-blue',
            detail: '1.2K Prime Sites'
        },
        {
            id: 'production',
            title: 'Production Hub',
            description: 'State-of-the-art facilities and equipment logistics grid.',
            icon: Building2,
            color: 'brand-gold',
            detail: '450+ Smart Units'
        }
    ];

    if (isSelecting) {
        return (
            <div className="fixed inset-0 z-[60] flex items-center justify-center p-6 bg-void/90 backdrop-blur-3xl">
                <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-brand-gold/50 to-transparent blur-sm" />

                <div className="max-w-6xl w-full">
                    <div className="text-center mb-16 px-4">
                        <div className="inline-flex items-center gap-3 px-6 py-3 bg-white/5 border border-white/10 rounded-full mb-10">
                            <Sparkles className="w-4 h-4 text-brand-gold animate-pulse" />
                            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 italic">Sector Initialization Protocol</span>
                        </div>
                        <h2 className="text-6xl md:text-8xl font-black text-white tracking-tighter mb-6 uppercase italic">Select Your <span className="text-brand-gold">Domain</span></h2>
                        <p className="text-gray-500 text-lg font-medium max-w-2xl mx-auto">Calibrate your professional identity to access specialized industry protocols.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {categories.map((cat, idx) => (
                            <motion.div
                                key={cat.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                                onClick={() => {
                                    onCategorySelect(cat.id);
                                    setIsSelecting(false);
                                }}
                                className="group relative bg-zinc-900/40 backdrop-blur-xl p-10 rounded-[3rem] border border-white/5 hover:border-brand-gold/30 cursor-pointer transition-all duration-500 overflow-hidden shadow-2xl h-[420px] flex flex-col justify-between"
                            >
                                <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/5 blur-[80px] rounded-full group-hover:bg-brand-gold/10 transition-colors" />

                                <div>
                                    <div className={`w-20 h-20 rounded-[2rem] bg-white/5 border border-white/10 flex items-center justify-center mb-8 group-hover:bg-brand-gold transition-all duration-500`}>
                                        <cat.icon className="w-10 h-10 text-gray-400 group-hover:text-black transition-colors" />
                                    </div>
                                    <div className="text-[10px] font-black text-gray-600 uppercase tracking-widest mb-4 italic group-hover:text-brand-gold/80 transition-colors">
                                        {cat.detail}
                                    </div>
                                    <h3 className="text-3xl font-black text-white mb-4 tracking-tight group-hover:text-brand-gold transition-colors">{cat.title}</h3>
                                    <p className="text-gray-500 font-medium leading-relaxed group-hover:text-gray-400 transition-colors">{cat.description}</p>
                                </div>

                                <div className="flex items-center gap-3 text-brand-gold font-black text-[11px] uppercase tracking-widest opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                                    <span>Establish Identity</span>
                                    <ArrowRight className="w-4 h-4" />
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    <div className="mt-16 text-center">
                        <div className="flex items-center justify-center gap-4 text-[10px] font-black text-gray-700 uppercase tracking-widest">
                            <Shield className="w-3 h-3" />
                            Secure Node Selection Locked
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    // Render editors based on category
    const renderEditor = () => {
        switch (currentCategory) {
            case 'talent':
                return <TalentProfileEditor onClose={() => { }} onSave={() => { }} />;
            case 'location':
                return <LocationProfileEditor onClose={() => { }} onSave={() => { }} />;
            case 'production':
                return <ProductionProfileEditor onClose={() => { }} onSave={() => { }} />;
            default:
                return null;
        }
    };

    return (
        <div className="animate-fade-in py-10">
            <div className="mb-12 flex items-center justify-between">
                <button
                    onClick={() => setIsSelecting(true)}
                    className="text-[10px] font-black text-gray-500 uppercase tracking-widest hover:text-brand-gold transition-colors italic border-b border-white/10 pb-1"
                >
                    Switch Industry Node
                </button>
            </div>
            {renderEditor()}
        </div>
    );
};
