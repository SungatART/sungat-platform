import { useState, useMemo } from 'react';
import { Search, SlidersHorizontal, X, MapPin, Star, Calendar } from 'lucide-react';

export interface SearchFilters {
    query: string;
    location?: string;
    skills?: string[];
    experience?: string;
    availability?: string;
    rating?: number;
    priceRange?: [number, number];
    sortBy?: 'relevance' | 'rating' | 'recent' | 'price';
}

interface AdvancedSearchProps {
    onSearch: (filters: SearchFilters) => void;
    placeholder?: string;
    showFilters?: boolean;
    availableSkills?: string[];
    availableLocations?: string[];
}

export function AdvancedSearch({
    onSearch,
    placeholder = 'Search for talent, locations, or opportunities...',
    showFilters = true,
    availableSkills = [],
    availableLocations = [],
}: AdvancedSearchProps) {
    const [query, setQuery] = useState('');
    const [showFilterPanel, setShowFilterPanel] = useState(false);
    const [filters, setFilters] = useState<SearchFilters>({
        query: '',
        sortBy: 'relevance',
    });

    const handleSearch = () => {
        onSearch({ ...filters, query });
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    };

    const activeFiltersCount = useMemo(() => {
        let count = 0;
        if (filters.location) count++;
        if (filters.skills && filters.skills.length > 0) count++;
        if (filters.experience) count++;
        if (filters.availability) count++;
        if (filters.rating) count++;
        if (filters.priceRange) count++;
        return count;
    }, [filters]);

    const clearFilters = () => {
        setFilters({ query: '', sortBy: 'relevance' });
        setQuery('');
        onSearch({ query: '', sortBy: 'relevance' });
    };

    return (
        <div className="w-full">
            {/* Search Bar */}
            <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-brand-gold/20 to-brand-gold/20 rounded-2xl blur opacity-25 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
                <div className="relative flex items-center bg-zinc-950/80 backdrop-blur-3xl border border-white/10 rounded-2xl transition-all duration-500 group-hover:border-white/20 focus-within:border-brand-gold/50 focus-within:shadow-[0_0_30px_rgba(57,255,20,0.1)] group-hover:shadow-[0_0_50px_rgba(255,255,255,0.05)]">
                    <Search className="absolute left-6 w-6 h-6 text-gray-500 group-hover:text-brand-gold transition-colors duration-500" />
                    <input
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        onKeyPress={handleKeyPress}
                        placeholder={placeholder}
                        className="w-full pl-16 pr-44 py-5 bg-transparent text-xl font-display font-medium text-white placeholder:text-gray-600 focus:outline-none"
                    />
                    <div className="absolute right-3 flex items-center gap-2">
                        {showFilters && (
                            <button
                                onClick={() => setShowFilterPanel(!showFilterPanel)}
                                className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-black uppercase tracking-widest text-[10px] transition-all duration-500 ${showFilterPanel || activeFiltersCount > 0
                                    ? 'bg-brand-gold text-black shadow-lg shadow-brand-gold/20'
                                    : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
                                    }`}
                            >
                                <SlidersHorizontal className={`w-4 h-4 ${showFilterPanel ? 'rotate-90' : ''} transition-transform duration-500`} />
                                INTEL
                                {activeFiltersCount > 0 && (
                                    <span className="ml-1 px-2 py-0.5 bg-black text-brand-gold text-[10px] rounded-md font-black shadow-sm">
                                        {activeFiltersCount}
                                    </span>
                                )}
                            </button>
                        )}
                        <button
                            onClick={handleSearch}
                            className="px-8 py-2.5 bg-white text-black rounded-xl font-black uppercase tracking-widest text-[10px] hover:scale-[1.05] active:scale-[0.95] transition-all duration-500 shadow-glow-white overflow-hidden relative group/btn"
                        >
                            <span className="relative z-10">Execute</span>
                            <div className="absolute inset-0 bg-brand-gold translate-y-full group-hover/btn:translate-y-0 transition-transform duration-500"></div>
                        </button>
                    </div>
                </div>
            </div>

            {/* Active Filters Pills */}
            {activeFiltersCount > 0 && (
                <div className="flex items-center gap-2 mt-3 flex-wrap">
                    <span className="text-sm text-gray-500">Active filters:</span>
                    {filters.location && (
                        <FilterPill
                            label={`Location: ${filters.location}`}
                            onRemove={() => setFilters({ ...filters, location: undefined })}
                        />
                    )}
                    {filters.skills?.map((skill) => (
                        <FilterPill
                            key={skill}
                            label={skill}
                            onRemove={() =>
                                setFilters({
                                    ...filters,
                                    skills: filters.skills?.filter((s) => s !== skill),
                                })
                            }
                        />
                    ))}
                    {filters.experience && (
                        <FilterPill
                            label={`Experience: ${filters.experience}`}
                            onRemove={() => setFilters({ ...filters, experience: undefined })}
                        />
                    )}
                    {filters.availability && (
                        <FilterPill
                            label={`Available: ${filters.availability}`}
                            onRemove={() => setFilters({ ...filters, availability: undefined })}
                        />
                    )}
                    {filters.rating && (
                        <FilterPill
                            label={`${filters.rating}+ stars`}
                            onRemove={() => setFilters({ ...filters, rating: undefined })}
                        />
                    )}
                    <button
                        onClick={clearFilters}
                        className="text-sm text-gray-500 hover:text-white underline"
                    >
                        Clear all
                    </button>
                </div>
            )}

            {/* Filter Panel */}
            {showFilterPanel && (
                <div className="mt-4 p-8 bg-zinc-950/90 backdrop-blur-xl border border-white/10 rounded-3xl shadow-2xl relative overflow-hidden">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {/* Location Filter */}
                        <div className="space-y-3">
                            <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-gray-500">
                                <MapPin className="w-3 h-3 inline mr-2 text-brand-gold" />
                                Location
                            </label>
                            <select
                                title="Location"
                                value={filters.location || ''}
                                onChange={(e) => setFilters({ ...filters, location: e.target.value || undefined })}
                                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:ring-0 focus:border-brand-gold/50 appearance-none text-sm font-medium transition-colors"
                            >
                                <option value="" className="bg-zinc-900 text-gray-400">All Locations</option>
                                {availableLocations.map((loc) => (
                                    <option key={loc} value={loc} className="bg-zinc-900 text-white">
                                        {loc}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Experience Filter */}
                        <div className="space-y-3">
                            <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-gray-500">
                                <Star className="w-3 h-3 inline mr-2 text-brand-gold" />
                                Experience Level
                            </label>
                            <select
                                title="Experience Level"
                                value={filters.experience || ''}
                                onChange={(e) => setFilters({ ...filters, experience: e.target.value || undefined })}
                                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:ring-0 focus:border-brand-gold/50 appearance-none text-sm font-medium transition-colors"
                            >
                                <option value="" className="bg-zinc-900 text-gray-400">Any Experience</option>
                                <option value="beginner" className="bg-zinc-900 text-white">Beginner (0-2 years)</option>
                                <option value="intermediate" className="bg-zinc-900 text-white">Intermediate (2-5 years)</option>
                                <option value="expert" className="bg-zinc-900 text-white">Expert (5+ years)</option>
                            </select>
                        </div>

                        {/* Availability Filter */}
                        <div className="space-y-3">
                            <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-gray-500">
                                <Calendar className="w-3 h-3 inline mr-2 text-brand-gold" />
                                Availability
                            </label>
                            <select
                                title="Availability"
                                value={filters.availability || ''}
                                onChange={(e) => setFilters({ ...filters, availability: e.target.value || undefined })}
                                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:ring-0 focus:border-brand-gold/50 appearance-none text-sm font-medium transition-colors"
                            >
                                <option value="" className="bg-zinc-900 text-gray-400">Any Time</option>
                                <option value="immediate" className="bg-zinc-900 text-white">Immediate</option>
                                <option value="this-week" className="bg-zinc-900 text-white">This Week</option>
                                <option value="this-month" className="bg-zinc-900 text-white">This Month</option>
                                <option value="flexible" className="bg-zinc-900 text-white">Flexible</option>
                            </select>
                        </div>

                        {/* Rating Filter */}
                        <div className="space-y-3">
                            <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-gray-500">
                                Minimum Rating
                            </label>
                            <div className="flex gap-2">
                                {[1, 2, 3, 4, 5].map((rating) => (
                                    <button
                                        key={rating}
                                        onClick={() =>
                                            setFilters({
                                                ...filters,
                                                rating: filters.rating === rating ? undefined : rating,
                                            })
                                        }
                                        className={`flex-1 px-3 py-2.5 rounded-xl border transition-all duration-300 font-bold text-sm ${filters.rating === rating
                                            ? 'bg-brand-gold text-black border-brand-gold shadow-lg shadow-brand-gold/20'
                                            : 'bg-white/5 text-gray-500 border-white/5 hover:border-brand-gold/30 hover:text-white'
                                            }`}
                                    >
                                        {rating}★
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Sort By */}
                        <div className="space-y-3">
                            <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-gray-500">
                                Sort By
                            </label>
                            <select
                                title="Sort By"
                                value={filters.sortBy || 'relevance'}
                                onChange={(e) =>
                                    setFilters({
                                        ...filters,
                                        sortBy: e.target.value as SearchFilters['sortBy'],
                                    })
                                }
                                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:ring-0 focus:border-brand-gold/50 appearance-none text-sm font-medium transition-colors"
                            >
                                <option value="relevance" className="bg-zinc-900 text-white">Most Relevant</option>
                                <option value="rating" className="bg-zinc-900 text-white">Highest Rated</option>
                                <option value="recent" className="bg-zinc-900 text-white">Most Recent</option>
                                <option value="price" className="bg-zinc-900 text-white">Price: Low to High</option>
                            </select>
                        </div>
                    </div>

                    {/* Skills Filter (Multi-select) */}
                    {availableSkills.length > 0 && (
                        <div className="mt-8 pt-8 border-t border-white/5">
                            <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 mb-4">
                                Skills
                            </label>
                            <div className="flex flex-wrap gap-2">
                                {availableSkills.map((skill) => (
                                    <button
                                        key={skill}
                                        onClick={() => {
                                            const currentSkills = filters.skills || [];
                                            const newSkills = currentSkills.includes(skill)
                                                ? currentSkills.filter((s) => s !== skill)
                                                : [...currentSkills, skill];
                                            setFilters({ ...filters, skills: newSkills });
                                        }}
                                        className={`px-4 py-2 rounded-lg text-[11px] font-bold uppercase tracking-wider transition-all duration-300 border ${filters.skills?.includes(skill)
                                            ? 'bg-brand-gold text-black border-brand-gold'
                                            : 'bg-white/5 text-gray-400 border-white/5 hover:border-white/20 hover:text-white'
                                            }`}
                                    >
                                        {skill}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Apply/Clear Buttons */}
                    <div className="mt-8 flex items-center justify-end gap-4">
                        <button
                            onClick={clearFilters}
                            className="px-6 py-3 text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500 hover:text-white transition-colors"
                        >
                            Clear All
                        </button>
                        <button
                            onClick={() => {
                                handleSearch();
                                setShowFilterPanel(false);
                            }}
                            className="px-8 py-3 bg-white text-black rounded-xl font-black uppercase tracking-[0.2em] text-[10px] hover:bg-brand-gold transition-all duration-300 shadow-lg"
                        >
                            Apply Filters
                        </button>
                    </div>
                </div>
            )}
        </div>

    );
}

/**
 * Filter Pill Component
 */
function FilterPill({ label, onRemove }: { label: string; onRemove: () => void }) {
    return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/10 border border-white/5 text-gray-300 text-[11px] font-bold uppercase tracking-wider rounded-lg">
            {label}
            <button
                onClick={onRemove}
                className="hover:bg-white/20 rounded-full p-0.5 transition-colors text-gray-400 hover:text-white"
                aria-label="Remove filter"
            >
                <X className="w-3 h-3" />
            </button>
        </span>
    );
}

/**
 * Search Results Count
 */
export function SearchResultsCount({ count, filters }: { count: number; filters: SearchFilters }) {
    return (
        <div className="flex items-center justify-between py-4">
            <p className="text-gray-600">
                Found <strong className="text-black">{count}</strong> result{count !== 1 ? 's' : ''}
                {filters.query && (
                    <>
                        {' '}
                        for "<strong className="text-black">{filters.query}</strong>"
                    </>
                )}
            </p>
        </div>
    );
}

/**
 * Save Search Feature
 */
export function SavedSearches() {
    const [savedSearches] = useState<Array<{ name: string; filters: SearchFilters }>>([]);

    // const saveSearch = (name: string, filters: SearchFilters) => {
    //     setSavedSearches([...savedSearches, { name, filters }]);
    // };

    return (
        <div className="mt-4">
            {savedSearches.length > 0 && (
                <div>
                    <h4 className="text-sm font-medium text-gray-700 mb-2">Saved Searches</h4>
                    <div className="flex flex-wrap gap-2">
                        {savedSearches.map((search, index) => (
                            <button
                                key={index}
                                className="px-3 py-1.5 bg-blue-50 text-blue-700 text-sm rounded-lg hover:bg-blue-100 transition-colors"
                            >
                                {search.name}
                            </button>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
