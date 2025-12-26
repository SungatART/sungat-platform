import { useState } from 'react';
import { SlidersHorizontal, X, Check } from 'lucide-react';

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

    const activeFilterCount = Object.values(selectedFilters).filter(
        v => v !== null && v !== undefined && (Array.isArray(v) ? v.length > 0 : true)
    ).length;

    const handleLocalChange = (filterId: string, value: FilterValue) => {
        setLocalFilters(prev => ({ ...prev, [filterId]: value }));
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
        onReset();
    };

    return (
        <div className="relative">
            {/* Filter Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center gap-2 px-4 py-2 bg-white border-2 border-gray-200 rounded-lg font-semibold text-gray-700 hover:border-black hover:text-black transition-all group"
            >
                <SlidersHorizontal className="w-5 h-5 group-hover:rotate-90 transition-transform" />
                <span>Filters</span>
                {activeFilterCount > 0 && (
                    <span className="bg-black text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                        {activeFilterCount}
                    </span>
                )}
            </button>

            {/* Filter Panel */}
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <div
                        className="fixed inset-0 bg-black/20 z-40 animate-fade-in"
                        onClick={() => setIsOpen(false)}
                    />

                    {/* Panel */}
                    <div className="fixed inset-x-0 bottom-0 z-50 sm:absolute sm:inset-auto sm:right-0 sm:top-12 sm:w-96 w-full max-h-[90vh] sm:max-h-none bg-white rounded-t-3xl sm:rounded-2xl shadow-2xl border-t-2 sm:border-2 border-black animate-slide-up sm:animate-slide-down flex flex-col">
                        {/* Mobile Pull Bar */}
                        <div className="sm:hidden flex justify-center py-3">
                            <div className="w-12 h-1.5 bg-gray-300 rounded-full" />
                        </div>

                        {/* Header */}
                        <div className="p-4 border-b-2 border-gray-200 flex items-center justify-between bg-gray-50 rounded-t-3xl sm:rounded-t-2xl">
                            <h3 className="text-lg font-black text-gray-900">Advanced Filters</h3>
                            <button
                                onClick={() => setIsOpen(false)}
                                className="p-1 hover:bg-gray-200 rounded-lg transition-colors"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        {/* Filter Groups */}
                        <div className="flex-1 overflow-y-auto custom-scrollbar p-4 space-y-6">
                            {filters.map(filter => (
                                <div key={filter.id} className="space-y-3">
                                    <h4 className="font-bold text-gray-900 text-sm uppercase tracking-wider">
                                        {filter.label}
                                    </h4>

                                    {/* Checkbox Group */}
                                    {filter.type === 'checkbox' && filter.options && (
                                        <div className="space-y-2">
                                            {filter.options.map(option => {
                                                const currentValues = localFilters[filter.id] as string[];
                                                const isChecked = Array.isArray(currentValues) && currentValues.includes(option.value);
                                                return (
                                                    <label
                                                        key={option.value}
                                                        className="flex items-center gap-3 p-3 sm:p-2 rounded-lg hover:bg-gray-50 cursor-pointer group"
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
                                                                className={`w-6 h-6 sm:w-5 sm:h-5 rounded border-2 flex items-center justify-center transition-all ${isChecked
                                                                    ? 'bg-black border-black'
                                                                    : 'border-gray-300 group-hover:border-gray-400'
                                                                    }`}
                                                            >
                                                                {isChecked && <Check className="w-3 h-3 text-white" />}
                                                            </div>
                                                        </div>
                                                        <span className="flex-1 text-base sm:text-sm font-medium text-gray-700 group-hover:text-black">
                                                            {option.label}
                                                        </span>
                                                        {option.count !== undefined && (
                                                            <span className="text-xs text-gray-500 font-semibold">
                                                                {option.count}
                                                            </span>
                                                        )}
                                                    </label>
                                                );
                                            })}
                                        </div>
                                    )}

                                    {/* Radio Group */}
                                    {filter.type === 'radio' && filter.options && (
                                        <div className="space-y-2">
                                            {filter.options.map(option => {
                                                const isSelected = localFilters[filter.id] === option.value;
                                                return (
                                                    <label
                                                        key={option.value}
                                                        className="flex items-center gap-3 p-3 sm:p-2 rounded-lg hover:bg-gray-50 cursor-pointer group"
                                                    >
                                                        <div className="relative">
                                                            <input
                                                                type="radio"
                                                                checked={isSelected}
                                                                onChange={() => handleLocalChange(filter.id, option.value)}
                                                                className="sr-only"
                                                            />
                                                            <div
                                                                className={`w-6 h-6 sm:w-5 sm:h-5 rounded-full border-2 flex items-center justify-center transition-all ${isSelected
                                                                    ? 'border-black'
                                                                    : 'border-gray-300 group-hover:border-gray-400'
                                                                    }`}
                                                            >
                                                                {isSelected && (
                                                                    <div className="w-3 h-3 sm:w-2.5 sm:h-2.5 rounded-full bg-black" />
                                                                )}
                                                            </div>
                                                        </div>
                                                        <span className="flex-1 text-base sm:text-sm font-medium text-gray-700 group-hover:text-black">
                                                            {option.label}
                                                        </span>
                                                    </label>
                                                );
                                            })}
                                        </div>
                                    )}

                                    {/* Range Slider */}
                                    {filter.type === 'range' && (
                                        <div className="space-y-4 sm:space-y-3">
                                            <div className="flex items-center justify-between text-base sm:text-sm">
                                                <span className="font-semibold text-gray-600">
                                                    {Array.isArray(localFilters[filter.id]) ? (localFilters[filter.id] as [number, number])[0] : filter.min || 0}
                                                </span>
                                                <span className="text-gray-400">to</span>
                                                <span className="font-semibold text-gray-600">
                                                    {Array.isArray(localFilters[filter.id]) ? (localFilters[filter.id] as [number, number])[1] : filter.max || 100}
                                                </span>
                                            </div>
                                            <input
                                                type="range"
                                                min={filter.min || 0}
                                                max={filter.max || 100}
                                                step={filter.step || 1}
                                                value={Array.isArray(localFilters[filter.id]) ? (localFilters[filter.id] as [number, number])[1] : filter.max || 100}
                                                onChange={e => {
                                                    const value = parseInt(e.target.value);
                                                    handleLocalChange(filter.id, [filter.min || 0, value]);
                                                }}
                                                className="w-full h-3 sm:h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-black"
                                            />
                                        </div>
                                    )}

                                    {/* Select Dropdown */}
                                    {filter.type === 'select' && filter.options && (
                                        <select
                                            value={(localFilters[filter.id] as string | number) || ''}
                                            onChange={e => handleLocalChange(filter.id, e.target.value)}
                                            className="w-full px-4 py-3 sm:px-3 sm:py-2 bg-white border-2 border-gray-200 rounded-lg font-medium text-gray-700 focus:border-black focus:outline-none transition-colors text-base sm:text-sm"
                                        >
                                            <option value="">All</option>
                                            {filter.options.map(option => (
                                                <option key={option.value} value={option.value}>
                                                    {option.label}
                                                </option>
                                            ))}
                                        </select>
                                    )}
                                </div>
                            ))}
                        </div>

                        {/* Footer */}
                        <div className="p-4 pb-8 sm:pb-4 border-t-2 border-gray-200 bg-gray-50 flex gap-3">
                            <button
                                onClick={handleReset}
                                className="flex-1 px-4 py-3 sm:py-2 bg-white border-2 border-gray-200 rounded-lg font-bold text-gray-700 hover:border-black hover:text-black transition-all text-base sm:text-sm"
                            >
                                Reset
                            </button>
                            <button
                                onClick={handleApply}
                                className="flex-1 px-4 py-3 sm:py-2 bg-black text-white rounded-lg font-bold hover:bg-gray-900 transition-all text-base sm:text-sm"
                            >
                                Apply {resultCount !== undefined && `(${resultCount})`}
                            </button>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
}
