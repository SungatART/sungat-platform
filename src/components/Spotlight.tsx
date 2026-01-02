import React, { useRef, useLayoutEffect } from 'react';
import { motion } from 'framer-motion';

interface SpotlightProps {
    children: React.ReactNode;
    className?: string;
    size?: number;
    color?: string;
    interactive?: boolean;
}

export function Spotlight({
    children,
    className = "",
    size = 600,
    color = "rgba(212, 175, 55, 0.12)",
    interactive = true
}: SpotlightProps) {
    const divRef = useRef<HTMLDivElement>(null);
    const layersRef = useRef<HTMLDivElement[]>([]);

    useLayoutEffect(() => {
        const container = divRef.current;
        if (!container || !interactive) return;

        const layers = layersRef.current;
        const layerConfigs = [
            { opacity: 0.35, size, color, spread: '80%' },
            { opacity: 0.6, size: size / 2.5, color: color, spread: '100%' },
            { opacity: 0.2, size, color: 'rgba(255,255,255,0.4)', spread: '70%', blend: 'soft-light' as const },
        ];

        const updateLayers = (x: number, y: number, op: number) => {
            layers.forEach((layer, i) => {
                if (!layer) return;
                const config = layerConfigs[i];
                if (!config) return;
                layer.style.opacity = (op * config.opacity).toString();
                layer.style.background = `radial-gradient(${config.size}px circle at ${x}px ${y}px, ${config.color}, transparent ${config.spread})`;
                if (config.blend) {
                    layer.style.mixBlendMode = config.blend;
                }
            });
        };

        const onMouseMove = (e: MouseEvent) => {
            const rect = container.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            updateLayers(x, y, 1);
        };

        const onMouseLeave = () => {
            updateLayers(0, 0, 0);
        };

        container.addEventListener('mousemove', onMouseMove);
        container.addEventListener('mouseleave', onMouseLeave);
        updateLayers(0, 0, 0);

        return () => {
            container.removeEventListener('mousemove', onMouseMove);
            container.removeEventListener('mouseleave', onMouseLeave);
        };
    }, [size, color, interactive]);

    return (
        <div
            ref={divRef}
            className={`relative overflow-hidden group/spotlight ${className}`}
        >
            {/* Ambient Auto-Moving Glows */}
            <motion.div
                animate={{
                    x: [0, 100, -50, 0],
                    y: [0, -50, 100, 0],
                }}
                transition={{
                    duration: 15,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
                className="absolute inset-0 opacity-20 pointer-events-none"
                style={{
                    background: `radial-gradient(${size}px circle at 50% 50%, ${color}, transparent 80%)`
                }}
            />

            <div ref={el => el && (layersRef.current[0] = el)} className="spotlight-layer absolute inset-0 rounded-[inherit] transition-opacity duration-1000 pointer-events-none opacity-0" />
            <div ref={el => el && (layersRef.current[1] = el)} className="spotlight-layer absolute inset-0 rounded-[inherit] transition-opacity duration-500 pointer-events-none opacity-0" />
            <div ref={el => el && (layersRef.current[2] = el)} className="spotlight-layer absolute inset-0 rounded-[inherit] transition-opacity duration-700 pointer-events-none opacity-0" />

            <div className="relative z-10">{children}</div>
        </div>
    );
}

export function SpotlightGrid({ children, className = "", interactive = true }: { children: React.ReactNode; className?: string; interactive?: boolean }) {
    return (
        <Spotlight
            className={className}
            size={800}
            color="rgba(212, 175, 55, 0.08)"
            interactive={interactive}
        >
            {children}
        </Spotlight>
    );
}
