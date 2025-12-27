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
                <div className="absolute -inset-1 bg-gradient-to-r from-tv-green/20 to-blue-500/20 rounded-2xl blur opacity-25 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
                <div className="relative flex items-center bg-void/50 backdrop-blur-3xl border-2 border-white/10 rounded-2xl transition-all duration-500 group-hover:border-white/20 focus-within:border-tv-green/50 focus-within:shadow-[0_0_30px_rgba(34,197,94,0.1)] group-hover:shadow-[0_0_50px_rgba(255,255,255,0.05)]">
                    <Search className="absolute left-6 w-6 h-6 text-gray-500 group-hover:text-tv-green transition-colors duration-500" />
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
                                    ? 'bg-tv-green text-black shadow-glow-tv-green'
                                    : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
                                    }`}
                            >
                                <SlidersHorizontal className={`w-4 h-4 ${showFilterPanel ? 'rotate-90' : ''} transition-transform duration-500`} />
                                INTEL
                                {activeFiltersCount > 0 && (
                                    <span className="ml-1 px-2 py-0.5 bg-black text-tv-green text-[10px] rounded-md font-black shadow-sm">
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
                            <div className="absolute inset-0 bg-tv-green translate-y-full group-hover/btn:translate-y-0 transition-transform duration-500"></div>
                        </button>
                    </div>
                </div>
            </div>

            {/* Active Filters Pills */}
            {activeFiltersCount > 0 && (
                <div className="flex items-center gap-2 mt-3 flex-wrap">
                    <span className="text-sm text-gray-600">Active filters:</span>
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
                        className="text-sm text-gray-600 hover:text-black underline"
                    >
                        Clear all
                    </button>
                </div>
            )}

            {/* Filter Panel */}
            {showFilterPanel && (
                <div className="mt-4 p-6 bg-white border-2 border-gray-200 rounded-xl">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {/* Location Filter */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                <MapPin className="w-4 h-4 inline mr-1" />
                                Location
                            </label>
                            <select
                                title="Location"
                                value={filters.location || ''}
                                onChange={(e) => setFilters({ ...filters, location: e.target.value || undefined })}
                                className="w-full px-3 py-2 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-black"
                            >
                                <option value="">All Locations</option>
                                {availableLocations.map((loc) => (
                                    <option key={loc} value={loc}>
                                        {loc}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Experience Filter */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                <Star className="w-4 h-4 inline mr-1" />
                                Experience Level
                            </label>
                            <select
                                title="Experience Level"
                                value={filters.experience || ''}
                                onChange={(e) => setFilters({ ...filters, experience: e.target.value || undefined })}
                                className="w-full px-3 py-2 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-black"
                            >
                                <option value="">Any Experience</option>
                                <option value="beginner">Beginner (0-2 years)</option>
                                <option value="intermediate">Intermediate (2-5 years)</option>
                                <option value="expert">Expert (5+ years)</option>
                            </select>
                        </div>

                        {/* Availability Filter */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                <Calendar className="w-4 h-4 inline mr-1" />
                                Availability
                            </label>
                            <select
                                title="Availability"
                                value={filters.availability || ''}
                                onChange={(e) => setFilters({ ...filters, availability: e.target.value || undefined })}
                                className="w-full px-3 py-2 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-black"
                            >
                                <option value="">Any Time</option>
                                <option value="immediate">Immediate</option>
                                <option value="this-week">This Week</option>
                                <option value="this-month">This Month</option>
                                <option value="flexible">Flexible</option>
                            </select>
                        </div>

                        {/* Rating Filter */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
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
                                        className={`flex-1 px-3 py-2 rounded-lg border-2 transition-all duration-200 ${filters.rating === rating
                                            ? 'bg-black text-white border-black'
                                            : 'bg-white text-gray-700 border-gray-300 hover:border-gray-400'
                                            }`}
                                    >
                                        {rating}★
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Sort By */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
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
                                className="w-full px-3 py-2 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-black"
                            >
                                <option value="relevance">Most Relevant</option>
                                <option value="rating">Highest Rated</option>
                                <option value="recent">Most Recent</option>
                                <option value="price">Price: Low to High</option>
                            </select>
                        </div>
                    </div>

                    {/* Skills Filter (Multi-select) */}
                    {availableSkills.length > 0 && (
                        <div className="mt-6">
                            <label className="block text-sm font-medium text-gray-700 mb-2">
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
                                        className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${filters.skills?.includes(skill)
                                            ? 'bg-black text-white'
                                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                            }`}
                                    >
                                        {skill}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Apply/Clear Buttons */}
                    <div className="mt-6 flex items-center justify-end gap-3">
                        <button
                            onClick={clearFilters}
                            className="px-4 py-2 text-gray-700 hover:text-black font-medium"
                        >
                            Clear All
                        </button>
                        <button
                            onClick={() => {
                                handleSearch();
                                setShowFilterPanel(false);
                            }}
                            className="px-6 py-2 bg-black text-white rounded-lg font-semibold hover:bg-gray-800 transition-all duration-200"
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
        <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-black text-white text-sm rounded-full">
            {label}
            <button
                onClick={onRemove}
                className="hover:bg-white/20 rounded-full p-0.5 transition-colors"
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
