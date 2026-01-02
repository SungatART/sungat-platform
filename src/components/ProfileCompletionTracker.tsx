import { useState, useEffect, useCallback } from 'react';
import { CheckCircle, Circle, AlertCircle, Sparkles, ChevronRight } from 'lucide-react';
import { CategoryType } from '../types/category';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabase';
import { BorderBeam } from './BorderBeam';
import { motion } from 'framer-motion';

interface CompletionItem {
    id: string;
    label: string;
    completed: boolean;
    required: boolean;
    weight: number;
}

interface ProfileCompletionTrackerProps {
    category: CategoryType;
    onEditProfile?: () => void;
    compact?: boolean;
}

export function ProfileCompletionTracker({
    category,
    onEditProfile,
    compact = false
}: ProfileCompletionTrackerProps) {
    const { user } = useAuth();
    const [completionItems, setCompletionItems] = useState<CompletionItem[]>([]);
    const [completionPercentage, setCompletionPercentage] = useState(0);
    const [isLoading, setIsLoading] = useState(true);

    const fetchCompletionStatus = useCallback(async () => {
        if (!user) return;

        setIsLoading(true);
        try {
            const getTalentCompletionItems = async (): Promise<CompletionItem[]> => {
                const { data } = await supabase
                    .from('talent_profiles')
                    .select('*')
                    .eq('user_id', user?.id)
                    .single();

                const profile = data || {};

                return [
                    { id: 'category', label: 'Identity Class', completed: !!profile.category, required: true, weight: 10 },
                    { id: 'bio', label: 'Bio Protocol', completed: !!profile.bio && profile.bio.length > 50, required: true, weight: 15 },
                    { id: 'skills', label: 'Skill Matrix', completed: profile.skills?.length >= 3, required: true, weight: 15 },
                    { id: 'portfolio', label: 'Asset Gallery', completed: profile.portfolio_images?.length >= 3, required: true, weight: 20 },
                    { id: 'experience', label: 'Operational History', completed: profile.experience_years > 0, required: true, weight: 10 },
                    { id: 'languages', label: 'Linguistic Logic', completed: profile.languages?.length > 0, required: false, weight: 10 },
                    { id: 'rate', label: 'Credit Valuation', completed: profile.daily_rate > 0, required: false, weight: 10 },
                    { id: 'social', label: 'Network Links', completed: !!(profile.instagram || profile.facebook || profile.youtube), required: false, weight: 10 }
                ];
            };

            const getLocationCompletionItems = async (): Promise<CompletionItem[]> => {
                const { data } = await supabase
                    .from('locations')
                    .select('*')
                    .eq('user_id', user?.id)
                    .single();

                const profile = data || {};

                return [
                    { id: 'name', label: 'Location Identifier', completed: !!profile.name, required: true, weight: 10 },
                    { id: 'description', label: 'Spatial Specs', completed: !!profile.description && profile.description.length > 50, required: true, weight: 15 },
                    { id: 'type', label: 'Environment Category', completed: !!profile.location_type, required: true, weight: 10 },
                    { id: 'images', label: 'Visual Documentation', completed: profile.images?.length >= 5, required: true, weight: 25 },
                    { id: 'amenities', label: 'Operational Tools', completed: profile.amenities?.length >= 3, required: true, weight: 15 },
                    { id: 'pricing', label: 'Resource Valuation', completed: !!(profile.hourly_rate || profile.daily_rate), required: true, weight: 10 },
                    { id: 'contact', label: 'Direct Frequency', completed: !!(profile.contact_person && profile.contact_phone), required: true, weight: 10 },
                    { id: 'capacity', label: 'Node Capacity', completed: profile.capacity > 0, required: false, weight: 5 }
                ];
            };

            const getProductionCompletionItems = async (): Promise<CompletionItem[]> => {
                const { data } = await supabase
                    .from('production_houses')
                    .select('*')
                    .eq('user_id', user?.id)
                    .single();

                const profile = data || {};

                return [
                    { id: 'company_name', label: 'Network Name', completed: !!profile.company_name, required: true, weight: 10 },
                    { id: 'description', label: 'Operational Mandate', completed: !!profile.description && profile.description.length > 100, required: true, weight: 15 },
                    { id: 'logo', label: 'Visual Identifier', completed: !!profile.logo_url, required: true, weight: 15 },
                    { id: 'services', label: 'Protocol Offerings', completed: profile.services_offered?.length >= 3, required: true, weight: 15 },
                    { id: 'projects', label: 'Execution History', completed: profile.past_projects?.length >= 2, required: true, weight: 20 },
                    { id: 'specializations', label: 'Core Expertise', completed: profile.specializations?.length > 0, required: false, weight: 10 },
                    { id: 'team_info', label: 'Unit Structure', completed: !!(profile.team_size && profile.established_year), required: false, weight: 10 },
                    { id: 'contact', label: 'Transmission Intel', completed: !!(profile.phone && profile.email), required: true, weight: 5 }
                ];
            };

            let items: CompletionItem[] = [];

            switch (category) {
                case 'talent':
                    items = await getTalentCompletionItems();
                    break;
                case 'location':
                    items = await getLocationCompletionItems();
                    break;
                case 'production':
                    items = await getProductionCompletionItems();
                    break;
            }

            setCompletionItems(items);
            calculateCompletion(items);
        } catch (error) {
            console.error('Error fetching completion status:', error);
        } finally {
            setIsLoading(false);
        }
    }, [category, user]);

    useEffect(() => {
        if (user) {
            fetchCompletionStatus();
        }
    }, [user, fetchCompletionStatus]);

    const calculateCompletion = (items: CompletionItem[]) => {
        const totalWeight = items.reduce((sum, item) => sum + item.weight, 0);
        const completedWeight = items
            .filter(item => item.completed)
            .reduce((sum, item) => sum + item.weight, 0);

        const percentage = Math.round((completedWeight / totalWeight) * 100);
        setCompletionPercentage(percentage);
    };

    if (isLoading) {
        return (
            <div className="bg-zinc-900/40 backdrop-blur-xl p-8 rounded-[2.5rem] border border-white/5 animate-pulse">
                <div className="h-6 bg-white/5 rounded-full w-1/3 mb-6" />
                <div className="h-3 bg-white/5 rounded-full w-full mb-8" />
                <div className="space-y-4">
                    {[1, 2, 3].map(i => <div key={i} className="h-10 bg-white/5 rounded-2xl w-full" />)}
                </div>
            </div>
        );
    }

    if (compact) {
        return (
            <div className="bg-zinc-950/50 backdrop-blur-xl p-6 rounded-[2rem] border border-white/10 group">
                <div className="flex items-center justify-between mb-4">
                    <span className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] italic">Bio-Protocol Mask</span>
                    <span className="text-sm font-black text-brand-gold italic">
                        {completionPercentage}%
                    </span>
                </div>
                <div className="relative h-1.5 bg-white/5 rounded-full overflow-hidden border border-white/5">
                    <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${completionPercentage}%` }}
                        transition={{ duration: 1.5, ease: "circOut" }}
                        className="absolute inset-y-0 left-0 bg-brand-gold shadow-[0_0_10px_rgba(212,175,55,0.5)]"
                    />
                </div>
            </div>
        );
    }

    return (
        <div className="bg-zinc-900/40 backdrop-blur-xl p-10 rounded-[3rem] border border-white/5 shadow-2xl relative overflow-hidden group transition-all duration-700 hover:border-brand-gold/20">
            <BorderBeam size={300} duration={12} colorFrom="#D4AF37" colorTo="transparent" />

            {/* Background Texture */}
            <div className="absolute top-0 right-0 p-10 opacity-[0.03] group-hover:opacity-[0.07] transition-opacity">
                <Sparkles className="w-40 h-40 text-brand-gold" />
            </div>

            <div className="relative z-10">
                {/* Header */}
                <div className="flex items-center justify-between mb-10">
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <Sparkles className="w-4 h-4 text-brand-gold animate-pulse" />
                            <span className="text-[10px] font-black text-brand-gold uppercase tracking-[0.4em] italic leading-none">Identity Calibration</span>
                        </div>
                        <h3 className="text-3xl font-black text-white tracking-tighter uppercase italic leading-none">
                            System <span className="text-brand-gold not-italic">Readiness</span>
                        </h3>
                    </div>
                    <div className="text-right">
                        <div className="text-5xl font-black text-white italic tracking-tighter drop-shadow-[0_0_15px_rgba(212,175,55,0.3)]">
                            {completionPercentage}%
                        </div>
                    </div>
                </div>

                {/* Progress Bar */}
                <div className="relative h-2.5 bg-zinc-950 rounded-full overflow-hidden mb-12 border border-white/5 p-0.5">
                    <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${completionPercentage}%` }}
                        transition={{ duration: 2, ease: "circOut" }}
                        className="h-full bg-gradient-to-r from-brand-gold via-yellow-400 to-yellow-600 rounded-full shadow-[0_0_20px_rgba(212,175,55,0.4)]"
                    />
                </div>

                {/* Completion Items */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {completionItems.map((item, idx) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: idx * 0.05 }}
                            className={`flex items-center gap-4 p-4 rounded-2xl border transition-all duration-300 ${item.completed
                                ? 'bg-zinc-950/30 border-white/5'
                                : item.required ? 'bg-record-red/5 border-record-red/20' : 'bg-white/5 border-white/5'}`}
                        >
                            <div className={`w-10 h-10 rounded-xl flex items-center justify-center border transition-all ${item.completed
                                ? 'bg-brand-gold text-black border-brand-gold'
                                : item.required ? 'bg-record-red/20 text-record-red border-record-red/30' : 'bg-white/5 text-gray-700 border-white/10'}`}>
                                {item.completed ? (
                                    <CheckCircle className="w-5 h-5" />
                                ) : (
                                    <Circle className="w-5 h-5" />
                                )}
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className={`text-[10px] font-black uppercase tracking-widest italic ${item.completed ? 'text-gray-400' : 'text-white'}`}>
                                    {item.label}
                                </p>
                            </div>
                            {item.required && !item.completed && (
                                <div className="p-1 px-2 rounded-lg bg-record-red/20 border border-record-red/30">
                                    <AlertCircle className="w-3 h-3 text-record-red" />
                                </div>
                            )}
                        </motion.div>
                    ))}
                </div>

                {/* Action Button */}
                {completionPercentage < 100 && onEditProfile && (
                    <button
                        onClick={onEditProfile}
                        className="w-full mt-10 py-5 bg-white text-black rounded-2xl font-black text-xs uppercase tracking-[0.3em] italic hover:bg-brand-gold hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3 shadow-2xl"
                    >
                        <ChevronRight className="w-4 h-4" />
                        Execute Calibration Sequence
                    </button>
                )}
            </div>
        </div>
    );
}
