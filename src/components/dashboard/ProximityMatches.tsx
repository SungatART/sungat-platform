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
                    <h3 className="text-xl font-display font-black text-white italic uppercase tracking-tighter">
                        {userType === 'producer' ? 'Trending Talent' : 'Algorithmic Matches'}
                    </h3>
                    <div className="flex items-center gap-2 mt-1">
                        <Sparkles className="w-3 h-3 text-purple-400" />
                        <p className="text-[10px] font-black text-purple-400 uppercase tracking-widest leading-none">AI Proximity Scan Active</p>
                    </div>
                </div>
                <button className="text-[10px] font-black text-gray-500 hover:text-white transition-colors uppercase tracking-widest">
                    Refresh Sync
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {matches.map((match, idx) => (
                    <motion.div
                        key={match.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        whileHover={{ y: -5 }}
                        className="card-glass group overflow-hidden border-white/5 hover:border-purple-500/30 transition-all"
                        onClick={() => onAction(match.id)}
                    >
                        {match.image && (
                            <div className="h-32 overflow-hidden relative">
                                <img src={match.image} alt={match.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                                <div className="absolute bottom-3 left-4 flex items-center gap-1.5">
                                    <div className="px-2 py-0.5 bg-purple-500 text-white text-[8px] font-black rounded uppercase tracking-tighter">
                                        {match.score}% Match
                                    </div>
                                </div>
                            </div>
                        )}

                        <div className="p-5">
                            {!match.image && (
                                <div className="flex items-center justify-between mb-3">
                                    <div className="px-2 py-0.5 bg-purple-500/20 text-purple-400 text-[8px] font-black rounded border border-purple-500/30 uppercase tracking-tighter">
                                        {match.score}% Score
                                    </div>
                                    <div className="flex text-yellow-500">
                                        <Star className="w-3 h-3 fill-current" />
                                    </div>
                                </div>
                            )}

                            <h4 className="text-white font-display font-black uppercase italic tracking-tight group-hover:text-purple-400 transition-colors truncate">
                                {match.title}
                            </h4>
                            <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mt-1 truncate">
                                {match.subtitle}
                            </p>

                            <div className="flex items-center gap-2 mt-4 text-[10px] font-bold text-gray-600 uppercase">
                                <MapPin className="w-3 h-3" />
                                {match.location}
                            </div>

                            <div className="flex flex-wrap gap-1.5 mt-4">
                                {match.tags.slice(0, 2).map(tag => (
                                    <span key={tag} className="px-2 py-0.5 bg-white/5 border border-white/10 rounded text-[8px] font-black text-gray-500 uppercase">
                                        {tag}
                                    </span>
                                ))}
                            </div>

                            <div className="mt-5 pt-4 border-t border-white/5 flex items-center justify-between group/btn">
                                <span className="text-[9px] font-black text-purple-400 uppercase tracking-widest">Synchronize</span>
                                <ArrowRight className="w-4 h-4 text-purple-400 group-hover/btn:translate-x-1 transition-transform" />
                            </div>
                        </div>
                    </motion.div>
                ))}

                {matches.length === 0 && (
                    <div className="col-span-full py-12 bg-white/5 border-2 border-dashed border-white/10 rounded-2xl text-center flex flex-col items-center opacity-50">
                        <Sparkles className="w-8 h-8 text-gray-700 mb-3" />
                        <p className="text-[10px] font-black text-gray-600 uppercase tracking-widest">Adjust frequency to discover matches</p>
                    </div>
                )}
            </div>
        </div>
    );
});
