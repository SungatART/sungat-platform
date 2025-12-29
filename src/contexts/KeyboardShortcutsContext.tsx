/* eslint-disable react-refresh/only-export-components */
import { useEffect, useCallback, useRef, createContext, useContext, ReactNode } from 'react';
import { logger } from '../lib/logger';

type KeyboardShortcut = {
    key: string;
    ctrlKey?: boolean;
    metaKey?: boolean;
    shiftKey?: boolean;
    altKey?: boolean;
    description: string;
    action: () => void;
};

interface KeyboardShortcutsContextType {
    registerShortcut: (shortcut: KeyboardShortcut) => () => void;
    shortcuts: KeyboardShortcut[];
}

const KeyboardShortcutsContext = createContext<KeyboardShortcutsContextType | undefined>(undefined);

export function useKeyboardShortcuts() {
    const context = useContext(KeyboardShortcutsContext);
    if (!context) {
        throw new Error('useKeyboardShortcuts must be used within KeyboardShortcutsProvider');
    }
    return context;
}

interface KeyboardShortcutsProviderProps {
    children: ReactNode;
}

export function KeyboardShortcutsProvider({ children }: KeyboardShortcutsProviderProps) {
    const [shortcuts, setShortcuts] = useState<KeyboardShortcut[]>([]);

    const registerShortcut = useCallback((shortcut: KeyboardShortcut) => {
        setShortcuts((prev) => [...prev, shortcut]);

        // Return cleanup function
        return () => {
            setShortcuts((prev) => prev.filter((s) => s !== shortcut));
        };
    }, []);

    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            // Don't trigger shortcuts when typing in inputs
            const target = event.target as HTMLElement;
            if (
                target.tagName === 'INPUT' ||
                target.tagName === 'TEXTAREA' ||
                target.isContentEditable
            ) {
                // Exception: Allow Escape key to work in inputs
                if (event.key !== 'Escape') {
                    return;
                }
            }

            for (const shortcut of shortcuts) {
                const keyMatches = event.key.toLowerCase() === shortcut.key.toLowerCase();
                const ctrlMatches = shortcut.ctrlKey ? event.ctrlKey : !event.ctrlKey;
                const metaMatches = shortcut.metaKey ? event.metaKey : !event.metaKey;
                const shiftMatches = shortcut.shiftKey ? event.shiftKey : !event.shiftKey;
                const altMatches = shortcut.altKey ? event.altKey : !event.altKey;

                if (keyMatches && ctrlMatches && metaMatches && shiftMatches && altMatches) {
                    event.preventDefault();
                    shortcut.action();
                    break;
                }
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [shortcuts]);

    return (
        <KeyboardShortcutsContext.Provider value={{ registerShortcut, shortcuts }}>
            {children}
        </KeyboardShortcutsContext.Provider>
    );
}

/**
 * Hook to register a keyboard shortcut
 * 
 * @example
 * ```tsx
 * useKeyboardShortcut({
 *   key: 'k',
 *   metaKey: true,
 *   description: 'Open search',
 *   action: () => setSearchOpen(true)
 * });
 * ```
 */
export function useKeyboardShortcut(shortcut: KeyboardShortcut) {
    const { registerShortcut } = useKeyboardShortcuts();
    const actionRef = useRef(shortcut.action);

    // Update ref when action changes
    useEffect(() => {
        actionRef.current = shortcut.action;
    }, [shortcut.action]);

    useEffect(() => {
        const stableShortcut = {
            ...shortcut,
            action: () => actionRef.current(),
        };
        const unregister = registerShortcut(stableShortcut);
        return unregister;
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [shortcut.key, shortcut.ctrlKey, shortcut.metaKey, shortcut.shiftKey, shortcut.altKey, registerShortcut]);
}

/**
 * Keyboard Shortcuts Help Modal
 */
import { useState } from 'react';
import { Keyboard, X } from 'lucide-react';

export function KeyboardShortcutsHelp() {
    const [isOpen, setIsOpen] = useState(false);
    const { shortcuts } = useKeyboardShortcuts();

    // Register ? key to open help
    useKeyboardShortcut({
        key: '?',
        shiftKey: true,
        description: 'Show keyboard shortcuts',
        action: () => setIsOpen(true),
    });

    // Register Escape to close
    useKeyboardShortcut({
        key: 'Escape',
        description: 'Close modals',
        action: () => setIsOpen(false),
    });

    if (!isOpen) {
        return (
            <button
                onClick={() => setIsOpen(true)}
                className="fixed bottom-4 right-4 p-3 bg-black text-white rounded-full shadow-lg hover:bg-gray-800 transition-all duration-300 hover:scale-110 z-50"
                title="Keyboard shortcuts (Shift + ?)"
                aria-label="Show keyboard shortcuts"
            >
                <Keyboard className="w-5 h-5" />
            </button>
        );
    }

    const formatShortcut = (shortcut: KeyboardShortcut) => {
        const keys: string[] = [];
        if (shortcut.ctrlKey) keys.push('Ctrl');
        if (shortcut.metaKey) keys.push('⌘');
        if (shortcut.shiftKey) keys.push('Shift');
        if (shortcut.altKey) keys.push('Alt');
        keys.push(shortcut.key.toUpperCase());
        return keys.join(' + ');
    };

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[9999] flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[80vh] overflow-hidden shadow-2xl">
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-gray-200">
                    <div className="flex items-center gap-3">
                        <Keyboard className="w-6 h-6" />
                        <h2 className="text-2xl font-bold">Keyboard Shortcuts</h2>
                    </div>
                    <button
                        onClick={() => setIsOpen(false)}
                        className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                        aria-label="Close"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Shortcuts List */}
                <div className="p-6 overflow-y-auto max-h-[calc(80vh-80px)]">
                    {shortcuts.length === 0 ? (
                        <p className="text-gray-500 text-center py-8">
                            No keyboard shortcuts registered
                        </p>
                    ) : (
                        <div className="space-y-3">
                            {shortcuts.map((shortcut, index) => (
                                <div
                                    key={index}
                                    className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors"
                                >
                                    <span className="text-gray-700">{shortcut.description}</span>
                                    <kbd className="px-3 py-1.5 bg-gray-100 border border-gray-300 rounded-lg text-sm font-mono font-semibold text-gray-800 shadow-sm">
                                        {formatShortcut(shortcut)}
                                    </kbd>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Footer */}
                <div className="p-4 border-t border-gray-200 bg-gray-50 text-center text-sm text-gray-600">
                    Press <kbd className="px-2 py-1 bg-white border border-gray-300 rounded text-xs font-mono">Shift + ?</kbd> to toggle this help
                </div>
            </div>
        </div>
    );
}

/**
 * Common keyboard shortcuts for the app
 */
export function useCommonShortcuts({
    onSearch,
    onHome,
    onProfile,
}: {
    onSearch?: () => void;
    onHome?: () => void;
    onProfile?: () => void;
}) {
    // Cmd/Ctrl + K for search
    useKeyboardShortcut({
        key: 'k',
        metaKey: true,
        description: 'Open search',
        action: () => onSearch?.(),
    });

    // Cmd/Ctrl + H for home
    useKeyboardShortcut({
        key: 'h',
        metaKey: true,
        description: 'Go to home',
        action: () => onHome?.(),
    });

    // Cmd/Ctrl + P for profile
    useKeyboardShortcut({
        key: 'p',
        metaKey: true,
        description: 'Go to profile',
        action: () => onProfile?.(),
    });

    // Arrow keys for navigation (can be customized per page)
    useKeyboardShortcut({
        key: 'ArrowLeft',
        description: 'Previous',
        action: () => {
            // Implement navigation logic
            logger.debug('Navigate previous', undefined, 'KeyboardShortcuts');
        },
    });

    useKeyboardShortcut({
        key: 'ArrowRight',
        description: 'Next',
        action: () => {
            // Implement navigation logic
            logger.debug('Navigate next', undefined, 'KeyboardShortcuts');
        },
    });
}
