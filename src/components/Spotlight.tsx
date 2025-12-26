import React, { useRef, useState } from 'react';

interface SpotlightProps {
    children: React.ReactNode;
    className?: string;
    size?: number; // Size of the spotlight circle
    color?: string; // Color of the spotlight (rgba or hex)
    interactive?: boolean;
}

export function Spotlight({
    children,
    className = "",
    size = 600,
    color = "rgba(59, 130, 246, 0.15)",
    interactive = true
}: SpotlightProps) {
    const divRef = useRef<HTMLDivElement>(null);
    const [position, setPosition] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
    const [opacity, setOpacity] = useState(0);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!divRef.current || !interactive) return;

        const rect = divRef.current.getBoundingClientRect();
        setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
        setOpacity(1);
    };

    const handleMouseLeave = () => {
        if (interactive) {
            setOpacity(0);
        }
    };

    return (
        <div
            ref={divRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className={`relative overflow-hidden group/spotlight ${className}`}
        >
            {/* Layer 1: Atmospheric Bloom (Large & Soft) */}
            <div
                className="pointer-events-none absolute -inset-px opacity-0 transition-opacity duration-500 ease-in-out"
                style={{
                    opacity: opacity * 0.4,
                    background: `radial-gradient(${size}px circle at ${position.x}px ${position.y}px, ${color}, transparent 80%)`,
                }}
            />

            {/* Layer 2: High-Intensity Core (Small & Bright) */}
            <div
                className="pointer-events-none absolute -inset-px opacity-0 transition-opacity duration-300 ease-out"
                style={{
                    opacity: opacity * 0.8,
                    background: `radial-gradient(${size / 2.5}px circle at ${position.x}px ${position.y}px, ${color.replace('0.15', '0.25')}, transparent 100%)`,
                }}
            />

            {/* Layer 3: Cinematic Dust/Grain (Only visible in light) */}
            <div
                className="pointer-events-none absolute -inset-px opacity-0 transition-opacity duration-700 mix-blend-overlay"
                style={{
                    opacity: opacity * 0.2,
                    background: `radial-gradient(${size}px circle at ${position.x}px ${position.y}px, white, transparent 70%)`,
                }}
            >
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 scale-150 animate-grain-slow" />
            </div>

            {/* Layer 4: Interactive Rim Highlight (Edge lighting) */}
            <div
                className="pointer-events-none absolute -inset-px opacity-0 transition-opacity duration-500 blur-sm"
                style={{
                    opacity: opacity * 0.3,
                    background: `radial-gradient(${size / 1.5}px circle at ${position.x}px ${position.y}px, rgba(255,255,255,0.1), transparent 60%)`,
                }}
            />

            {/* Content */}
            <div className="relative z-10">{children}</div>
        </div>
    );
}

/**
 * A wrapper for a grid of items where the spotlight flows seamlessly across them.
 * This effectively acts as a single large spotlight container.
 */
export function SpotlightGrid({ children, className = "" }: { children: React.ReactNode; className?: string }) {
    return (
        <Spotlight
            className={className}
            size={800}
            color="rgba(255, 255, 255, 0.08)"
        >
            {children}
        </Spotlight>
    );
}
