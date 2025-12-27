import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface StatCardProps {
    title: string;
    value: string | number;
    change?: number;
    changeLabel?: string;
    icon?: React.ReactNode;
    color?: 'blue' | 'green' | 'purple' | 'orange' | 'red';
    loading?: boolean;
}

export function StatCard({
    title,
    value,
    change,
    changeLabel = 'vs last month',
    icon,
    color = 'blue',
    loading = false,
}: StatCardProps) {

    const getTrendIcon = () => {
        if (change === undefined || change === 0) return <Minus className="w-4 h-4" />;
        return change > 0 ? (
            <TrendingUp className="w-4 h-4" />
        ) : (
            <TrendingDown className="w-4 h-4" />
        );
    };

    const getTrendColor = () => {
        if (change === undefined || change === 0) return 'text-gray-500';
        return change > 0 ? 'text-green-600' : 'text-red-600';
    };

    if (loading) {
        return (
            <div className="card-glass p-8 animate-pulse border-white/5">
                <div className="flex items-center justify-between mb-8">
                    <div className="h-4 bg-white/5 rounded w-24"></div>
                    <div className="w-12 h-12 bg-white/5 rounded-2xl"></div>
                </div>
                <div className="h-10 bg-white/5 rounded w-32 mb-4"></div>
                <div className="h-3 bg-white/5 rounded w-20"></div>
            </div>
        );
    }

    const colorGlows = {
        blue: 'group-hover:bg-blue-500/10',
        green: 'group-hover:bg-tv-green/10',
        purple: 'group-hover:bg-purple-500/10',
        orange: 'group-hover:bg-orange-500/10',
        red: 'group-hover:bg-red-500/10',
    };

    const iconColors = {
        blue: 'text-blue-400 bg-blue-400/10 border-blue-400/20',
        green: 'text-tv-green bg-tv-green/10 border-tv-green/20',
        purple: 'text-purple-400 bg-purple-400/10 border-purple-400/20',
        orange: 'text-orange-400 bg-orange-400/10 border-orange-400/20',
        red: 'text-red-400 bg-red-400/10 border-red-400/20',
    };

    return (
        <div className="card-glass p-8 group relative overflow-hidden transition-all duration-700 hover:shadow-[0_0_50px_rgba(255,255,255,0.05)]">
            {/* Ambient Background Glow */}
            <div className={`absolute -right-12 -bottom-12 w-64 h-64 rounded-full blur-3xl pointer-events-none transition-all duration-1000 opacity-0 group-hover:opacity-100 ${colorGlows[color]}`}></div>

            <div className="relative z-10">
                <div className="flex items-center justify-between mb-8">
                    <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 group-hover:text-white transition-colors duration-500">
                        {title}
                    </h3>
                    {icon && (
                        <div className={`w-12 h-12 rounded-2xl border flex items-center justify-center transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 ${iconColors[color]}`}>
                            {icon}
                        </div>
                    )}
                </div>

                <div className="mb-4">
                    <p className="text-4xl font-display font-black text-white italic uppercase tracking-tighter transition-all duration-500 group-hover:translate-x-1">
                        {value}
                    </p>
                </div>

                {change !== undefined && (
                    <div className={`flex items-center gap-2 text-[10px] font-black uppercase tracking-widest ${getTrendColor()}`}>
                        <div className={`p-1 rounded-md bg-current/10 flex items-center justify-center`}>
                            {getTrendIcon()}
                        </div>
                        <span className="group-hover:translate-x-0.5 transition-transform duration-500">
                            {Math.abs(change)}% {changeLabel}
                        </span>
                    </div>
                )}
            </div>
        </div>
    );
}

interface StatsGridProps {
    stats: StatCardProps[];
    columns?: 2 | 3 | 4;
    loading?: boolean;
}

export function StatsGrid({ stats, columns = 4, loading = false }: StatsGridProps) {
    const gridCols = {
        2: 'grid-cols-1 md:grid-cols-2',
        3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
        4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4',
    };

    return (
        <div className={`grid ${gridCols[columns]} gap-6`}>
            {loading
                ? Array.from({ length: columns }).map((_, i) => (
                    <StatCard key={i} title="" value="" loading />
                ))
                : stats.map((stat, index) => <StatCard key={index} {...stat} />)}
        </div>
    );
}
