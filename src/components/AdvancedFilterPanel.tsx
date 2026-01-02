import { useState } from 'react';
import { SlidersHorizontal, X, Check, Brain, Sparkles, Wand2, Loader2 } from 'lucide-react';
import { BorderBeam } from './BorderBeam';

interface FilterOption {
    label: string;
    value: string;
    count?: number;
}

interface FilterGroup {
    id: string;
    label: string;
    type: 'checkbox' | 'radio' | 'range' | 'select';
    options?: FilterOption[];
    min?: number;
    max?: number;
    step?: number;
}

type FilterValue = string | number | boolean | string[] | [number, number] | null | undefined;

interface AdvancedFilterPanelProps {
    filters: FilterGroup[];
    selectedFilters: Record<string, FilterValue>;
    onFilterChange: (filterId: string, value: FilterValue) => void;
    onReset: () => void;
    onApply: () => void;
    resultCount?: number;
}

export function AdvancedFilterPanel({
    filters,
    selectedFilters,
    onFilterChange,
    onReset,
    onApply,
    resultCount,
}: AdvancedFilterPanelProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [localFilters, setLocalFilters] = useState(selectedFilters);
    const [smartQuery, setSmartQuery] = useState('');
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [aiSetFilters, setAiSetFilters] = useState<Set<string>>(new Set());

    const activeFilterCount = Object.values(selectedFilters).filter(
        v => v !== null && v !== undefined && (Array.isArray(v) ? v.length > 0 : true)
    ).length;

    const handleLocalChange = (filterId: string, value: FilterValue) => {
        setLocalFilters(prev => ({ ...prev, [filterId]: value }));
    };

    const handleSmartSearch = async () => {
        if (!smartQuery.trim()) return;

        setIsAnalyzing(true);
        try {
            const { profileAI } = await import('../lib/ai/profileAI');
            const parsed = await profileAI.parseSearchQuery(smartQuery);

            const newFilters: Record<string, FilterValue> = { ...localFilters };
            const aiFilters = new Set<string>();

            // Apply location filter
            if (parsed.location) {
                newFilters.location = parsed.location;
                aiFilters.add('location');
            }

            // Apply role/keywords to relevant filters
            if (parsed.role || (parsed.keywords && parsed.keywords.length > 0)) {
                const allKeywords = [
                    ...(parsed.keywords || []),
                    ...(parsed.role ? [parsed.role] : [])
                ];

                // Try to match keywords to existing filter options
                filters.forEach(filter => {
                    if (filter.type === 'checkbox' && filter.options) {
                        const matches = filter.options
                            .filter(opt =>
                                allKeywords.some(kw =>
                                    opt.label.toLowerCase().includes(kw.toLowerCase()) ||
                                    kw.toLowerCase().includes(opt.label.toLowerCase())
                                )
                            )
                            .map(opt => opt.value);

                        if (matches.length > 0) {
                            const existing = Array.isArray(newFilters[filter.id])
                                ? (newFilters[filter.id] as string[])
                                : [];
                            newFilters[filter.id] = [...new Set([...existing, ...matches])];
                            aiFilters.add(filter.id);
                        }
                    }
                });
            }

            setLocalFilters(newFilters);
            setAiSetFilters(aiFilters);
        } catch (error) {
            console.error('Smart search failed:', error);
        } finally {
            setIsAnalyzing(false);
        }
    };

    const handleApply = () => {
        Object.entries(localFilters).forEach(([key, value]) => {
            onFilterChange(key, value);
        });
        onApply();
        setIsOpen(false);
    };

    const handleReset = () => {
        setLocalFilters({});
        setSmartQuery('');
        setAiSetFilters(new Set());
        onReset();
    };

    return (
        <div className="relative">
            {/* Filter Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center gap-2 px-4 py-2 bg-white/5 backdrop-blur-md border border-white/10 rounded-xl font-bold text-gray-400 hover:text-white hover:border-white/20 transition-all duration-300 group shadow-lg"
            >
                <SlidersHorizontal className="w-5 h-5 group-hover:rotate-90 transition-transform duration-500" />
                <span className="uppercase tracking-widest text-xs">Complex Filtering</span>
                {activeFilterCount > 0 && (
                    <span className="bg-tv-green text-black text-[10px] font-black rounded-full w-5 h-5 flex items-center justify-center shadow-glow-tv-green animate-pulse">
                        {activeFilterCount}
                    </span>
                )}
            </button>

            {/* Filter Panel */}
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <div
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 animate-fade-in"
                        onClick={() => setIsOpen(false)}
                    />

                    {/* Panel */}
                    <div className="fixed inset-x-0 bottom-0 z-50 sm:absolute sm:inset-auto sm:right-0 sm:top-14 sm:w-[400px] w-full max-h-[85vh] sm:max-h-none card-glass rounded-t-3xl sm:rounded-2xl border-white/10 animate-modal-enter flex flex-col shadow-[0_0_50px_rgba(34,197,94,0.1)]">
                        {/* Mobile Pull Bar */}
                        <div className="sm:hidden flex justify-center py-4 bg-white/5">
                            <div className="w-12 h-1.5 bg-white/10 rounded-full" />
                        </div>

                        {/* Header */}
                        <div className="p-6 border-b border-white/10 flex items-center justify-between bg-white/5 backdrop-blur-xl rounded-t-3xl sm:rounded-t-2xl">
                            <div>
                                <h3 className="text-xl font-display font-black text-white italic uppercase tracking-tighter">Mission Intel</h3>
                                <p className="text-[10px] font-black text-tv-green uppercase tracking-widest mt-0.5">Filter Protocol v4.0</p>
                            </div>
                            <button
                                onClick={() => setIsOpen(false)}
                                className="w-10 h-10 flex items-center justify-center bg-white/5 hover:bg-white/10 rounded-xl transition-all duration-300 group"
                            >
                                <X className="w-5 h-5 text-gray-400 group-hover:text-white group-hover:rotate-90 transition-all duration-500" />
                            </button>
                        </div>

                        {/* Filter Groups */}
                        <div className="flex-1 overflow-y-auto luxury-scroll p-6 space-y-8 bg-black/40 relative">
                            {/* Smart AI Search Section */}
                            <div className="relative p-6 rounded-2xl bg-white/5 border border-purple-500/20 overflow-hidden group/smart">
                                <BorderBeam size={150} duration={8} colorFrom="#a855f7" colorTo="#3b82f6" />
                                <div className="absolute top-0 right-0 p-4 opacity-5 group-hover/smart:opacity-10 transition-opacity">
                                    <Brain className="w-24 h-24 text-purple-500" />
                                </div>

                                <div className="relative z-10 space-y-4">
                                    <div className="flex items-center gap-2">
                                        <div className="w-8 h-8 rounded-lg bg-purple-500/20 flex items-center justify-center border border-purple-500/30">
                                            <Sparkles className="w-4 h-4 text-purple-400" />
                                        </div>
                                        <div>
                                            <h4 className="text-xs font-black text-white uppercase tracking-widest italic">Neural Scan</h4>
                                            <p className="text-[8px] text-gray-500 uppercase font-black tracking-[0.2em]">Context-aware matching engine</p>
                                        </div>
                                    </div>

                                    <div className="relative">
                                        <input
                                            type="text"
                                            value={smartQuery}
                                            onChange={(e) => setSmartQuery(e.target.value)}
                                            onKeyDown={(e) => e.key === 'Enter' && handleSmartSearch()}
                                            placeholder="Type your requirements eg: 'Actors in Karachi for TVC'..."
                                            className="w-full pl-4 pr-12 py-3 bg-black/40 border border-white/10 rounded-xl focus:outline-none focus:border-purple-500/50 transition-all text-sm font-bold placeholder-gray-600"
                                        />
                                        <button
                                            onClick={handleSmartSearch}
                                            disabled={isAnalyzing || !smartQuery.trim()}
                                            className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center bg-purple-600 rounded-lg disabled:opacity-50 hover:bg-purple-500 transition-all shadow-glow-purple"
                                        >
                                            {isAnalyzing ? (
                                                <Loader2 className="w-4 h-4 text-white animate-spin" />
                                            ) : (
                                                <Wand2 className="w-4 h-4 text-white" />
                                            )}
                                        </button>
                                    </div>

                                    {isAnalyzing && (
                                        <div className="flex items-center gap-2 animate-pulse">
                                            <div className="w-1 h-1 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                                            <div className="w-1 h-1 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                                            <div className="w-1 h-1 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                                            <p className="text-[10px] font-black text-purple-400/70 uppercase tracking-widest">Parsing Semantic Intent...</p>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {filters.map(filter => (
                                <div key={filter.id} className="space-y-4">
                                    <div className="flex items-center justify-between">
                                        <h4 className="text-[11px] font-black text-gray-500 uppercase tracking-[0.2em] border-l-2 border-tv-green/30 pl-3">
                                            {filter.label}
                                        </h4>
                                        {aiSetFilters.has(filter.id) && (
                                            <div className="flex items-center gap-1 px-2 py-1 bg-purple-500/10 border border-purple-500/30 rounded-lg">
                                                <Sparkles className="w-3 h-3 text-purple-400" />
                                                <span className="text-[8px] font-black text-purple-400 uppercase tracking-widest">AI</span>
                                            </div>
                                        )}
                                    </div>

                                    {/* Checkbox Group */}
                                    {filter.type === 'checkbox' && filter.options && (
                                        <div className="grid grid-cols-1 gap-2">
                                            {filter.options.map(option => {
                                                const currentValues = localFilters[filter.id] as string[];
                                                const isChecked = Array.isArray(currentValues) && currentValues.includes(option.value);
                                                return (
                                                    <label
                                                        key={option.value}
                                                        className={`flex items-center gap-4 p-4 rounded-xl cursor-pointer transition-all duration-300 border ${isChecked
                                                            ? 'bg-tv-green/10 border-tv-green/30 shadow-[0_0_20px_rgba(34,197,94,0.05)]'
                                                            : 'bg-white/5 border-transparent hover:bg-white/10 hover:border-white/10'
                                                            } group/item`}
                                                    >
                                                        <div className="relative">
                                                            <input
                                                                type="checkbox"
                                                                checked={isChecked}
                                                                onChange={e => {
                                                                    const current = Array.isArray(localFilters[filter.id])
                                                                        ? (localFilters[filter.id] as string[])
                                                                        : [];
                                                                    const updated = e.target.checked
                                                                        ? [...current, option.value]
                                                                        : current.filter((v: string) => v !== option.value);
                                                                    handleLocalChange(filter.id, updated);
                                                                }}
                                                                className="sr-only"
                                                            />
                                                            <div
                                                                className={`w-5 h-5 rounded-lg border-2 flex items-center justify-center transition-all duration-500 ${isChecked
                                                                    ? 'bg-tv-green border-tv-green shadow-glow-tv-green'
                                                                    : 'border-white/20 group-hover/item:border-white/40'
                                                                    }`}
                                                            >
                                                                {isChecked && <Check className="w-3 h-3 text-black stroke-[3px]" />}
                                                            </div>
                                                        </div>
                                                        <span className={`flex-1 text-sm font-bold uppercase italic tracking-tight transition-colors duration-300 ${isChecked ? 'text-white' : 'text-gray-400 group-hover/item:text-gray-200'}`}>
                                                            {option.label}
                                                        </span>
                                                        {option.count !== undefined && (
                                                            <span className={`text-[10px] font-black px-2 py-0.5 rounded-md ${isChecked ? 'bg-tv-green text-black' : 'bg-white/5 text-gray-500'}`}>
                                                                {option.count}
                                                            </span>
                                                        )}
                                                    </label>
                                                );
                                            })}
                                        </div>
                                    )}

                                    {/* Range Slider */}
                                    {filter.type === 'range' && (
                                        <div className="space-y-6 px-2">
                                            <div className="flex items-center justify-between">
                                                <div className="flex flex-col">
                                                    <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">MIN OPS</span>
                                                    <span className="text-sm font-black text-tv-green italic">
                                                        {Array.isArray(localFilters[filter.id]) ? (localFilters[filter.id] as [number, number])[0] : filter.min || 0}
                                                    </span>
                                                </div>
                                                <div className="flex flex-col text-right">
                                                    <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">MAX CAP</span>
                                                    <span className="text-sm font-black text-tv-green italic">
                                                        {Array.isArray(localFilters[filter.id]) ? (localFilters[filter.id] as [number, number])[1] : filter.max || 100}
                                                    </span>
                                                </div>
                                            </div>
                                            <div className="relative pt-2">
                                                <input
                                                    type="range"
                                                    title="Filter range"
                                                    min={filter.min || 0}
                                                    max={filter.max || 100}
                                                    step={filter.step || 1}
                                                    value={Array.isArray(localFilters[filter.id]) ? (localFilters[filter.id] as [number, number])[1] : filter.max || 100}
                                                    onChange={e => {
                                                        const value = parseInt(e.target.value);
                                                        handleLocalChange(filter.id, [filter.min || 0, value]);
                                                    }}
                                                    className="w-full h-1 bg-white/10 rounded-full appearance-none cursor-pointer accent-tv-green"
                                                />
                                                <div
                                                    className="filter-progress-bar"
                                                    style={{ '--progress': `${((Array.isArray(localFilters[filter.id]) ? (localFilters[filter.id] as [number, number])[1] : filter.max || 100) / (filter.max || 100)) * 100}%` } as React.CSSProperties}
                                                ></div>
                                            </div>
                                        </div>
                                    )}

                                    {/* Select Dropdown */}
                                    {filter.type === 'select' && filter.options && (
                                        <div className="relative group/select">
                                            <select
                                                title={filter.label}
                                                value={(localFilters[filter.id] as string | number) || ''}
                                                onChange={e => handleLocalChange(filter.id, e.target.value)}
                                                className="w-full px-4 py-4 bg-white/5 border border-white/10 rounded-xl font-bold italic uppercase tracking-tight text-white focus:border-tv-green focus:outline-none focus:ring-1 focus:ring-tv-green/30 appearance-none transition-all duration-300"
                                            >
                                                <option value="" className="bg-cinema text-gray-500">Universal Scope (All)</option>
                                                {filter.options.map(option => (
                                                    <option key={option.value} value={option.value} className="bg-cinema text-white">
                                                        {option.label}
                                                    </option>
                                                ))}
                                            </select>
                                            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-tv-green group-hover/select:translate-y-[-40%] transition-transform">
                                                ▼
                                            </div>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>

                        {/* Footer */}
                        <div className="p-6 border-t border-white/10 bg-white/5 backdrop-blur-xl flex gap-4">
                            <button
                                onClick={handleReset}
                                className="flex-1 px-4 py-4 bg-white/5 border border-white/10 rounded-xl font-black text-gray-400 uppercase tracking-widest text-[10px] hover:bg-white/10 hover:text-white transition-all duration-300"
                            >
                                Reset Intel
                            </button>
                            <button
                                onClick={handleApply}
                                className="flex-1 px-4 py-4 bg-tv-green text-black rounded-xl font-black uppercase tracking-widest text-[10px] hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 shadow-glow-tv-green"
                            >
                                Initiate Scan {resultCount !== undefined && `(${resultCount})`}
                            </button>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
}
