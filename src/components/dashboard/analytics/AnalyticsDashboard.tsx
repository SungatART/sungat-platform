import { useMemo } from 'react';
import { TrendingUp, TrendingDown, Users, Briefcase, Calendar, MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { Skeleton } from '../../Skeleton';
import type { Application } from '../../ApplicationTracker';
import type { CastingCall } from '../../CastingCallBoard';
import type { CalendarEvent } from '../../Calendar';

interface AnalyticsDashboardProps {
    applications: Application[];
    castingCalls: CastingCall[];
    events: CalendarEvent[];
    userType: 'talent' | 'producer';
    isLoading?: boolean;
}

interface Stat {
    label: string;
    value: number;
    change: number;
    icon: typeof TrendingUp;
    color: string;
}

export function AnalyticsDashboard({
    applications,
    castingCalls,
    events,
    userType,
    isLoading = false
}: AnalyticsDashboardProps) {

    const stats = useMemo<Stat[]>(() => {
        if (userType === 'talent') {
            const activeApps = applications.filter(a =>
                a.status === 'reviewing' || a.status === 'shortlisted'
            ).length;

            const successRate = applications.length > 0
                ? Math.round((applications.filter(a => a.status === 'accepted').length / applications.length) * 100)
                : 0;

            return [
                {
                    label: 'Active Applications',
                    value: activeApps,
                    change: 12,
                    icon: Briefcase,
                    color: 'text-blue-600',
                },
                {
                    label: 'Success Rate',
                    value: successRate,
                    change: 5,
                    icon: TrendingUp,
                    color: 'text-green-600',
                },
                {
                    label: 'Upcoming Events',
                    value: events.length,
                    change: -3,
                    icon: Calendar,
                    color: 'text-purple-600',
                },
                {
                    label: 'Open Opportunities',
                    value: castingCalls.filter(c => c.status === 'open').length,
                    change: 8,
                    icon: Users,
                    color: 'text-brand-gold',
                },
            ];
        } else {
            // Producer stats
            const activeCallsCount = castingCalls.filter(c => c.status === 'open').length;
            const totalApplicants = castingCalls.reduce((sum, call) => sum + (call.applicantsCount || 0), 0);

            return [
                {
                    label: 'Active Casting Calls',
                    value: activeCallsCount,
                    change: 15,
                    icon: Briefcase,
                    color: 'text-blue-600',
                },
                {
                    label: 'Total Applicants',
                    value: totalApplicants,
                    change: 23,
                    icon: Users,
                    color: 'text-green-600',
                },
                {
                    label: 'Scheduled Auditions',
                    value: events.filter(e => e.type === 'audition').length,
                    change: 7,
                    icon: Calendar,
                    color: 'text-purple-600',
                },
                {
                    label: 'Pending Reviews',
                    value: applications.filter(a => a.status === 'reviewing').length,
                    change: -5,
                    icon: MessageCircle,
                    color: 'text-orange-600',
                },
            ];
        }
    }, [applications, castingCalls, events, userType]);

    // Calculate application trends (mock data for visualization)
    const applicationTrend = useMemo(() => {
        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
        return months.map((month) => ({
            month,
            applications: Math.floor(Math.random() * 20) + 10,
            accepted: Math.floor(Math.random() * 8) + 2,
        }));
    }, []);

    return (
        <div className="space-y-8">
            {isLoading ? (
                // Loading Skeleton State
                <div className="space-y-8 animate-pulse">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[1, 2, 3, 4].map(i => (
                            <div key={i} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm h-32">
                                <Skeleton className="h-8 w-8 rounded-xl bg-gray-100 mb-4" />
                                <Skeleton className="h-8 w-16 bg-gray-100 mb-2" />
                                <Skeleton className="h-4 w-24 bg-gray-100" />
                            </div>
                        ))}
                    </div>
                    <div className="bg-white rounded-2xl p-8 border border-gray-100 h-96">
                        <Skeleton className="h-8 w-48 bg-gray-100 mb-4" />
                        <Skeleton className="h-4 w-64 bg-gray-100 mb-8" />
                        <div className="space-y-4">
                            {[1, 2, 3, 4, 5].map(i => (
                                <Skeleton key={i} className="h-8 w-full bg-gray-100 rounded-lg" />
                            ))}
                        </div>
                    </div>
                </div>
            ) : (
                <>
                    {/* Stats Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {stats.map((stat, index) => {
                            const Icon = stat.icon;
                            const isPositive = stat.change >= 0;

                            return (
                                <motion.div
                                    key={stat.label}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                    className="bg-white rounded-2xl p-5 sm:p-6 border border-gray-200 hover:shadow-lg transition-shadow"
                                >
                                    <div className="flex items-start justify-between mb-4">
                                        <div className={`p-3 rounded-xl bg-gray-50 ${stat.color}`}>
                                            <Icon className="w-6 h-6" />
                                        </div>
                                        <div className={`flex items-center gap-1 text-xs font-bold ${isPositive ? 'text-green-600' : 'text-red-600'
                                            }`}>
                                            {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                                            {Math.abs(stat.change)}%
                                        </div>
                                    </div>
                                    <div className="space-y-1">
                                        <div className="text-3xl font-black text-gray-900">
                                            {stat.value}
                                            {stat.label === 'Success Rate' && '%'}
                                        </div>
                                        <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                                            {stat.label}
                                        </div>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>

                    {/* Simple Bar Chart Visualization */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="bg-white rounded-2xl p-5 sm:p-8 border border-gray-200"
                    >
                        <div className="mb-6 sm:mb-8">
                            <h3 className="text-lg sm:text-xl font-black text-gray-900 mb-2">
                                {userType === 'talent' ? 'Application Activity' : 'Applicant Trends'}
                            </h3>
                            <p className="text-xs sm:text-sm text-gray-500">
                                Monthly overview of your {userType === 'talent' ? 'applications' : 'received applications'}
                            </p>
                        </div>

                        {/* Simple CSS-based Bar Chart */}
                        <div className="space-y-4">
                            {applicationTrend.map((data, index) => {
                                const maxValue = Math.max(...applicationTrend.map(d => d.applications));
                                const percentage = (data.applications / maxValue) * 100;
                                const acceptedPercentage = (data.accepted / data.applications) * 100;

                                return (
                                    <motion.div
                                        key={data.month}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: 0.5 + index * 0.1 }}
                                        className="space-y-2"
                                    >
                                        <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs sm:text-sm gap-1 sm:gap-0">
                                            <div className="flex items-center w-full sm:w-auto">
                                                <span className="font-bold text-gray-700 w-8 sm:w-12">{data.month}</span>
                                                <div className="flex-1 mx-2 sm:mx-4 h-6 sm:h-8 bg-gray-100 rounded-lg overflow-hidden relative min-w-[100px]">
                                                    <motion.div
                                                        initial={{ width: 0 }}
                                                        animate={{ width: `${percentage}%` }}
                                                        transition={{ duration: 0.8, delay: 0.5 + index * 0.1 }}
                                                        className="h-full bg-gradient-to-r from-brand-gold to-yellow-500 rounded-lg relative"
                                                    >
                                                        <motion.div
                                                            initial={{ width: 0 }}
                                                            animate={{ width: `${acceptedPercentage}%` }}
                                                            transition={{ duration: 0.8, delay: 0.7 + index * 0.1 }}
                                                            className="h-full bg-green-500 rounded-lg"
                                                        />
                                                    </motion.div>
                                                </div>
                                            </div>
                                            <div className="flex gap-3 sm:gap-4 text-[10px] sm:text-xs font-bold justify-end w-full sm:w-auto pl-10 sm:pl-0">
                                                <span className="text-gray-600 whitespace-nowrap">{data.applications} total</span>
                                                <span className="text-green-600 whitespace-nowrap">{data.accepted} accepted</span>
                                            </div>
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </div>

                        {/* Legend */}
                        <div className="mt-8 flex items-center gap-6 text-xs font-semibold">
                            <div className="flex items-center gap-2">
                                <div className="w-4 h-4 rounded bg-brand-gold" />
                                <span className="text-gray-600">Total Applications</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-4 h-4 rounded bg-green-500" />
                                <span className="text-gray-600">Accepted</span>
                            </div>
                        </div>
                    </motion.div>

                    {/* Performance Insights */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 }}
                        className="bg-gradient-to-br from-brand-gold/10 to-yellow-500/10 rounded-2xl p-8 border border-brand-gold/20"
                    >
                        <h3 className="text-lg font-black text-gray-900 mb-4 flex items-center gap-2">
                            <TrendingUp className="w-5 h-5 text-brand-gold" />
                            Performance Insights
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <div className="text-sm font-semibold text-gray-600">
                                    {userType === 'talent' ? 'Most Active Month' : 'Peak Application Period'}
                                </div>
                                <div className="text-2xl font-black text-gray-900">
                                    {applicationTrend.reduce((max, curr) =>
                                        curr.applications > max.applications ? curr : max
                                    ).month}
                                </div>
                            </div>
                            <div className="space-y-2">
                                <div className="text-sm font-semibold text-gray-600">
                                    Average Response Time
                                </div>
                                <div className="text-2xl font-black text-gray-900">
                                    3.5 days
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </div>
    );
}
