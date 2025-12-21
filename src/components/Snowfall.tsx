import React, { useEffect, useState } from 'react';

interface Flake {
    id: number;
    x: number;
    y: number;
    size: number;
    speed: number;
    opacity: number;
}

export const Snowfall: React.FC = () => {
    const [flakes, setFlakes] = useState<Flake[]>([]);

    useEffect(() => {
        const flakeCount = 50;
        const initialFlakes: Flake[] = Array.from({ length: flakeCount }).map((_, i) => ({
            id: i,
            x: Math.random() * 100,
            y: Math.random() * 100,
            size: Math.random() * 3 + 2,
            speed: Math.random() * 0.5 + 0.2,
            opacity: Math.random() * 0.5 + 0.3,
        }));
        setFlakes(initialFlakes);

        const interval = setInterval(() => {
            setFlakes((prev) =>
                prev.map((flake) => ({
                    ...flake,
                    y: flake.y + flake.speed > 105 ? -5 : flake.y + flake.speed,
                    x: flake.x + Math.sin(flake.y / 10) * 0.1,
                }))
            );
        }, 30);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="fixed inset-0 pointer-events-none z-[9999] overflow-hidden">
            {flakes.map((flake) => (
                <div
                    key={flake.id}
                    className="absolute bg-white rounded-full blur-[1px]"
                    style={{
                        left: `${flake.x}%`,
                        top: `${flake.y}%`,
                        width: `${flake.size}px`,
                        height: `${flake.size}px`,
                        opacity: flake.opacity,
                        boxShadow: '0 0 5px rgba(255, 255, 255, 0.8)',
                    }}
                />
            ))}
        </div>
    );
};
