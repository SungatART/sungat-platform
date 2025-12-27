import React, { useState, useEffect, useRef } from 'react';
import { Search, Rocket, User, Briefcase, Globe, Command } from 'lucide-react';
import Fuse from 'fuse.js';
import { Spotlight } from './Spotlight';

interface CommandPaletteProps {
    isOpen: boolean;
    onClose: () => void;
    onNavigate: (path: string) => void;
}

interface CommandItem {
    id: string;
    title: string;
    description: string;
    icon: React.ElementType;
    category: string;
    action: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({ isOpen, onClose, onNavigate }) => {
    const [search, setSearch] = useState('');
    const [selectedIndex, setSelectedIndex] = useState(0);
    const inputRef = useRef<HTMLInputElement>(null);

    const commands: CommandItem[] = React.useMemo(() => [
        { id: 'dashboard', title: 'Dashboard', description: 'Overview of your creative command center', icon: Globe, category: 'Navigation', action: () => onNavigate('dashboard') },
        { id: 'talent', title: 'Talent Directory', description: 'Browse verified actors and models', icon: User, category: 'Navigation', action: () => onNavigate('talent') },
        { id: 'productions', title: 'Production Studios', description: 'Find studios and gear rentals', icon: Globe, category: 'Navigation', action: () => onNavigate('productions') },
        { id: 'locations', title: 'Location Scout', description: 'Explore heritage sites and sets', icon: Globe, category: 'Navigation', action: () => onNavigate('locations') },
        { id: 'opportunities', title: 'Casting Calls', description: 'View latest open auditions', icon: Briefcase, category: 'opportunities', action: () => onNavigate('opportunities') },
        { id: 'success', title: 'Success Stories', description: 'See our alumni in action', icon: Rocket, category: 'Resources', action: () => onNavigate('success-stories') },
        { id: 'profile', title: 'My Profile', description: 'Manage your portfolio settings', icon: User, category: 'Navigation', action: () => onNavigate('profile') },
    ], [onNavigate]);

    const [recentActions, setRecentActions] = useState<string[]>(() => {
        const saved = localStorage.getItem('sngat_recent_actions');
        return saved ? JSON.parse(saved) : [];
    });

    const handleAction = React.useCallback((cmd: CommandItem) => {
        cmd.action();
        setRecentActions(prev => {
            const next = [cmd.id, ...prev.filter(id => id !== cmd.id)].slice(0, 3);
            localStorage.setItem('sngat_recent_actions', JSON.stringify(next));
            return next;
        });
        onClose();
    }, [onClose]);

    // Fuzzy Search Implementation
    const [filteredCommands, setFilteredCommands] = useState(commands);

    // Memoize the Fuse instance to avoid recreation on every render
    const fuse = React.useMemo(() => new Fuse(commands, {
        keys: ['title', 'description', 'category'],
        threshold: 0.4, // Match sensitivity (0.0 = perfect match, 1.0 = match anything)
        distance: 100,
        ignoreLocation: true,
    }), [commands]);

    useEffect(() => {
        if (!search.trim()) {
            setFilteredCommands(commands);
            return;
        }

        const results = fuse.search(search);
        setFilteredCommands(results.map(result => result.item));
    }, [search, fuse, commands]);

    useEffect(() => {
        if (isOpen) {
            setSearch('');
            setSelectedIndex(0);
            setTimeout(() => inputRef.current?.focus(), 100);
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
    }, [isOpen]);

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (!isOpen) return;

            if (e.key === 'Escape') onClose();
            if (e.key === 'ArrowDown') {
                e.preventDefault();
                setSelectedIndex(prev => (prev + 1) % (filteredCommands.length || 1));
            }
            if (e.key === 'ArrowUp') {
                e.preventDefault();
                setSelectedIndex(prev => (prev - 1 + (filteredCommands.length || 1)) % (filteredCommands.length || 1));
            }
            if (e.key === 'Enter') {
                e.preventDefault();
                if (filteredCommands[selectedIndex]) {
                    handleAction(filteredCommands[selectedIndex]);
                }
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isOpen, filteredCommands, selectedIndex, onClose, handleAction]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-start justify-center pt-[15vh] px-4 pointer-events-none">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/80 backdrop-blur-md pointer-events-auto transition-opacity duration-300"
                onClick={onClose}
            />

            <div className="relative w-full max-w-2xl card-glass rounded-2xl border border-white/10 shadow-[0_0_50px_rgba(34,197,94,0.1)] overflow-hidden pointer-events-auto animate-modal-enter">
                <Spotlight
                    className="w-full h-full"
                    size={400}
                    interactive={false}
                    color="rgba(34, 197, 94, 0.2)"
                >
                    {/* Search Header */}
                    <div className="relative border-b border-white/10 p-4 flex items-center gap-4 bg-black/40">
                        <Search className="w-6 h-6 text-tv-green" />
                        <input
                            ref={inputRef}
                            type="text"
                            placeholder="Type a command or search..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            maxLength={64}
                            className="flex-1 bg-transparent border-none outline-none text-white text-lg placeholder-white/30 font-medium font-body"
                        />
                        <div className="flex items-center gap-1.5 px-2 py-1 rounded bg-white/5 border border-white/10 text-[10px] font-black text-gray-500">
                            <Command className="w-3 h-3" />
                            <span>K</span>
                        </div>
                    </div>

                    {/* Results List */}
                    <div className="max-h-[50vh] overflow-y-auto p-2 luxury-scroll">
                        {filteredCommands.length > 0 ? (
                            <div className="space-y-4">
                                {!search && recentActions.length > 0 && (
                                    <div className="px-2 pb-2">
                                        <p className="text-[10px] font-black text-gray-600 uppercase tracking-[0.2em] mb-3">Recall History</p>
                                        <div className="flex flex-wrap gap-2">
                                            {recentActions.map(id => {
                                                const cmd = commands.find(c => c.id === id);
                                                if (!cmd) return null;
                                                const Icon = cmd.icon;
                                                return (
                                                    <button
                                                        key={`recent-${id}`}
                                                        onClick={() => handleAction(cmd)}
                                                        className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/5 hover:border-tv-green/30 hover:bg-white/10 transition-all text-[10px] font-black uppercase text-gray-400 hover:text-white"
                                                    >
                                                        <Icon className="w-3 h-3" />
                                                        {cmd.title}
                                                    </button>
                                                );
                                            })}
                                        </div>
                                    </div>
                                )}
                                <div className="space-y-1">
                                    {filteredCommands.map((cmd, index) => {
                                        const Icon = cmd.icon;
                                        const isSelected = index === selectedIndex;
                                        return (
                                            <button
                                                key={cmd.id}
                                                onClick={() => handleAction(cmd)}
                                                onMouseEnter={() => setSelectedIndex(index)}
                                                className={`w-full flex items-center justify-between p-4 rounded-xl transition-all text-left ${isSelected ? 'bg-white/10 border border-white/20' : 'hover:bg-white/5 border border-transparent'
                                                    }`}
                                            >
                                                <div className="flex items-center gap-4">
                                                    <div className={`p-2 rounded-lg ${isSelected ? 'bg-tv-green text-black shadow-[0_0_15px_rgba(34,197,94,0.5)]' : 'bg-white/5 text-gray-400'} transition-all duration-300`}>
                                                        <Icon className="w-5 h-5" />
                                                    </div>
                                                    <div>
                                                        <p className={`font-black uppercase tracking-tight ${isSelected ? 'text-white' : 'text-gray-300'}`}>{cmd.title}</p>
                                                        <p className="text-xs text-gray-500 font-medium">{cmd.description}</p>
                                                    </div>
                                                </div>
                                                {isSelected && (
                                                    <div className="flex items-center gap-2 text-[10px] font-black text-tv-green uppercase tracking-widest">
                                                        <span>Execute</span>
                                                        <Rocket className="w-3 h-3 animate-pulse" />
                                                    </div>
                                                )}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        ) : (
                            <div className="py-12 flex flex-col items-center justify-center text-center opacity-50">
                                <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-4">
                                    <Search className="w-8 h-8 text-gray-700" />
                                </div>
                                <h3 className="text-white font-black uppercase tracking-tight">No results for "{search}"</h3>
                                <p className="text-gray-500 text-sm italic mt-1">Try searching for 'Talent', 'Studio', or 'Cast'</p>
                            </div>
                        )}
                    </div>

                    {/* Footer Tips */}
                    <div className="bg-black/60 p-3 flex items-center justify-between border-t border-white/5 backdrop-blur-sm">
                        <div className="flex gap-4">
                            <div className="flex items-center gap-1.5 text-[10px] font-bold text-gray-500">
                                <span className="px-1.5 py-0.5 rounded bg-white/5 border border-white/10 uppercase font-black text-[9px] text-gray-400">Esc</span>
                                <span>Close</span>
                            </div>
                            <div className="flex items-center gap-1.5 text-[10px] font-bold text-gray-500">
                                <span className="px-1.5 py-0.5 rounded bg-white/5 border border-white/10 font-black text-[9px] text-gray-400">↑↓</span>
                                <span>Navigate</span>
                            </div>
                        </div>
                        <div className="text-[9px] font-black text-tv-green uppercase tracking-widest flex items-center gap-2 opacity-50">
                            SNGT_CMD_OS // V2.0.4
                        </div>
                    </div>
                </Spotlight>
            </div>
        </div>
    );
};
