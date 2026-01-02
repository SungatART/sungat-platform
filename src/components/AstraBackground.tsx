import { useMemo } from 'react';
import { motion } from 'framer-motion';

export function AstraBackground() {
    const stars = useMemo(() => {
        return Array.from({ length: 50 }).map((_, i) => ({
            id: i,
            size: Math.random() * 2 + 1,
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            duration: Math.random() * 3 + 2,
            delay: Math.random() * 5,
        }));
    }, []);

    return (
        <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-void">
            {/* Deep Space Gradient */}
            <div className="absolute inset-0 bg-gradient-to-b from-void via-cinema to-off-stage" />

            {/* Nebula Gloom */}
            <div className="absolute inset-0 opacity-30">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-brand-gold/5 blur-[120px] rounded-full animate-subtle-drift" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-white/5 blur-[150px] rounded-full animate-subtle-drift" style={{ animationDirection: 'reverse' }} />
            </div>

            {/* Star Field */}
            <div className="absolute inset-0">
                {stars.map((star) => (
                    <motion.div
                        key={star.id}
                        initial={{ opacity: 0.1, scale: 0.8 }}
                        animate={{
                            opacity: [0.1, 0.8, 0.1],
                            scale: [0.8, 1.2, 0.8],
                        }}
                        transition={{
                            duration: star.duration,
                            repeat: Infinity,
                            delay: star.delay,
                            ease: "easeInOut"
                        }}
                        className="absolute rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.8)]"
                        style={{
                            width: star.size,
                            height: star.size,
                            top: star.top,
                            left: star.left,
                        }}
                    />
                ))}
            </div>

            {/* Atmospheric Grain Overlay */}
            <div className="absolute inset-0 opacity-[0.03] mix-blend-overlay pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
        </div>
    );
}
