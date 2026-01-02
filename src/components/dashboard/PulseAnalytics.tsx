import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { BarChart3, TrendingUp, Target, Zap, ArrowUpRight, Sparkles, Activity, PieChart } from 'lucide-react';
import { analytics } from '../../services/analyticsService';
import { analyticsAI, AnalyticsInsight } from '../../lib/ai/analyticsAI';
import { Spotlight } from '../Spotlight';
import { logger } from '../../lib/logger';

import { LucideIcon } from 'lucide-react';

interface Stats {
    totalViews: number;
    searches: number;
    engagements: number;
    [key: string]: number;
}

interface MetricCardProps {
    label: string;
    value: number | string;
    icon: LucideIcon;
    detail: string;
    color: string;
}

export function PulseAnalytics() {
    const [loading, setLoading] = useState(true);
    const [stats, setStats] = useState<Stats | null>(null);
    const [insights, setInsights] = useState<AnalyticsInsight[]>([]);
    const [isSyncing, setIsSyncing] = useState(false);

    const fetchAndAnalyze = async (silent = false) => {
        if (!silent) setLoading(true);
        else setIsSyncing(true);

        try {
            const data = await analytics.getUserStats();
            setStats(data as Stats);

            if (data) {
                const aiInsights = await analyticsAI.generateInsights(data);
                setInsights(aiInsights);
            }
        } catch (error) {
            logger.error('Failed to load Pulse analytics', error, 'PulseAnalytics');
        } finally {
            setLoading(false);
            setIsSyncing(false);
        }
    };

    useEffect(() => {
        fetchAndAnalyze();
    }, []);

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[400px] space-y-8">
                <div className="relative">
                    <div className="w-20 h-20 border-2 border-brand-gold/10 border-t-brand-gold rounded-full animate-spin" />
                    <Sparkles className="w-6 h-6 text-brand-gold absolute inset-0 m-auto animate-pulse" />
                </div>
                <div className="text-center">
                    <p className="text-white font-black uppercase tracking-[0.4em] text-[10px] mb-2">Neural Link Active</p>
                    <p className="text-gray-500 text-[10px] font-bold uppercase tracking-widest animate-pulse">Synchronizing Global Grid...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-12 animate-in fade-in duration-1000">
            {/* Header Section */}
            <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-8">
                <div className="space-y-4">
                    <div className="flex items-center gap-3">
                        <div className="p-2.5 bg-brand-gold/10 rounded-xl border border-brand-gold/20">
                            <Activity className={`w-5 h-5 text-brand-gold ${isSyncing ? 'animate-bounce' : ''}`} />
                        </div>
                        <span className="text-[10px] font-black text-brand-gold uppercase tracking-[0.4em] italic drop-shadow-[0_0_10px_rgba(212,175,55,0.3)]">Performance Intelligence</span>
                    </div>
                    <h2 className="text-5xl md:text-7xl font-black text-white tracking-tighter uppercase italic leading-[0.85]">Pulse <br /><span className="text-brand-gold">Analytics</span></h2>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                    <button
                        onClick={() => fetchAndAnalyze(true)}
                        disabled={isSyncing}
                        className="px-8 py-4 bg-white/5 border border-white/10 rounded-2xl hover:bg-brand-gold hover:text-black transition-all group flex items-center gap-3 active:scale-95 disabled:opacity-50"
                    >
                        <TrendingUp className={`w-4 h-4 ${isSyncing ? 'animate-spin' : 'group-hover:rotate-45 transition-transform'}`} />
                        <span className="text-[10px] font-black uppercase tracking-widest">Re-Sync Node</span>
                    </button>

                    <div className="flex items-center gap-4 bg-zinc-900/80 backdrop-blur-2xl border border-white/10 p-5 rounded-3xl shadow-2xl">
                        <div className="text-right">
                            <p className="text-[8px] font-black text-gray-600 uppercase tracking-widest mb-1">Grid Reputation</p>
                            <div className="flex items-center gap-2">
                                <div className="h-1.5 w-16 bg-white/10 rounded-full overflow-hidden">
                                    <div className="h-full bg-tv-green w-[88%] shadow-[0_0_10px_rgba(34,197,94,0.5)]" />
                                </div>
                                <span className="text-sm font-black text-white italic">Elite Tier 1</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <MetricCard
                    label="Profile Visibility"
                    value={stats?.totalViews || 128}
                    icon={PieChart}
                    detail="+14% this month"
                    color="brand-gold"
                />
                <MetricCard
                    label="Search Impulses"
                    value={stats?.searches || 42}
                    icon={Target}
                    detail="Highly targeted"
                    color="electric-blue"
                />
                <MetricCard
                    label="Engagement Conversion"
                    value={stats?.engagements || 12}
                    icon={Zap}
                    detail="Elite ratio"
                    color="tv-green"
                />
            </div>

            {/* AI Insights Engine */}
            <div className="relative">
                <div className="flex items-center gap-3 mb-8">
                    <Sparkles className="w-5 h-5 text-brand-gold animate-pulse" />
                    <h3 className="text-xl font-black text-white uppercase tracking-widest italic">AI Success Protocols</h3>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {insights.map((insight, idx) => (
                        <InsightCard key={idx} insight={insight} index={idx} />
                    ))}
                </div>
            </div>

            {/* Visualizer Simulation */}
            <div className="bg-zinc-900/40 backdrop-blur-xl border border-white/5 rounded-[2.5rem] p-10 relative overflow-hidden group">
                <Spotlight className="absolute inset-0 pointer-events-none opacity-50" size={600} color="rgba(212, 175, 55, 0.05)">
                    <div />
                </Spotlight>
                <div className="relative z-10">
                    <div className="flex items-center justify-between mb-12">
                        <div>
                            <h4 className="text-lg font-black text-white uppercase italic tracking-wider">Trend Trajectory</h4>
                            <p className="text-xs text-gray-500 font-medium">Predictive engagement mapping for the next 30 cycles.</p>
                        </div>
                        <BarChart3 className="w-6 h-6 text-brand-gold opacity-50" />
                    </div>

                    <div className="h-48 flex items-end gap-2">
                        {[40, 65, 45, 80, 55, 90, 70, 85, 60, 95, 80, 100].map((h, i) => (
                            <motion.div
                                key={i}
                                initial={{ height: 0 }}
                                animate={{ height: `${h}%` }}
                                transition={{ delay: i * 0.05, duration: 1, ease: "circOut" }}
                                className={`flex-1 rounded-t-lg bg-gradient-to-t ${i === 11 ? 'from-brand-gold to-white shadow-[0_0_20px_rgba(212,175,55,0.4)]' : 'from-brand-gold/20 to-brand-gold/60 opacity-30 group-hover:opacity-60 transition-opacity'}`}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

function MetricCard({ label, value, icon: Icon, detail, color }: MetricCardProps) {
    return (
        <div className="bg-zinc-900/40 backdrop-blur-xl border border-white/5 p-8 rounded-[2.5rem] group hover:border-brand-gold/30 transition-all duration-500 relative overflow-hidden">
            <div className="relative z-10">
                <div className="flex items-start justify-between mb-8">
                    <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest group-hover:text-brand-gold transition-colors">{label}</span>
                    <div className="p-3 bg-white/5 rounded-xl border border-white/5 group-hover:bg-brand-gold group-hover:text-black transition-all">
                        <Icon className="w-5 h-5" />
                    </div>
                </div>
                <div className="flex items-end justify-between">
                    <span className="text-5xl font-black text-white tracking-tighter italic">{value}</span>
                    <span className="text-[9px] font-black text-brand-gold uppercase tracking-widest border-b border-brand-gold/20 pb-1">{detail}</span>
                </div>
            </div>
            <div className={`absolute -bottom-10 -right-10 w-32 h-32 bg-${color}/5 blur-[40px] rounded-full group-hover:bg-${color}/10 transition-all`} />
        </div>
    );
}

function InsightCard({ insight, index }: { insight: AnalyticsInsight, index: number }) {
    const isHigh = insight.impact === 'high';

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`p-8 rounded-[2.5rem] border ${isHigh ? 'bg-brand-gold/5 border-brand-gold/20' : 'bg-zinc-900/40 border-white/5'} flex gap-6 group hover:translate-y-[-4px] transition-all duration-500`}
        >
            <div className={`w-14 h-14 shrink-0 rounded-2xl flex items-center justify-center border ${isHigh ? 'bg-brand-gold text-black border-brand-gold' : 'bg-zinc-950 text-gray-600 border-white/5'}`}>
                {insight.type === 'success_prediction' && <TrendingUp className="w-6 h-6" />}
                {insight.type === 'recommendation' && <Target className="w-6 h-6" />}
                {insight.type === 'trend' && <PieChart className="w-6 h-6" />}
            </div>

            <div className="space-y-3">
                <div className="flex items-center gap-3">
                    <h4 className="font-black text-white text-lg tracking-tight italic uppercase">{insight.title}</h4>
                    {insight.score && (
                        <span className="px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-[9px] font-bold text-brand-gold uppercase tracking-widest">
                            {insight.score}% Match
                        </span>
                    )}
                </div>
                <p className="text-gray-400 text-sm font-medium leading-relaxed">{insight.description}</p>
                <div className="flex items-center gap-2 pt-2">
                    <div className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border ${insight.impact === 'high' ? 'bg-tv-green/10 text-tv-green border-tv-green/20' :
                        insight.impact === 'medium' ? 'bg-brand-gold/10 text-brand-gold border-brand-gold/20' :
                            'bg-gray-500/10 text-gray-500 border-gray-500/20'
                        }`}>
                        {insight.impact} Impact
                    </div>
                    {isHigh && (
                        <span className="text-[9px] font-black text-white/40 uppercase tracking-widest italic flex items-center gap-1">
                            Recommended Action <ArrowUpRight className="w-3 h-3" />
                        </span>
                    )}
                </div>
            </div>
        </motion.div>
    );
}
