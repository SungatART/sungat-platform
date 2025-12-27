import React from 'react';
import { Search } from 'lucide-react';

interface ActionSearchProps {
    userType: 'talent' | 'producer';
    searchQuery: string;
    setSearchQuery: (query: string) => void;
    setActiveTab: (tab: 'overview' | 'calendar' | 'applications' | 'messages' | 'opportunities' | 'roster' | 'community' | 'contracts') => void;
}

export const ActionSearch: React.FC<ActionSearchProps> = ({
    userType,
    searchQuery,
    setSearchQuery,
    setActiveTab,
}) => {
    return (
        <div className="card-glass p-4 rounded-2xl border border-white/5 relative overflow-hidden">
            <div className="relative z-10 flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative group">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-tv-green transition-colors w-5 h-5" />
                    <input
                        type="text"
                        placeholder={userType === 'producer' ? "Search for actors, models, or crew..." : "Search for auditions, roles, or gigs..."}
                        className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-4 text-white placeholder-gray-600 focus:bg-white/10 focus:border-tv-green transition-all outline-none text-sm font-bold"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
                <button
                    onClick={() => setActiveTab('opportunities')}
                    className="bg-tv-green text-black px-10 py-4 rounded-xl font-black uppercase tracking-widest text-[10px] hover:bg-white hover:scale-105 transition-all shadow-glow-white"
                >
                    {userType === 'producer' ? 'Post Casting Call' : 'Browse Opportunities'}
                </button>
            </div>
        </div>
    );
};
