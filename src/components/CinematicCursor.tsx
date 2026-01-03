import { useEffect, useRef, useState } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';
import { useLocation } from 'react-router-dom';

export const CinematicCursor = () => {
    const cursorRef = useRef<HTMLDivElement>(null);
    const [isHovering, setIsHovering] = useState(false);
    const [isVisible, setIsVisible] = useState(false);

    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    // Smooth spring physics for the "lag" effect
    const springConfig = { damping: 25, stiffness: 150, mass: 0.5 };
    const cursorX = useSpring(mouseX, springConfig);
    const cursorY = useSpring(mouseY, springConfig);

    useEffect(() => {
        const moveCursor = (e: MouseEvent) => {
            mouseX.set(e.clientX - 16); // Center offset (32px / 2)
            mouseY.set(e.clientY - 16);
            if (!isVisible) setIsVisible(true);
        };

        const handleMouseEnter = () => setIsHovering(true);
        const handleMouseLeave = () => setIsHovering(false);

        // Add event listeners for hoverable elements
        const addHoverListeners = () => {
            const hoverables = document.querySelectorAll('button, a, input, [role="button"], .hover-trigger');
            hoverables.forEach((el) => {
                el.addEventListener('mouseenter', handleMouseEnter);
                el.addEventListener('mouseleave', handleMouseLeave);
            });
            return () => {
                hoverables.forEach((el) => {
                    el.removeEventListener('mouseenter', handleMouseEnter);
                    el.removeEventListener('mouseleave', handleMouseLeave);
                });
            };
        };

        window.addEventListener('mousemove', moveCursor);
        // Initial listener attach
        let cleanupListeners = addHoverListeners();

        // Re-attach listeners on DOM changes (simple observer or just interval/route change)
        const observer = new MutationObserver(() => {
            cleanupListeners();
            cleanupListeners = addHoverListeners();
        });
        observer.observe(document.body, { childList: true, subtree: true });

        return () => {
            window.removeEventListener('mousemove', moveCursor);
            cleanupListeners();
            observer.disconnect();
        };
    }, [mouseX, mouseY, isVisible]);

    // Hide default cursor
    useEffect(() => {
        document.documentElement.style.cursor = 'none';
        return () => {
            document.documentElement.style.cursor = 'auto';
        };
    }, []);

    if (!isVisible) return null;

    return (
        <>
            {/* Main Cursor Dot - Immediate Follow */}
            <motion.div
                className="fixed top-0 left-0 w-2 h-2 bg-brand-gold rounded-full pointer-events-none z-[9999] mix-blend-difference"
                style={{
                    x: mouseX,
                    y: mouseY,
                    translateX: 12, // Re-center the small dot
                    translateY: 12,
                }}
            />

            {/* Lagging Ring - Smooth Physics */}
            <motion.div
                ref={cursorRef}
                className="fixed top-0 left-0 w-8 h-8 border border-brand-gold rounded-full pointer-events-none z-[9998] mix-blend-difference"
                style={{
                    x: cursorX,
                    y: cursorY,
                }}
                animate={{
                    scale: isHovering ? 2.5 : 1,
                    opacity: 1,
                    backgroundColor: isHovering ? 'rgba(212, 175, 55, 0.1)' : 'transparent',
                    borderWidth: isHovering ? '1px' : '1.5px',
                }}
                transition={{
                    scale: { duration: 0.2 },
                    opacity: { duration: 0.2 },
                }}
            >
                {isHovering && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="absolute inset-0 bg-brand-gold blur-lg opacity-20"
                    />
                )}
            </motion.div>
        </>
    );
};
