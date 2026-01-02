import React, { memo } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, MapPin, Star, ArrowRight } from 'lucide-react';

interface Match {
    id: string;
    title: string;
    subtitle: string;
    location: string;
    score: number;
    image?: string;
    tags: string[];
}

interface ProximityMatchesProps {
    userType: 'talent' | 'producer';
    matches: Match[];
    onAction: (id: string) => void;
}

export const ProximityMatches: React.FC<ProximityMatchesProps> = memo(function ProximityMatches({
    userType,
    matches,
    onAction
}) {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h3 className="text-lg font-bold text-gray-900 tracking-tight">
                        {userType === 'producer' ? 'Trending Talent' : 'Recommended For You'}
                    </h3>
                    <div className="flex items-center gap-2 mt-1">
                        <Sparkles className="w-3 h-3 text-brand-gold" />
                        <p className="text-xs font-medium text-brand-gold">AI Matched Opportunities</p>
                    </div>
                </div>
                <button className="text-xs font-bold text-gray-400 hover:text-gray-900 transition-colors">
                    Refresh
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {matches.map((match, idx) => (
                    <motion.div
                        key={match.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:border-brand-gold/30 transition-all overflow-hidden group cursor-pointer"
                        whileHover={{ y: -5 }}
                        onClick={() => onAction(match.id)}
                    >
                        {match.image && (
                            <div className="h-32 overflow-hidden relative">
                                <img src={match.image} alt={match.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                                <div className="absolute bottom-3 left-4">
                                    <span className="px-2 py-1 bg-brand-gold text-white text-[10px] font-bold rounded-lg shadow-sm">
                                        {match.score}% Match
                                    </span>
                                </div>
                            </div>
                        )}

                        <div className="p-5">
                            {!match.image && (
                                <div className="flex items-center justify-between mb-4">
                                    <span className="px-2 py-1 bg-brand-gold/10 text-brand-gold text-[10px] font-bold rounded-lg border border-brand-gold/20">
                                        {match.score}% Score
                                    </span>
                                    <Star className="w-4 h-4 text-brand-gold fill-current" />
                                </div>
                            )}

                            <h4 className="text-gray-900 font-bold text-base mb-1 truncate group-hover:text-brand-gold transition-colors">
                                {match.title}
                            </h4>
                            <p className="text-xs text-gray-500 font-medium truncate">
                                {match.subtitle}
                            </p>

                            <div className="flex items-center gap-2 mt-4 text-xs font-medium text-gray-500">
                                <MapPin className="w-3 h-3" />
                                {match.location}
                            </div>

                            <div className="flex flex-wrap gap-2 mt-4">
                                {match.tags.slice(0, 2).map(tag => (
                                    <span key={tag} className="px-2 py-1 bg-gray-50 border border-gray-100 rounded-md text-[10px] font-semibold text-gray-600">
                                        {tag}
                                    </span>
                                ))}
                            </div>

                            <div className="mt-5 pt-4 border-t border-gray-50 flex items-center justify-between group/btn">
                                <span className="text-[10px] font-bold text-brand-gold uppercase tracking-wider">View Details</span>
                                <ArrowRight className="w-4 h-4 text-gray-300 group-hover:text-brand-gold group-hover:translate-x-1 transition-all" />
                            </div>
                        </div>
                    </motion.div>
                ))}

                {matches.length === 0 && (
                    <div className="col-span-full py-12 bg-gray-50 border border-dashed border-gray-200 rounded-2xl text-center flex flex-col items-center justify-center">
                        <Sparkles className="w-8 h-8 text-gray-300 mb-2" />
                        <p className="text-xs text-gray-400 font-medium">No matches found at this time.</p>
                    </div>
                )}
            </div>
        </div>
    );
});
