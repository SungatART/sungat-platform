import { useRef, useLayoutEffect } from 'react';

interface BorderBeamProps {
    className?: string;
    size?: number;
    duration?: number;
    borderWidth?: number;
    colorFrom?: string;
    colorTo?: string;
    delay?: number;
}

/**
 * A premium border beam effect that circulates around a container.
 * Best used on glass cards or search bars for a high-end feel.
 */
export function BorderBeam({
    className = "",
    size = 200,
    duration = 15,
    borderWidth = 1.5,
    colorFrom = "#3b82f6", // electric-blue
    colorTo = "#8b5cf6",   // talent-purple
    delay = 0,
}: BorderBeamProps) {
    const beamRef = useRef<HTMLDivElement>(null);

    useLayoutEffect(() => {
        if (!beamRef.current) return;
        const el = beamRef.current;
        el.style.setProperty("--size", size.toString());
        el.style.setProperty("--duration", duration.toString());
        el.style.setProperty("--border-width", borderWidth.toString());
        el.style.setProperty("--color-from", colorFrom);
        el.style.setProperty("--color-to", colorTo);
        el.style.setProperty("--delay", delay.toString());
    }, [size, duration, borderWidth, colorFrom, colorTo, delay]);

    return (
        <div
            ref={beamRef}
            className={`pointer-events-none absolute inset-0 rounded-[inherit] [border:calc(var(--border-width)*1px)_solid_transparent] 
      ![mask-clip:padding-box,border-box] 
      ![mask-composite:intersect] 
      [mask-image:linear-gradient(transparent,transparent),linear-gradient(white,white)]
      after:absolute after:aspect-square after:w-[calc(var(--size)*1px)] 
      after:animate-border-beam after:[animation-delay:calc(var(--delay)*1s)] 
      after:[background:linear-gradient(to_left,var(--color-from),var(--color-to),transparent)] 
      after:[offset-anchor:calc(var(--size)*50%)_50%] 
      after:[offset-path:rect(0_auto_auto_0_round_calc(var(--size)*1px))]
      ${className}`}
        />
    );
}
