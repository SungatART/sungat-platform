import React, { useRef, useState } from 'react';

interface SpotlightProps {
    children: React.ReactNode;
    className?: string;
    size?: number; // Size of the spotlight circle
    color?: string; // Color of the spotlight (rgba or hex)
}

export function Spotlight({
    children,
    className = "",
    size = 600,
    color = "rgba(255, 255, 255, 0.1)"
}: SpotlightProps) {
    const divRef = useRef<HTMLDivElement>(null);
    const [position, setPosition] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
    const [opacity, setOpacity] = useState(0);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!divRef.current) return;

        const rect = divRef.current.getBoundingClientRect();
        setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
        setOpacity(1);
    };

    const handleMouseLeave = () => {
        setOpacity(0);
    };

    return (
        <div
            ref={divRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className={`relative overflow-hidden ${className}`}
        >
            {/* The Spotlight Overlay */}
            <div
                className="pointer-events-none absolute -inset-px opacity-0 transition duration-300"
                style={{
                    opacity,
                    background: `radial-gradient(${size}px circle at ${position.x}px ${position.y}px, ${color}, transparent 40%)`,
                }}
            />

            {/* Content */}
            <div className="relative">{children}</div>
        </div>
    );
}

/**
 * A wrapper for a grid of items where the spotlight flows seamlessly across them.
 * This effectively acts as a single large spotlight container.
 */
export function SpotlightGrid({ children, className = "" }: { children: React.ReactNode; className?: string }) {
    return (
        <Spotlight className={className} size={800} color="rgba(255, 255, 255, 0.08)">
            {children}
        </Spotlight>
    );
}
