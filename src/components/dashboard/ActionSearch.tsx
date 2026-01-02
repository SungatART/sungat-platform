import React from 'react';
import { Search, Sparkles, TrendingUp, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { analytics } from '../../services/analyticsService';

interface ActionSearchProps {
    userType: 'talent' | 'producer';
    searchQuery: string;
    setSearchQuery: (query: string) => void;
    setActiveTab: (tab: 'overview' | 'calendar' | 'applications' | 'messages' | 'opportunities' | 'roster' | 'community' | 'contracts') => void;
}

export const ActionSearch: React.FC<ActionSearchProps> = React.memo(({
    userType,
    searchQuery,
    setSearchQuery,
    setActiveTab,
}) => {
    const [showSuggestions, setShowSuggestions] = React.useState(false);
    const [recentSearches, setRecentSearches] = React.useState<string[]>([]);

    React.useEffect(() => {
        const saved = localStorage.getItem('sungat_recent_searches');
        if (saved) {
            setRecentSearches(JSON.parse(saved).slice(0, 3));
        }
    }, []);

    const handleSearchSelect = (term: string) => {
        setSearchQuery(term);
        setShowSuggestions(false);
        analytics.trackSearch(term, 0); // Count unknown at this point, but logs the intent
        // Save to recent
        const newRecent = [term, ...recentSearches.filter(s => s !== term)].slice(0, 5);
        setRecentSearches(newRecent);
        localStorage.setItem('sungat_recent_searches', JSON.stringify(newRecent));
    };

    const trendingTerms = userType === 'producer'
        ? ['Lead Actor', 'Voice Artist', 'Model - Karachi', 'Cinematographer']
        : ['TV Commercial', 'Feature Film', 'Islamabad', 'Voice Over'];

    return (
        <div className="card-glass p-1 rounded-2xl border border-white/5 relative overflow-visible z-30">
            <div className="relative flex flex-col md:flex-row gap-2">
                <div className="flex-1 relative group">
                    <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-tv-green transition-colors w-5 h-5 pointer-events-none" />
                    <input
                        type="text"
                        placeholder={userType === 'producer' ? "Search for actors, models, or crew..." : "Search for auditions, roles, or gigs..."}
                        className="w-full bg-white/5 border border-white/10 rounded-xl pl-14 pr-4 py-5 text-white placeholder-gray-600 focus:bg-black focus:border-tv-green transition-all outline-none text-sm font-bold shadow-inner"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        onFocus={() => setShowSuggestions(true)}
                        onBlur={() => setTimeout(() => setShowSuggestions(false), 200)} // Delay to allow click
                    />

                    {/* Smart Suggestions Dropdown */}
                    <AnimatePresence>
                        {showSuggestions && (
                            <motion.div
                                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                className="absolute top-full left-0 right-0 mt-3 bg-void/90 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] p-3 origin-top overflow-hidden z-50 overflow-y-auto max-h-[400px]"
                            >
                                {/* Background Glow */}
                                <div className="absolute -top-24 -right-24 w-48 h-48 bg-tv-green/10 blur-[60px] pointer-events-none" />

                                {recentSearches.length > 0 && (
                                    <div className="mb-4 relative z-10">
                                        <div className="flex items-center gap-2 px-3 py-1 mb-2">
                                            <Clock className="w-3 h-3 text-gray-500" />
                                            <h4 className="text-[9px] uppercase font-black text-gray-500 tracking-[0.2em]">Recent Signal Logs</h4>
                                        </div>
                                        <div className="space-y-1">
                                            {recentSearches.map((term, i) => (
                                                <motion.button
                                                    key={term}
                                                    initial={{ opacity: 0, x: -10 }}
                                                    animate={{ opacity: 1, x: 0 }}
                                                    transition={{ delay: i * 0.05 }}
                                                    onMouseDown={() => handleSearchSelect(term)}
                                                    className="w-full text-left px-4 py-3 text-xs font-bold text-gray-300 hover:bg-white/5 hover:text-white rounded-xl transition-all flex items-center justify-between group/item"
                                                >
                                                    <span className="flex items-center gap-3">
                                                        <div className="w-1.5 h-1.5 rounded-full bg-gray-700 group-hover/item:bg-tv-green group-hover/item:shadow-glow-tv-green transition-all" />
                                                        {term}
                                                    </span>
                                                    <div className="opacity-0 group-hover/item:opacity-100 transition-opacity">
                                                        <Search className="w-3 h-3 text-gray-500" />
                                                    </div>
                                                </motion.button>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                <div className="relative z-10">
                                    <div className="flex items-center gap-2 px-3 py-1 mb-3">
                                        <TrendingUp className="w-3 h-3 text-tv-green" />
                                        <h4 className="text-[9px] uppercase font-black text-tv-green tracking-[0.2em]">Trending Frequencies</h4>
                                    </div>
                                    <div className="flex flex-wrap gap-2 px-2 pb-2">
                                        {trendingTerms.map((term, i) => (
                                            <motion.button
                                                key={term}
                                                initial={{ opacity: 0, scale: 0.8 }}
                                                animate={{ opacity: 1, scale: 1 }}
                                                transition={{ delay: 0.1 + (i * 0.05) }}
                                                whileHover={{ scale: 1.05, borderColor: 'rgba(56, 189, 248, 0.5)' }}
                                                whileTap={{ scale: 0.95 }}
                                                onMouseDown={() => handleSearchSelect(term)}
                                                className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-[10px] font-black uppercase text-gray-400 hover:text-white transition-all flex items-center gap-2 group/tag"
                                            >
                                                <Sparkles className="w-3 h-3 text-gray-500 group-hover/tag:text-tv-green transition-colors" />
                                                {term}
                                            </motion.button>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
                <button
                    onClick={() => setActiveTab('opportunities')}
                    className="md:w-auto w-full bg-white text-black px-8 py-4 rounded-xl font-black uppercase tracking-widest text-[10px] hover:bg-tv-green hover:text-black transition-all shadow-glow-white hover:shadow-glow-tv-green whitespace-nowrap"
                >
                    {userType === 'producer' ? 'Post Casting Call' : 'Browse Opportunities'}
                </button>
            </div>
        </div>
    );
});
