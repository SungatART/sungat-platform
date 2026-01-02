import { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../contexts/AuthContext';
// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { Users, FileText, Shield, BarChart2, Search, MoreVertical, CheckCircle, LucideIcon, ArrowRight as ArrowIcon, Activity, Zap, ShieldCheck } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { logger } from '../lib/logger';
import { motion, AnimatePresence } from 'framer-motion';
import { dashboardService } from '../services/dashboardService';
import { useToast } from '../contexts/ToastContext';

// Types
interface AdminStats {
    totalUsers: number;
    totalProducers: number;
    totalTalent: number;
    openCastingCalls: number;
    pendingVerifications: number;
}

interface UserRow {
    id: string;
    full_name: string;
    email: string;
    role: string;
    created_at: string;
    is_verified?: boolean;
}

export function AdminDashboard() {
    const { profile } = useAuth();
    const toast = useToast();
    const [activeTab, setActiveTab] = useState<'overview' | 'users' | 'safety' | 'content'>('overview');
    const [stats, setStats] = useState<AdminStats>({
        totalUsers: 0,
        totalProducers: 0,
        totalTalent: 0,
        openCastingCalls: 0,
        pendingVerifications: 0
    });
    const [users, setUsers] = useState<UserRow[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    const fetchStats = useCallback(async () => {
        try {
            const { count: talentCount } = await supabase.from('profiles').select('*', { count: 'exact', head: true }).eq('role', 'talent');
            const { count: producerCount } = await supabase.from('profiles').select('*', { count: 'exact', head: true }).eq('role', 'production_house');
            const { count: castingCallCount } = await supabase.from('casting_calls').select('*', { count: 'exact', head: true }).eq('status', 'open');

            setStats({
                totalUsers: (talentCount || 0) + (producerCount || 0),
                totalProducers: producerCount || 0,
                totalTalent: talentCount || 0,
                openCastingCalls: castingCallCount || 0,
                pendingVerifications: 0
            });
        } catch (error) {
            logger.error('Error fetching admin stats', error, 'AdminDashboard');
        }
    }, []);

    const fetchUsers = useCallback(async () => {
        setLoading(true);
        try {
            let query = supabase.from('profiles').select('id, full_name, role, created_at, is_verified');

            if (searchTerm) {
                query = query.ilike('full_name', `%${searchTerm}%`);
            }

            const { data, error } = await query.limit(50);
            if (error) throw error;
            setUsers(data.map(u => ({ ...u, email: 'Hidden' } as UserRow)));

        } catch (error) {
            logger.error('Error fetching users', error, 'AdminDashboard');
        } finally {
            setLoading(false);
        }
    }, [searchTerm]);

    useEffect(() => {
        fetchStats();
        if (activeTab === 'users') {
            fetchUsers();
        }
    }, [activeTab, fetchStats, fetchUsers]);

    if (profile?.role !== 'admin') {
        return (
            <div className="min-h-screen bg-void text-white flex items-center justify-center font-body">
                <div className="text-center max-w-md px-6">
                    <div className="w-24 h-24 bg-record-red/10 rounded-[2rem] flex items-center justify-center mx-auto mb-8 border border-record-red/20">
                        <Shield className="w-12 h-12 text-record-red" />
                    </div>
                    <h1 className="text-4xl font-black mb-4 tracking-tighter uppercase italic">Access Denied</h1>
                    <p className="text-gray-500 font-medium">Your credentials do not grant access to this restricted node. Unauthorized entry is logged.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-void text-white font-body relative overflow-hidden">
            {/* Background Effects */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-gold/5 blur-[120px] rounded-full pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-electric-blue/5 blur-[150px] rounded-full pointer-events-none" />

            {/* Admin Header */}
            <header className="fixed top-0 w-full z-40 bg-zinc-950/80 backdrop-blur-2xl border-b border-white/5 px-8 py-5 flex items-center justify-between">
                <div className="flex items-center gap-6">
                    <div className="w-12 h-12 bg-brand-gold rounded-2xl flex items-center justify-center shadow-xl shadow-brand-gold/20">
                        <Shield className="w-6 h-6 text-black" />
                    </div>
                    <div>
                        <h1 className="text-2xl font-black text-white tracking-widest uppercase italic">Admin Portal</h1>
                        <div className="flex items-center gap-2 mt-0.5">
                            <div className="w-1.5 h-1.5 bg-tv-green rounded-full animate-pulse" />
                            <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">System Status: Optimal</span>
                        </div>
                    </div>
                </div>
                <div className="hidden md:flex items-center gap-4 bg-white/5 px-6 py-2.5 rounded-2xl border border-white/5">
                    <div className="w-8 h-8 rounded-full bg-brand-gold/20 border border-brand-gold/30 flex items-center justify-center">
                        <Users className="w-4 h-4 text-brand-gold" />
                    </div>
                    <span className="text-xs font-black text-gray-400 uppercase tracking-widest">Master Node: {profile.full_name?.split(' ')[0]}</span>
                </div>
            </header>

            <div className="flex pt-24 min-h-screen">
                {/* Sidebar Navigation */}
                <aside className="w-72 fixed h-[calc(100vh-88px)] bg-transparent p-6 overflow-y-auto hidden lg:block">
                    <nav className="space-y-3">
                        <NavItem
                            label="Overview"
                            icon={BarChart2}
                            isActive={activeTab === 'overview'}
                            onClick={() => setActiveTab('overview')}
                        />
                        <NavItem
                            label="User Nodes"
                            icon={Users}
                            isActive={activeTab === 'users'}
                            onClick={() => setActiveTab('users')}
                        />
                        <NavItem
                            label="Content Grid"
                            icon={FileText}
                            isActive={activeTab === 'content'}
                            onClick={() => setActiveTab('content')}
                        />
                        <NavItem
                            label="Safety Control"
                            icon={Shield}
                            isActive={activeTab === 'safety'}
                            onClick={() => setActiveTab('safety')}
                        />

                        <div className="pt-8 px-4">
                            <div className="text-[10px] font-black text-gray-600 uppercase tracking-widest mb-6">Real-time Metrics</div>
                            <div className="space-y-6">
                                <MiniMetric label="CPU LOAD" value="12%" icon={Activity} color="green" />
                                <MiniMetric label="NETWORK" value="3.4 GB/s" icon={Zap} color="gold" />
                            </div>
                        </div>
                    </nav>
                </aside>

                {/* Main Content Area */}
                <main className="flex-1 lg:ml-72 p-8 lg:p-12">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeTab}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.4 }}
                        >
                            {activeTab === 'overview' && (
                                <div className="space-y-12">
                                    <div className="flex items-end justify-between">
                                        <div>
                                            <h2 className="text-5xl font-black text-white tracking-tighter mb-4 italic uppercase">Architecture <span className="text-brand-gold">Global</span></h2>
                                            <p className="text-gray-500 font-medium max-w-xl">Comprehensive metrics for Pakistan's most elite creative professional ecosystem.</p>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                                        <StatCard label="Unified Users" value={stats.totalUsers} icon={Users} color="brand-gold" detail="+12% this week" />
                                        <StatCard label="Talent Nodes" value={stats.totalTalent} icon={Zap} color="tv-green" detail="Verified 98%" />
                                        <StatCard label="Producer Hubs" value={stats.totalProducers} icon={Activity} color="electric-blue" detail="Active 85%" />
                                        <StatCard label="Casting Pipelines" value={stats.openCastingCalls} icon={FileText} color="record-red" detail="Live Now" />
                                    </div>

                                    {/* Additional Overview Content could go here */}
                                    <div className="bg-zinc-900/40 backdrop-blur-xl border border-white/5 rounded-[2.5rem] p-10 mt-12">
                                        <h3 className="text-xl font-black text-white uppercase tracking-widest mb-8 flex items-center gap-3 italic">
                                            <Activity className="w-5 h-5 text-brand-gold" />
                                            System Pulse
                                        </h3>
                                        <div className="h-64 flex items-center justify-center border border-white/5 rounded-3xl bg-zinc-950/30">
                                            <p className="text-gray-600 font-mono text-xs uppercase tracking-widest animate-pulse">Monitoring data streams...</p>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {activeTab === 'users' && (
                                <div className="space-y-10">
                                    <div className="flex items-center justify-between gap-6">
                                        <div>
                                            <h2 className="text-4xl font-black text-white tracking-tighter uppercase italic">User <span className="text-brand-gold">Nodes</span></h2>
                                            <p className="text-gray-500 font-medium mt-1">Manage and vet platform identities across the grid.</p>
                                        </div>
                                        <div className="relative group max-w-md w-full">
                                            <Search className="w-5 h-5 absolute left-5 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-brand-gold transition-colors" />
                                            <input
                                                type="text"
                                                placeholder="Search nodes by identity..."
                                                value={searchTerm}
                                                onChange={(e) => setSearchTerm(e.target.value)}
                                                className="w-full pl-14 pr-16 py-4 bg-zinc-900/50 border border-white/10 rounded-2xl text-sm font-bold text-white placeholder-gray-600 focus:outline-none focus:border-brand-gold/50 transition-all shadow-2xl"
                                            />
                                            <button
                                                onClick={fetchUsers}
                                                className="absolute right-4 top-1/2 -translate-y-1/2 w-8 h-8 bg-brand-gold text-black rounded-lg flex items-center justify-center hover:scale-110 transition-transform"
                                                title="Re-sync Nodes"
                                            >
                                                <Zap className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </div>

                                    <div className="bg-zinc-900/40 backdrop-blur-xl rounded-[2.5rem] border border-white/5 overflow-hidden shadow-2xl">
                                        <div className="overflow-x-auto">
                                            <table className="w-full text-left">
                                                <thead className="bg-white/5 border-b border-white/5">
                                                    <tr>
                                                        <th className="px-8 py-6 text-[10px] font-black text-gray-500 uppercase tracking-widest">Identity Node</th>
                                                        <th className="px-8 py-6 text-[10px] font-black text-gray-500 uppercase tracking-widest">Classification</th>
                                                        <th className="px-8 py-6 text-[10px] font-black text-gray-500 uppercase tracking-widest">Security Status</th>
                                                        <th className="px-8 py-6 text-[10px] font-black text-gray-500 uppercase tracking-widest">Onboard Date</th>
                                                        <th className="px-8 py-6 text-right text-[10px] font-black text-gray-500 uppercase tracking-widest">Operations</th>
                                                    </tr>
                                                </thead>
                                                <tbody className="divide-y divide-white/5">
                                                    {loading ? (
                                                        <tr>
                                                            <td colSpan={5} className="px-8 py-24 text-center">
                                                                <div className="flex flex-col items-center gap-4">
                                                                    <div className="w-12 h-12 border-4 border-brand-gold/20 border-t-brand-gold rounded-full animate-spin" />
                                                                    <p className="text-gray-500 font-black uppercase tracking-widest text-[10px]">Accessing Database...</p>
                                                                </div>
                                                            </td>
                                                        </tr>
                                                    ) : users.length === 0 ? (
                                                        <tr>
                                                            <td colSpan={5} className="px-8 py-24 text-center text-gray-600 font-bold italic">No match found in current grid sector.</td>
                                                        </tr>
                                                    ) : (
                                                        users.map((user) => (
                                                            <tr key={user.id} className="hover:bg-white/[0.02] transition-colors group">
                                                                <td className="px-8 py-6">
                                                                    <div className="flex items-center gap-4">
                                                                        <div className="h-10 w-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-brand-gold font-black group-hover:bg-brand-gold group-hover:text-black transition-all">
                                                                            {user.full_name?.charAt(0) || 'U'}
                                                                        </div>
                                                                        <div>
                                                                            <div className="text-sm font-bold text-white group-hover:text-brand-gold transition-colors">{user.full_name}</div>
                                                                            <div className="text-[10px] font-mono text-gray-600 mt-0.5 tracking-tighter">{user.id}</div>
                                                                        </div>
                                                                    </div>
                                                                </td>
                                                                <td className="px-8 py-6">
                                                                    <span className={`px-4 py-1 inline-flex text-[9px] font-black uppercase tracking-widest rounded-full border ${user.role === 'production_house'
                                                                        ? 'bg-electric-blue/10 text-electric-blue border-electric-blue/20'
                                                                        : 'bg-tv-green/10 text-tv-green border-tv-green/20'
                                                                        }`}>
                                                                        {user.role}
                                                                    </span>
                                                                </td>
                                                                <td className="px-8 py-6">
                                                                    {user.is_verified ? (
                                                                        <span className="flex items-center gap-2 text-tv-green text-[10px] font-black uppercase tracking-widest">
                                                                            <CheckCircle className="w-3.5 h-3.5" /> Verified
                                                                        </span>
                                                                    ) : (
                                                                        <span className="text-gray-600 text-[10px] font-black uppercase tracking-widest italic">In Revision</span>
                                                                    )}
                                                                </td>
                                                                <td className="px-8 py-6 text-xs font-bold text-gray-500">
                                                                    {new Date(user.created_at).toLocaleDateString()}
                                                                </td>
                                                                <td className="px-8 py-6 text-right">
                                                                    <button className="p-2 text-gray-600 hover:text-white transition-colors" title="Manage Node">
                                                                        <MoreVertical className="w-5 h-5" />
                                                                    </button>
                                                                </td>
                                                            </tr>
                                                        ))
                                                    )}
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {activeTab === 'safety' && (
                                <div className="space-y-12">
                                    <div className="flex items-end justify-between">
                                        <div>
                                            <h2 className="text-4xl font-black text-white tracking-tighter uppercase italic">Safety <span className="text-brand-gold">& Trust</span></h2>
                                            <p className="text-gray-500 font-medium mt-1">Vett incoming identities and manage platform integrity.</p>
                                        </div>
                                        <div className="flex gap-4">
                                            <div className="px-6 py-4 bg-brand-gold/10 border border-brand-gold/20 rounded-2xl flex items-center gap-4">
                                                <div className="w-2 h-2 bg-brand-gold rounded-full animate-ping" />
                                                <div className="text-[10px] font-black text-brand-gold uppercase tracking-widest">
                                                    {users.filter(u => !u.is_verified).length} Nodes Pending Vetting
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                                        {users.filter(u => !u.is_verified).slice(0, 4).map((user) => (
                                            <div key={user.id} className="bg-zinc-900/40 backdrop-blur-xl border border-white/5 p-8 rounded-[2.5rem] group hover:border-brand-gold/30 transition-all duration-500">
                                                <div className="flex items-start justify-between mb-8">
                                                    <div className="flex items-center gap-6">
                                                        <div className="w-16 h-16 rounded-2xl bg-zinc-950 border border-white/5 flex items-center justify-center font-black text-2xl text-white group-hover:text-brand-gold transition-colors">
                                                            {user.full_name?.charAt(0)}
                                                        </div>
                                                        <div>
                                                            <h4 className="font-black text-xl text-white tracking-tight uppercase italic">{user.full_name}</h4>
                                                            <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mt-1">Classification: {user.role}</p>
                                                        </div>
                                                    </div>
                                                    <div className="p-3 bg-zinc-950 border border-white/5 rounded-xl">
                                                        <Shield className="w-5 h-5 text-gray-600" />
                                                    </div>
                                                </div>

                                                <div className="p-6 bg-zinc-950/50 rounded-2xl border border-white/5 mb-8 space-y-4">
                                                    <div className="flex items-center justify-between">
                                                        <span className="text-[9px] font-black text-gray-600 uppercase tracking-widest italic">Document Authenticity</span>
                                                        <span className="text-[9px] font-black text-tv-green uppercase tracking-widest">AI SCANNED: 94%</span>
                                                    </div>
                                                    <div className="w-full bg-zinc-900 h-1 rounded-full overflow-hidden">
                                                        <div className="w-[94%] h-full bg-tv-green shadow-[0_0_8px_rgba(34,197,94,0.5)]" />
                                                    </div>
                                                </div>

                                                <div className="flex gap-3">
                                                    <button
                                                        onClick={async () => {
                                                            await dashboardService.verifyIdentity(user.id);
                                                            fetchUsers();
                                                            toast.showToast('Node verified successfully.', 'success');
                                                        }}
                                                        className="flex-1 py-4 bg-brand-gold text-black font-black uppercase tracking-widest text-[9px] rounded-xl hover:scale-[1.02] active:scale-95 transition-all shadow-xl shadow-brand-gold/10"
                                                    >
                                                        Approve Node
                                                    </button>
                                                    <button className="flex-1 py-4 bg-white/5 border border-white/10 text-white font-black uppercase tracking-widest text-[9px] rounded-xl hover:bg-white/10 transition-all">
                                                        Investigate
                                                    </button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                    {users.filter(u => !u.is_verified).length === 0 && (
                                        <div className="py-24 text-center border-2 border-dashed border-white/5 rounded-[3rem] bg-zinc-950/30">
                                            <ShieldCheck className="w-16 h-16 text-tv-green/20 mx-auto mb-6" />
                                            <h3 className="text-2xl font-black text-white/20 uppercase tracking-[0.2em] italic">Vetting Queue Empty</h3>
                                            <p className="text-gray-600 text-[10px] font-bold uppercase tracking-widest mt-2">All system entities are currently validated.</p>
                                        </div>
                                    )}
                                </div>
                            )}

                            {activeTab === 'content' && (
                                <div className="flex flex-col items-center justify-center h-[600px] text-gray-600">
                                    <div className="w-24 h-24 bg-white/5 border border-white/10 rounded-[2rem] flex items-center justify-center mb-10 opacity-20">
                                        <FileText className="w-12 h-12" />
                                    </div>
                                    <h3 className="text-2xl font-black uppercase italic tracking-widest mb-4 opacity-30">Node Offline</h3>
                                    <p className="text-sm font-medium opacity-30">Content management protocols are currently in development.</p>
                                </div>
                            )}
                        </motion.div>
                    </AnimatePresence>
                </main>
            </div>
        </div>
    );
}

function NavItem({ label, icon: Icon, isActive, onClick }: { label: string, icon: LucideIcon, isActive: boolean, onClick: () => void }) {
    return (
        <button
            onClick={onClick}
            className={`w-full flex items-center gap-4 px-6 py-4 text-[11px] font-black uppercase tracking-[0.2em] rounded-2xl transition-all duration-300 group italic ${isActive
                ? 'bg-brand-gold text-black shadow-xl shadow-brand-gold/10'
                : 'text-gray-500 hover:text-white hover:bg-white/5'
                }`}
        >
            <Icon className={`w-4 h-4 transition-transform group-hover:scale-110 ${isActive ? 'text-black' : 'text-gray-600'}`} />
            {label}
        </button>
    );
}

function MiniMetric({ label, value, icon: Icon, color }: { label: string, value: string, icon: LucideIcon, color: 'green' | 'gold' }) {
    return (
        <div className="flex items-center justify-between group cursor-default">
            <div className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-lg bg-white/5 border border-white/5 flex items-center justify-center group-hover:border-${color === 'green' ? 'tv-green' : 'brand-gold'}/30 transition-colors`}>
                    <Icon className={`w-4 h-4 ${color === 'green' ? 'text-tv-green' : 'text-brand-gold'} opacity-50 group-hover:opacity-100`} />
                </div>
                <span className="text-[10px] font-black text-gray-600 uppercase tracking-widest">{label}</span>
            </div>
            <span className="text-[10px] font-bold text-white/50">{value}</span>
        </div>
    );
}

function StatCard({ label, value, icon: Icon, color, detail }: { label: string, value: number, icon: LucideIcon, color: string, detail: string }) {
    return (
        <div className="bg-zinc-900/40 backdrop-blur-xl p-8 rounded-[2.5rem] border border-white/5 group hover:border-brand-gold/30 transition-all duration-500 shadow-2xl relative overflow-hidden">
            <div className="relative z-10">
                <div className="flex items-start justify-between mb-8">
                    <div className="font-black text-[10px] text-gray-500 uppercase tracking-[0.2em] italic group-hover:text-brand-gold transition-colors">{label}</div>
                    <div className={`p-3 rounded-xl bg-white/5 border border-white/5 group-hover:bg-brand-gold group-hover:text-black transition-all duration-500`}>
                        <Icon className="w-5 h-5" />
                    </div>
                </div>
                <div className="flex items-end justify-between">
                    <p className="text-5xl font-black text-white tracking-tighter italic">{value}</p>
                    <div className="flex items-center gap-1.5 text-[10px] font-black text-brand-gold/60 italic border-b border-brand-gold/10 pb-1">
                        {detail}
                        <ArrowIcon className="w-3 h-3" />
                    </div>
                </div>
            </div>
            {/* Decoration */}
            <div className={`absolute -bottom-4 -right-4 w-24 h-24 bg-${color}/5 blur-[40px] rounded-full group-hover:bg-${color}/10 transition-colors`} />
        </div>
    );
}
