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
    const colorClasses = {
        blue: 'bg-blue-50 text-blue-600 border-blue-200',
        green: 'bg-green-50 text-green-600 border-green-200',
        purple: 'bg-purple-50 text-purple-600 border-purple-200',
        orange: 'bg-orange-50 text-orange-600 border-orange-200',
        red: 'bg-red-50 text-red-600 border-red-200',
    };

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
            <div className="bg-white p-6 rounded-2xl border-2 border-gray-200 animate-pulse">
                <div className="flex items-center justify-between mb-4">
                    <div className="h-4 bg-gray-200 rounded w-24"></div>
                    <div className="w-10 h-10 bg-gray-200 rounded-lg"></div>
                </div>
                <div className="h-8 bg-gray-200 rounded w-32 mb-2"></div>
                <div className="h-3 bg-gray-200 rounded w-20"></div>
            </div>
        );
    }

    return (
        <div className="bg-white p-6 rounded-2xl border-2 border-gray-200 hover:border-black hover:shadow-lg transition-all duration-300 group hover:-translate-y-1">
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-bold text-gray-600 uppercase tracking-wider group-hover:text-black transition-colors">
                    {title}
                </h3>
                {icon && (
                    <div className={`p-2 rounded-lg border-2 ${colorClasses[color]} transition-all group-hover:scale-110`}>
                        {icon}
                    </div>
                )}
            </div>

            <div className="mb-2">
                <p className="text-3xl font-black text-gray-900">{value}</p>
            </div>

            {change !== undefined && (
                <div className={`flex items-center gap-1 text-sm font-bold ${getTrendColor()}`}>
                    {getTrendIcon()}
                    <span>
                        {Math.abs(change)}% {changeLabel}
                    </span>
                </div>
            )}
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
