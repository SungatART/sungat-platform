import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { dashboardService, AgencyTask } from '../services/dashboardService';
import { Calendar as CalendarIcon, Briefcase, MessageCircle, User, Users, TrendingUp, Globe, Search, Trophy, Flame, Target, Award, FileText, CheckCircle, X, ArrowRight, ShieldCheck, Plus } from 'lucide-react';
import { Calendar, EventDetail, CalendarEvent, EventEditorModal } from './Calendar';
import { ApplicationTracker, Application, ApplicationDetail } from './ApplicationTracker';
import { MessagingSystem, Conversation } from './MessagingSystem';
import { CastingCallBoard, CastingCall, CastingCallDetail } from './CastingCallBoard';
import { AgencyRoster } from './AgencyRoster';
import { SungatCircle } from './SungatCircle';
import { Spotlight } from './Spotlight';
import { BorderBeam } from './BorderBeam';
import { IdentityVerification } from './IdentityVerification';


interface Contract {
    id: string;
    title: string;
    status: 'draft' | 'sent' | 'signed' | 'cancelled';
    content: string;
    producer_id: string;
    talent_id: string;
    producer_name?: string;
    talent_name?: string;
    amount?: number | null;
    currency: string;
    updated_at: string;
    talent_signed_at?: string | null;
    producer_signed_at?: string | null;
}

interface DashboardProps {
    userType: 'talent' | 'producer';
    userName: string;
    userAvatar?: string;
}

export function Dashboard({ userType, userName }: DashboardProps) {
    const [activeTab, setActiveTab] = useState<'overview' | 'calendar' | 'applications' | 'messages' | 'opportunities' | 'roster' | 'community' | 'contracts'>('overview');
    const [selectedApplication, setSelectedApplication] = useState<Application | null>(null);
    const [selectedCastingCall, setSelectedCastingCall] = useState<CastingCall | null>(null);
    const [selectedContract, setSelectedContract] = useState<Contract | null>(null);
    const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | null>(null);
    const [isEditingEvent, setIsEditingEvent] = useState(false);

    // Mock data - in real app, this would come from API/database
    const [calendarEvents, setCalendarEvents] = useState<CalendarEvent[]>([
        {
            id: '1',
            title: 'Audition - Lead Actor (Tere Bin)',
            date: new Date(2025, 11, 24),
            startTime: '10:00 AM',
            endTime: '11:00 AM',
            type: 'audition' as const,
            location: 'Arts Council, Karachi',
            participants: ['Casting Director', 'Producer'],
            status: 'confirmed' as const,
        },
        {
            id: '2',
            title: 'TVC Shoot - Shan Masala',
            date: new Date(2025, 11, 28),
            startTime: '9:00 AM',
            endTime: '5:00 PM',
            type: 'shoot' as const,
            location: 'Old Lahore Walled City',
            status: 'confirmed' as const,
        },
    ]);

    const mockApplications: Application[] = [
        {
            id: '1',
            projectTitle: 'Ishq Murshid - Drama Serial',
            role: 'Supporting Role',
            company: 'Hum TV Network',
            appliedDate: new Date(2025, 10, 1),
            status: 'shortlisted',
            deadline: new Date(2025, 11, 15),
            nextStep: 'Screen test scheduled for Dec 15',
            contactPerson: 'Farooq Mannan',
        },
        {
            id: '2',
            projectTitle: 'Jazz 4G Campaign',
            role: 'Brand Face',
            company: 'Ogilvy Pakistan',
            appliedDate: new Date(2025, 10, 10),
            status: 'reviewing',
            deadline: new Date(2025, 11, 20),
        },
    ];

    const mockConversations: Conversation[] = [
        {
            id: '1',
            participantId: '101',
            participantName: 'Farooq Mannan',
            participantRole: 'Casting Director',
            projectContext: 'Ishq Murshid',
            unreadCount: 2,
            lastMessage: {
                id: 'm1',
                senderId: '101',
                senderName: 'Farooq Mannan',
                content: 'Great! Looking forward to seeing you at the screen test.',
                timestamp: new Date(),
                read: false,
            },
        },
    ];

    const mockCastingCalls: CastingCall[] = [
        {
            id: '1',
            title: 'Dastaan-e-Ishq - Web Series',
            productionCompany: 'See Prime',
            projectType: 'web-series',
            roles: [
                {
                    name: 'Lead Character - Zara',
                    description: 'Strong female lead, age 25-30, fluent in Urdu',
                    requirements: ['Acting experience required', 'Comfortable with emotional scenes'],
                    compensation: 'PKR 150,000 per episode',
                },
            ],
            location: 'Islamabad',
            applicationDeadline: new Date(2025, 11, 30),
            description: 'A modern retelling of a classic love story set in the capital',
            requirements: ['Valid CNIC', 'Portfolio required'],
            postedDate: new Date(2025, 10, 15),
            status: 'open',
        },
    ];

    const [producerEvents, setProducerEvents] = useState<CalendarEvent[]>([
        {
            id: 'p1',
            title: 'Casting Call - Lead Role',
            date: new Date(2025, 12, 5),
            startTime: '10:00 AM',
            endTime: '4:00 PM',
            type: 'audition' as const,
            location: 'Studio A',
            status: 'confirmed' as const,
        }
    ]);

    const [producerApplications, setProducerApplications] = useState<Application[]>([
        {
            id: 'a1',
            projectTitle: 'Dastaan-e-Ishq',
            role: 'Lead Character - Zara',
            company: 'Sarah Khan (Applicant)',
            appliedDate: new Date(2025, 11, 12),
            status: 'reviewing',
            notes: 'Strong portfolio, need to check availability',
            contactPerson: 'Sarah Khan'
        }
    ]);

    const [producerCastingCalls, setProducerCastingCalls] = useState<CastingCall[]>([
        {
            id: 'cc1',
            title: 'Dastaan-e-Ishq',
            productionCompany: 'My Production House',
            projectType: 'web-series',
            roles: [
                {
                    name: 'Lead Character - Zara',
                    description: 'Strong female lead',
                    requirements: ['Fluent Urdu'],
                    compensation: '150k/day'
                }
            ],
            location: 'Islamabad',
            applicationDeadline: new Date(2025, 11, 30),
            description: 'Web series project.',
            requirements: [],
            postedDate: new Date(2025, 10, 15),
            applicantsCount: 12,
            status: 'open'
        }
    ]);

    const [castingCalls, setCastingCalls] = useState<CastingCall[]>([]);

    const [applications, setApplications] = useState<Application[]>([]);
    const [contracts, setContracts] = useState<Contract[]>([]);
    const [tasks, setTasks] = useState<AgencyTask[]>([]);
    const [loading, setLoading] = useState(true);
    const [isIdentityModalOpen, setIsIdentityModalOpen] = useState(false);
    const [streak, setStreak] = useState({ count: 0, dedIndex: 0 });
    const [vaultView, setVaultView] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [isAddTaskModalOpen, setIsAddTaskModalOpen] = useState(false);
    const [newTaskTitle, setNewTaskTitle] = useState('');

    const { user, profile } = useAuth();

    useEffect(() => {
        if (!user) return;

        const fetchData = async () => {
            setLoading(true);
            try {
                // Improved resilient data fetching
                const results = await Promise.allSettled([
                    dashboardService.getCastingCalls(),
                    userType === 'producer'
                        ? dashboardService.getProducerApplications(user.id)
                        : dashboardService.getMyApplications(user.id),
                    dashboardService.getTasks(user.id),
                    dashboardService.getMyContracts(user.id),
                    dashboardService.getStreak(user.id)
                ]);

                const callsData = results[0].status === 'fulfilled' ? results[0].value : [];
                const appsData = results[1].status === 'fulfilled' ? results[1].value : [];
                const tasksData = results[2].status === 'fulfilled' ? results[2].value : [];
                const contractsData = results[3].status === 'fulfilled' ? results[3].value : [];
                const streakData = results[4].status === 'fulfilled' ? results[4].value : null;

                if (results.some(r => r.status === 'rejected')) {
                    console.warn('Some dashboard data points failed to sync:', results.filter(r => r.status === 'rejected'));
                }

                // Map DB Casting Calls to UI Casting Calls
                interface DbCastingCall {
                    id: string;
                    title: string;
                    production_houses: { company_name: string } | null;
                    project_type: string;
                    description: string | null;
                    requirements: string[] | null;
                    location: string | null;
                    deadline: string | null;
                    compensation: string | null;
                    created_at: string;
                    status: string;
                }

                const mappedCalls: CastingCall[] = (callsData || []).map((call: unknown) => {
                    const c = call as DbCastingCall;
                    return {
                        id: c.id,
                        title: c.title,
                        productionCompany: c.production_houses?.company_name || 'Production House',
                        projectType: (c.project_type as CastingCall['projectType']) || 'film',
                        roles: (c.requirements || []).map((req: string) => ({
                            name: 'Role',
                            description: req,
                            requirements: [req],
                            compensation: c.compensation || 'TBD'
                        })),
                        location: c.location || 'Karachi',
                        applicationDeadline: c.deadline ? new Date(c.deadline) : new Date(),
                        description: c.description || '',
                        requirements: c.requirements || [],
                        postedDate: new Date(c.created_at),
                        applicantsCount: 0,
                        status: c.status === 'open' ? 'open' : 'closed'
                    };
                });

                // Map DB Applications to UI Applications
                interface DbApplication {
                    id: string;
                    created_at: string;
                    status: string;
                    casting_calls: {
                        title: string;
                        production_houses: { company_name: string } | null;
                    } | null;
                }

                const mappedApps: Application[] = (appsData || []).map((app: unknown) => {
                    const a = app as DbApplication;
                    return {
                        id: a.id,
                        projectTitle: a.casting_calls?.title || 'Unknown Project',
                        role: 'Applicant',
                        company: a.casting_calls?.production_houses?.company_name || 'Production House',
                        appliedDate: new Date(a.created_at),
                        status: (a.status === 'reviewed' ? 'reviewing' : a.status === 'hired' ? 'accepted' : a.status) as Application['status'],
                        contactPerson: 'Casting Director'
                    };
                });

                // Map DB Contracts to UI Contracts
                interface DbContract {
                    id: string;
                    title: string;
                    status: 'draft' | 'sent' | 'signed' | 'cancelled';
                    content: string;
                    producer_id: string;
                    talent_id: string;
                    producer: { full_name: string } | null;
                    talent: { full_name: string } | null;
                    amount: number | null;
                    currency: string;
                    updated_at: string;
                    talent_signed_at: string | null;
                    producer_signed_at: string | null;
                }

                const mappedContracts: Contract[] = (contractsData || []).map((contract: unknown) => {
                    const c = contract as DbContract;
                    return {
                        ...c,
                        producer_name: c.producer?.full_name || 'Unknown Producer',
                        talent_name: c.talent?.full_name || 'Unknown Talent'
                    };
                });

                setCastingCalls(mappedCalls);
                setApplications(mappedApps);
                setContracts(mappedContracts);
                setTasks(tasksData);
                if (streakData) {
                    setStreak({
                        count: streakData.streak_count || 0,
                        dedIndex: Math.min(100, Math.round(((streakData.streak_count || 0) / 30) * 100))
                    });
                }

                // Update streak on every login/dashboard visit
                dashboardService.updateStreak(user.id);
            } catch (error) {
                console.error('Critical Dashboard sync error:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [user, userType]);

    const displayEvents = userType === 'producer' ? producerEvents : calendarEvents;
    const displayApplications = (applications.length > 0) ? applications : (userType === 'producer' ? producerApplications : mockApplications);
    const displayCastingCalls = (castingCalls.length > 0) ? castingCalls : (userType === 'producer' ? producerCastingCalls : mockCastingCalls);

    const handleAddTask = async () => {
        if (!user || !newTaskTitle.trim()) return;
        try {
            const addedTask = await dashboardService.addTask(user.id, {
                title: newTaskTitle,
                subtitle: 'Direct OPS',
                task_type: 'deadline'
            });
            setTasks(prev => [addedTask, ...prev]);
            setNewTaskTitle('');
            setIsAddTaskModalOpen(false);
        } catch (error) {
            console.error('Failed to add task:', error);
        }
    };

    const filteredEvents = displayEvents.filter(e =>
        e.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        e.location?.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const filteredApps = displayApplications.filter(a =>
        a.projectTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
        a.company.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const filteredTasks = tasks.filter(t =>
        t.title.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handleCreateCastingCall = (data: Partial<CastingCall>) => {
        const newCall: CastingCall = {
            id: Date.now().toString(),
            title: data.title || 'Untitled Project',
            productionCompany: data.productionCompany || 'My Production',
            projectType: data.projectType || 'film',
            roles: data.roles || [],
            location: data.location || 'Karachi',
            applicationDeadline: new Date(Date.now() + 86400000 * 30), // 30 days from now
            description: data.description || '',
            requirements: data.requirements || [],
            postedDate: new Date(),
            applicantsCount: 0,
            status: 'open',
            ...data
        } as CastingCall;

        setProducerCastingCalls(prev => [newCall, ...prev]);
    };

    const handleUpdateApplicationStatus = (appId: string, status: Application['status']) => {
        setProducerApplications(prev => prev.map(app =>
            app.id === appId ? { ...app, status } : app
        ));
        // In a real app, this would trigger a notification to the talent
        console.log(`Application ${appId} status updated to ${status}`);
    };

    const handleAddEvent = (eventData: Omit<CalendarEvent, 'id'>) => {
        const newEvent: CalendarEvent = {
            ...eventData,
            id: Date.now().toString(),
        };
        const setEvents = userType === 'producer' ? setProducerEvents : setCalendarEvents;
        setEvents(prev => [...prev, newEvent]);
    };

    const handleUpdateEvent = (updatedEventData: Omit<CalendarEvent, 'id'>) => {
        if (!selectedEvent) return;

        const updatedEvent = {
            ...updatedEventData,
            id: selectedEvent.id
        } as CalendarEvent;

        const setEvents = userType === 'producer' ? setProducerEvents : setCalendarEvents;
        setEvents(prev => prev.map(e => e.id === selectedEvent.id ? updatedEvent : e));

        setSelectedEvent(null);
        setIsEditingEvent(false);
    };

    const handleDeleteEvent = () => {
        if (!selectedEvent) return;
        if (confirm('Are you sure you want to delete this event?')) {
            const setEvents = userType === 'producer' ? setProducerEvents : setCalendarEvents;
            setEvents(prev => prev.filter(e => e.id !== selectedEvent.id));
            setSelectedEvent(null);
        }
    };

    const navItems = [
        { id: 'overview', label: 'Overview', icon: TrendingUp },
        { id: 'calendar', label: 'Schedule', icon: CalendarIcon },
        { id: 'applications', label: userType === 'producer' ? 'Applications' : 'My Applications', icon: User },
        { id: 'opportunities', label: userType === 'producer' ? 'Casting Calls' : 'Opportunities', icon: Briefcase },
        { id: 'roster', label: 'Talent Roster', icon: Users, showFor: 'producer' },
        { id: 'community', label: 'Sungat Circle', icon: Globe },
        { id: 'messages', label: 'Messages', icon: MessageCircle },
        { id: 'contracts', label: 'Contracts', icon: FileText },
    ];

    const filteredNavItems = navItems.filter(item => !item.showFor || item.showFor === userType);

    const profileReadyScore = (() => {
        let score = 20; // Base score
        if (profile?.full_name) score += 20;
        if (profile?.avatar_url) score += 20;
        if (profile?.bio) score += 20;
        if (profile?.is_verified) score += 20;
        return score;
    })();

    const handleMessage = (recipientId: string, context?: string) => {
        console.log(`Starting message with ${recipientId} regarding ${context}`);
        setActiveTab('messages');
        // In a real app, this would set the active conversation
    };

    return (
        <div className="min-h-screen bg-void relative overflow-hidden font-body">
            <Spotlight className="absolute inset-0 pointer-events-none" size={1000} color="rgba(34, 197, 94, 0.05)">
                <div />
            </Spotlight>

            {/* Main Content */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-6 sm:py-10 relative z-10">
                {/* Tab Navigation */}
                <div className="relative mb-10 overflow-hidden">
                    <div className="flex gap-2 overflow-x-auto pb-4 scrollbar-hide snap-x luxury-scroll -mx-4 px-4 sm:mx-0 sm:px-0">
                        {filteredNavItems.map(tab => {
                            const Icon = tab.icon;
                            const isActive = activeTab === tab.id;
                            return (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id as 'overview' | 'calendar' | 'applications' | 'messages' | 'opportunities' | 'roster' | 'community' | 'contracts')}
                                    className={`flex items-center gap-2.5 px-5 py-3 rounded-xl font-black transition-all whitespace-nowrap snap-start border ${isActive
                                        ? 'bg-white text-black border-white shadow-glow-white translate-y-[-2px]'
                                        : 'bg-white/5 text-gray-500 border-white/5 hover:border-white/20 hover:text-white'
                                        }`}
                                >
                                    <Icon className={`w-4 h-4 ${isActive ? 'text-black' : 'text-gray-500'}`} />
                                    <span className="text-[10px] sm:text-xs uppercase tracking-[0.15em]">
                                        {tab.label}
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Tab Content */}
                <div className="relative min-h-[600px]">
                    <div key={activeTab} className="animate-page-enter w-full">
                        {activeTab === 'overview' && (
                            <div className="space-y-8">
                                {/* Welcome Banner */}
                                <div className="card-glass p-8 sm:p-12 rounded-3xl border-white/5 overflow-hidden relative group">
                                    <BorderBeam size={400} duration={20} colorFrom="#22c55e" colorTo="#ffffff" />

                                    {/* Abstract visual elements */}
                                    <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-tv-green/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2 group-hover:bg-tv-green/10 transition-colors duration-1000"></div>

                                    <div className="relative z-10 flex flex-col lg:flex-row gap-8 lg:items-center">
                                        <div className="flex-1 space-y-4">
                                            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full">
                                                <div className="w-1.5 h-1.5 bg-tv-green rounded-full animate-pulse" />
                                                <span className="text-[10px] font-black text-tv-green uppercase tracking-widest">
                                                    {userType === 'producer' ? 'Executive Uplink Active' : 'Talent Record Active'}
                                                </span>
                                            </div>

                                            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-black text-white leading-[0.9] tracking-tighter uppercase italic">
                                                Welcome back, <br className="sm:hidden" />
                                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">{userName}</span>
                                                {profile?.is_verified && (
                                                    <span className="inline-flex ml-4 align-middle">
                                                        <ShieldCheck className="w-8 h-8 text-tv-green" />
                                                    </span>
                                                )}
                                            </h1>

                                            <div className="flex flex-wrap gap-4 pt-2">
                                                {!profile?.is_verified && (
                                                    <button
                                                        onClick={() => setIsIdentityModalOpen(true)}
                                                        className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-tv-green hover:text-white transition-all group/btn"
                                                    >
                                                        <ShieldCheck className="w-4 h-4" />
                                                        Initialize Verification
                                                        <ArrowRight className="w-3 h-3 group-hover/btn:translate-x-1 transition-transform" />
                                                    </button>
                                                )}
                                                <div className="hidden sm:flex items-center gap-2 bg-tv-green text-black px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">
                                                    <Trophy className="w-3 h-3" />
                                                    Elite Status
                                                </div>
                                            </div>

                                            <p className="text-script text-base sm:text-lg max-w-2xl font-medium leading-relaxed italic">
                                                {userType === 'producer'
                                                    ? 'Your productions are currently in high demand. Review new applications and finalize contracts.'
                                                    : 'The media landscape is evolving. Your profile is trending in the top 5% of active creators.'}
                                            </p>
                                        </div>

                                        {/* Profile Readiness Gauge */}
                                        <div className="w-full lg:w-48 flex flex-col items-center gap-4 p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md">
                                            <div className="relative w-28 h-28">
                                                <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                                                    <circle
                                                        cx="18" cy="18" r="16"
                                                        fill="none"
                                                        className="stroke-white/5"
                                                        strokeWidth="2.5"
                                                    />
                                                    <circle
                                                        cx="18" cy="18" r="16"
                                                        fill="none"
                                                        className="stroke-tv-green transition-all duration-1000"
                                                        strokeWidth="2.5"
                                                        strokeDasharray={`${profileReadyScore}, 100`}
                                                        strokeLinecap="round"
                                                    />
                                                </svg>
                                                <div className="absolute inset-0 flex flex-col items-center justify-center">
                                                    <span className="text-3xl font-display font-black text-white leading-none">{profileReadyScore}%</span>
                                                </div>
                                            </div>
                                            <div className="text-center">
                                                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-tv-green">Core Integrity</p>
                                                <p className="text-[8px] font-bold text-gray-500 uppercase tracking-widest mt-1">Profile Strength Index</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {loading && (
                                    <div className="flex items-center gap-4 p-5 bg-tv-green/5 text-tv-green rounded-2xl animate-pulse border border-tv-green/20 backdrop-blur-sm">
                                        <div className="w-5 h-5 border-2 border-tv-green border-t-transparent rounded-full animate-spin"></div>
                                        <p className="font-display font-black text-[10px] tracking-[0.3em] uppercase italic">Restoring Archives...</p>
                                    </div>
                                )}

                                {/* Consistency Engine Row */}
                                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 animate-page-enter stagger-1 opacity-0">
                                    {/* Consistency Streak Tracker */}
                                    <div className="lg:col-span-8 card-glass p-6 sm:p-10 rounded-3xl border-white/5 relative group">
                                        <BorderBeam size={200} duration={8} colorFrom="#f97316" colorTo="#fbbf24" delay={2} />
                                        <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
                                            <Flame className="w-48 h-48 text-orange-600" />
                                        </div>

                                        <div className="relative z-10 space-y-8">
                                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                                <div>
                                                    <h3 className="text-xl sm:text-2xl font-display font-black text-white flex items-center gap-3 uppercase tracking-tight">
                                                        Consistency Engine <Flame className="w-6 h-6 text-orange-500 fill-orange-500 animate-pulse" />
                                                    </h3>
                                                    <p className="text-script text-xs sm:text-sm font-bold italic mt-1 uppercase tracking-widest">Active session monitoring enabled</p>
                                                </div>
                                                <div className="text-left sm:text-right bg-white/5 border border-white/10 px-6 py-3 rounded-2xl backdrop-blur-sm">
                                                    <span className="text-4xl sm:text-5xl font-display font-black text-white leading-none">{streak.count}</span>
                                                    <span className="text-[10px] font-black text-gray-500 block uppercase tracking-[0.2em] mt-1">Day Pulse</span>
                                                </div>
                                            </div>

                                            <div className="grid grid-cols-7 gap-2 sm:gap-4">
                                                {['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'].map((day, i) => (
                                                    <div key={day} className="flex flex-col items-center gap-3">
                                                        <div className={`w-full aspect-square rounded-xl border flex items-center justify-center transition-all duration-500 ${i < 4 ? 'bg-tv-green border-tv-green text-black shadow-glow-tv-green' : 'bg-white/5 border-white/10 text-gray-700'}`}>
                                                            {i < 4 ? <Target className="w-4 h-4 sm:w-5 sm:h-5" /> : <div className="w-1.5 h-1.5 rounded-full bg-gray-800"></div>}
                                                        </div>
                                                        <span className="text-[8px] sm:text-[10px] font-black uppercase tracking-widest text-gray-500">{day}</span>
                                                    </div>
                                                ))}
                                            </div>

                                            <div className="flex flex-col sm:flex-row items-center gap-6 p-6 bg-black/40 rounded-2xl border border-white/5">
                                                <div className="flex-1 w-full space-y-3">
                                                    <div className="flex justify-between items-end">
                                                        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500">Dedication Index</span>
                                                        <span className="text-lg font-black text-white italic">{streak.dedIndex}%</span>
                                                    </div>
                                                    <div className="w-full bg-white/5 rounded-full h-1.5 overflow-hidden">
                                                        <div className="bg-gradient-to-r from-orange-500 via-tv-green to-white h-full rounded-full transition-all duration-1000 relative">
                                                            <div
                                                                className="h-full bg-inherit rounded-full absolute top-0 left-0"
                                                                style={{ width: `${streak.dedIndex}%` }}
                                                            />
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="w-full sm:w-auto bg-white text-black px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest whitespace-nowrap text-center shadow-glow-white">
                                                    Elite Status
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Rising Star Status */}
                                    <div className="lg:col-span-4 card-glass p-8 sm:p-10 rounded-3xl border-white/5 relative flex flex-col justify-between group overflow-hidden">
                                        <div className="absolute -right-8 -top-8 p-12 bg-tv-green/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>

                                        <div className="relative z-10">
                                            <h3 className="text-xl sm:text-2xl font-display font-black text-white flex items-center gap-3 uppercase tracking-tight mb-3">
                                                Status <Trophy className="w-6 h-6 text-tv-green" />
                                            </h3>
                                            <p className="text-script text-sm font-medium italic leading-relaxed">System scan: You are in the top 10% of global performers this cycle.</p>
                                        </div>

                                        <div className="space-y-6 relative z-10 mt-10">
                                            <div className="flex items-center gap-4 p-4 bg-white/5 rounded-2xl border border-white/10 group-hover:border-tv-green/30 transition-all">
                                                <div className="w-12 h-12 rounded-xl bg-tv-green text-black flex items-center justify-center shadow-glow-tv-green">
                                                    <Award className="w-7 h-7" />
                                                </div>
                                                <div>
                                                    <p className="text-[8px] font-black text-gray-500 uppercase tracking-widest leading-none mb-1.5">Active Badge</p>
                                                    <p className="font-display font-black text-white text-lg uppercase italic tracking-tight">Consistent Hero</p>
                                                </div>
                                            </div>
                                            <button className="w-full py-4 bg-white text-black font-black uppercase tracking-widest text-[10px] rounded-xl hover:scale-[1.02] active:scale-[0.98] transition-all shadow-glow-white">
                                                Access Perks
                                            </button>
                                        </div>
                                    </div>
                                </div>

                                {/* Role Specific Actions */}
                                <div className="card-glass p-4 rounded-2xl border border-white/5 relative overflow-hidden animate-page-enter stagger-2 opacity-0">
                                    <div className="relative z-10 flex flex-col md:flex-row gap-4">
                                        <div className="flex-1 relative group">
                                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-tv-green transition-colors w-5 h-5" />
                                            <input
                                                type="text"
                                                placeholder={userType === 'producer' ? "Search for actors, models, or crew..." : "Search for auditions, roles, or gigs..."}
                                                className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-4 text-white placeholder-gray-600 focus:bg-white/10 focus:border-tv-green transition-all outline-none text-sm font-bold"
                                                value={searchQuery}
                                                onChange={(e) => setSearchQuery(e.target.value)}
                                            />
                                        </div>
                                        <button
                                            onClick={() => setActiveTab('opportunities')}
                                            className="bg-tv-green text-black px-10 py-4 rounded-xl font-black uppercase tracking-widest text-[10px] hover:bg-white hover:scale-105 transition-all shadow-glow-white"
                                        >
                                            {userType === 'producer' ? 'Post Casting Call' : 'Browse Opportunities'}
                                        </button>
                                    </div>
                                </div>

                                {/* Quick Stats */}
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 animate-page-enter stagger-3 opacity-0">
                                    {[
                                        { id: 'applications', label: 'Active Apps', icon: Briefcase, count: displayApplications.filter(a => ['pending', 'reviewing', 'shortlisted'].includes(a.status)).length },
                                        { id: 'calendar', label: 'Schedule', icon: CalendarIcon, count: displayEvents.length },
                                        { id: 'messages', label: 'Transmissions', icon: MessageCircle, count: mockConversations.reduce((sum, conv) => sum + conv.unreadCount, 0) },
                                        { id: 'opportunities', label: userType === 'producer' ? 'Projects' : 'Hiring Now', icon: TrendingUp, count: displayCastingCalls.length }
                                    ].map(stat => {
                                        const Icon = stat.icon;
                                        return (
                                            <button
                                                key={stat.id}
                                                onClick={() => setActiveTab(stat.id as 'overview' | 'calendar' | 'applications' | 'messages' | 'opportunities' | 'roster' | 'community' | 'contracts')}
                                                className="card-glass p-5 sm:p-6 rounded-2xl border-white/5 hover:border-tv-green/30 transition-all text-left group"
                                            >
                                                <div className="flex items-center justify-between mb-3">
                                                    <Icon className="w-5 h-5 text-gray-500 group-hover:text-tv-green transition-colors" />
                                                    <div className="w-1.5 h-1.5 bg-white/10 rounded-full group-hover:bg-tv-green transition-colors" />
                                                </div>
                                                <p className="text-[28px] sm:text-3xl font-display font-black text-white leading-none">{stat.count}</p>
                                                <p className="text-[9px] font-black text-gray-500 uppercase tracking-widest mt-2">{stat.label}</p>
                                            </button>
                                        );
                                    })}
                                </div>

                                {/* Recent Activity */}
                                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-page-enter stagger-4 opacity-0">
                                    {/* Upcoming Schedule */}
                                    <div className="card-glass p-6 rounded-2xl border border-white/10 hover:border-white/20 transition-all">
                                        <div className="flex items-center justify-between mb-4">
                                            <h3 className="text-xl font-black text-white italic uppercase tracking-tighter">Schedule</h3>
                                            <button
                                                onClick={() => setActiveTab('calendar')}
                                                className="text-[10px] font-black text-gray-500 hover:text-white transition-colors uppercase tracking-widest"
                                            >
                                                View Uplink
                                            </button>
                                        </div>
                                        <div className="space-y-3">
                                            {filteredEvents.length > 0 ? filteredEvents.slice(0, 3).map(event => (
                                                <div
                                                    key={event.id}
                                                    className="flex items-start gap-3 p-3 bg-white/5 rounded-lg border border-white/5 hover:bg-white/10 cursor-pointer transition-colors group"
                                                    onClick={() => setSelectedEvent(event)}
                                                >
                                                    <div className="w-12 h-12 bg-white text-black rounded-lg flex flex-col items-center justify-center flex-shrink-0 shadow-[0_0_15px_rgba(255,255,255,0.15)] group-hover:shadow-[0_0_20px_rgba(255,255,255,0.3)] transition-all">
                                                        <p className="text-[10px] font-black uppercase tracking-widest">{event.date.toLocaleDateString('en-US', { month: 'short' })}</p>
                                                        <p className="text-lg font-black">{event.date.getDate()}</p>
                                                    </div>
                                                    <div className="flex-1 min-w-0">
                                                        <p className="font-bold text-white truncate">{event.title}</p>
                                                        <p className="text-[10px] font-black uppercase text-gray-500 group-hover:text-tv-green transition-colors">{event.startTime}</p>
                                                    </div>
                                                </div>
                                            )) : (
                                                <div className="text-center py-6 text-gray-600 font-bold text-[10px] uppercase tracking-widest bg-white/5 rounded-xl border border-dashed border-white/10">
                                                    No Matches Found
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    {/* Secondary Content Grid */}
                                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-page-enter stagger-4 opacity-0 pb-12">
                                        {/* Recent Transmissions (Applicants/Applications) */}
                                        <div className="card-glass p-8 rounded-3xl border-white/5 group">
                                            <div className="flex items-center justify-between mb-8">
                                                <h3 className="text-xl font-display font-black text-white italic uppercase tracking-tighter">
                                                    {userType === 'producer' ? 'Recent Scouts' : 'Active Frequency'}
                                                </h3>
                                                <button
                                                    onClick={() => setActiveTab('applications')}
                                                    className="text-[10px] font-black text-gray-500 hover:text-tv-green transition-colors uppercase tracking-[0.2em]"
                                                >
                                                    Broaden Scan
                                                </button>
                                            </div>
                                            <div className="space-y-4">
                                                {filteredApps.length > 0 ? filteredApps.slice(0, 3).map(app => (
                                                    <div
                                                        key={app.id}
                                                        className="p-4 bg-white/5 rounded-2xl border border-white/5 hover:border-tv-green/30 hover:bg-white/10 cursor-pointer transition-all flex items-center justify-between group/item"
                                                        onClick={() => setSelectedApplication(app)}
                                                    >
                                                        <div className="min-w-0">
                                                            <p className="font-display font-black text-white group-hover/item:text-tv-green transition-colors uppercase italic tracking-tight truncate">{app.projectTitle}</p>
                                                            <div className="flex items-center gap-3 mt-1.5">
                                                                <span className={`text-[8px] px-2 py-0.5 rounded font-black uppercase tracking-widest border transition-colors ${app.status === 'shortlisted' ? 'bg-tv-green/20 text-tv-green border-tv-green/40' :
                                                                    app.status === 'reviewing' ? 'bg-white/10 text-white border-white/20' :
                                                                        'bg-white/5 text-gray-500 border-white/5'
                                                                    }`}>
                                                                    {app.status}
                                                                </span>
                                                                <span className="text-[8px] text-gray-600 font-black uppercase tracking-[0.1em]">
                                                                    {new Date(app.appliedDate).toLocaleDateString()}
                                                                </span>
                                                            </div>
                                                        </div>
                                                        <ArrowRight className="w-4 h-4 text-gray-800 group-hover/item:text-white group-hover/item:translate-x-1 transition-all" />
                                                    </div>
                                                )) : (
                                                    <div className="text-center py-12 bg-white/5 rounded-2xl border border-dashed border-white/10 opacity-50 grayscale hover:grayscale-0 transition-all">
                                                        <Search className="w-8 h-8 text-gray-700 mx-auto mb-3" />
                                                        <p className="text-[10px] uppercase tracking-widest font-black text-gray-600">No signals detected</p>
                                                    </div>
                                                )}
                                            </div>
                                        </div>

                                        {/* Daily Operations (Tasks) */}
                                        <div className="card-glass p-8 rounded-3xl border-white/5 relative overflow-hidden group">
                                            <div className="absolute -right-12 -bottom-12 w-64 h-64 bg-tv-green/5 rounded-full blur-3xl pointer-events-none group-hover:bg-tv-green/10 transition-all duration-1000"></div>

                                            <div className="relative z-10">
                                                <div className="flex items-center justify-between mb-8">
                                                    <h3 className="text-xl font-display font-black text-white italic uppercase tracking-tighter">Current OPS</h3>
                                                    <div className="flex items-center gap-4">
                                                        {tasks.length > 0 && (
                                                            <span className="bg-tv-green text-black px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest shadow-glow-tv-green">
                                                                {tasks.filter(t => !t.completed).length} Critical
                                                            </span>
                                                        )}
                                                        <button
                                                            onClick={() => setIsAddTaskModalOpen(true)}
                                                            className="w-10 h-10 rounded-xl bg-white text-black hover:scale-110 flex items-center justify-center transition-all shadow-glow-white font-black"
                                                            aria-label="Add task"
                                                            title="Add task"
                                                        >
                                                            <Plus className="w-5 h-5" />
                                                        </button>
                                                    </div>
                                                </div>
                                                <div className="space-y-4">
                                                    {filteredTasks.length > 0 ? filteredTasks.slice(0, 3).map(task => (
                                                        <div
                                                            key={task.id}
                                                            className="flex items-center gap-4 p-4 bg-white/5 rounded-2xl group/task hover:bg-white/10 transition-all cursor-pointer border border-white/5 hover:border-tv-green/30"
                                                            onClick={() => {
                                                                dashboardService.toggleTask(task.id, !task.completed);
                                                                setTasks(prev => prev.map(t => t.id === task.id ? { ...t, completed: !task.completed } : t));
                                                            }}
                                                        >
                                                            <div className={`w-6 h-6 rounded-lg border flex items-center justify-center transition-all ${task.completed ? 'bg-tv-green border-tv-green text-black' : 'border-white/20 group-hover/task:border-white/40'}`}>
                                                                {task.completed && <CheckCircle className="w-3.5 h-3.5" />}
                                                            </div>
                                                            <div className="flex-1 min-w-0">
                                                                <p className={`font-bold text-sm uppercase italic tracking-tight truncate ${task.completed ? 'line-through text-gray-700' : 'text-white'}`}>{task.title}</p>
                                                                <p className={`text-[9px] uppercase font-black tracking-widest mt-1 ${task.completed ? 'text-gray-800' : 'text-gray-500 group-hover/task:text-tv-green'} transition-colors`}>{task.due_time || 'ACTIVE OPS'}</p>
                                                            </div>
                                                        </div>
                                                    )) : (
                                                        <div className="text-center py-12 bg-white/5 rounded-2xl border border-dashed border-white/10 opacity-50 flex flex-col items-center">
                                                            <Target className="w-8 h-8 text-gray-700 mb-3" />
                                                            <p className="text-[10px] uppercase tracking-widest font-black text-gray-600">Operational zero achieved</p>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === 'calendar' && (
                            <Calendar
                                events={displayEvents}
                                onEventClick={setSelectedEvent}
                                onAddEvent={handleAddEvent}
                            />
                        )}

                        {activeTab === 'applications' && (
                            <ApplicationTracker
                                applications={displayApplications}
                                onViewDetails={setSelectedApplication}
                                onWithdraw={(id) => alert('Withdrawal request submitted for application ' + id)}
                                isProducer={userType === 'producer'}
                                onUpdateStatus={(id, status) => {
                                    handleUpdateApplicationStatus(id, status);
                                    setSelectedApplication(null);
                                }}
                                onMessage={handleMessage}
                            />
                        )}

                        {activeTab === 'messages' && (
                            <MessagingSystem
                                conversations={mockConversations}
                                currentUserId="current-user"
                                onLoadMessages={() => [
                                    {
                                        id: '1',
                                        senderId: '101',
                                        senderName: 'Farooq Mannan',
                                        content: 'Hi! Thanks for applying to Midnight Dreams.',
                                        timestamp: new Date(Date.now() - 3600000),
                                        read: true,
                                    },
                                    {
                                        id: '2',
                                        senderId: 'current-user',
                                        senderName: 'You',
                                        content: 'Thank you for the opportunity!',
                                        timestamp: new Date(Date.now() - 1800000),
                                        read: true,
                                    },
                                ]}
                            />
                        )}

                        {activeTab === 'opportunities' && (
                            <CastingCallBoard
                                castingCalls={displayCastingCalls}
                                onViewDetails={setSelectedCastingCall}
                                onApply={(id, roleIdx) => alert(`Application submitted for role index ${roleIdx} in casting call ${id}!`)
                                }
                                isProducer={userType === 'producer'}
                                onCreate={handleCreateCastingCall}
                            />
                        )}

                        {activeTab === 'roster' && (
                            <AgencyRoster onMessage={handleMessage} />
                        )}

                        {activeTab === 'contracts' && (
                            <div className="space-y-8 animate-page-enter">
                                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                                    <div>
                                        <h2 className="text-3xl font-display font-black text-white italic uppercase tracking-tighter">Protocol Vault</h2>
                                        <p className="text-script text-sm font-medium italic mt-1 leading-relaxed">Secure digital agreements & algorithmic escrow monitoring.</p>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <button
                                            onClick={() => setVaultView(!vaultView)}
                                            className={`px-6 py-2 rounded-xl font-black text-[10px] uppercase tracking-[0.2em] transition-all border ${vaultView ? 'bg-tv-green text-black border-tv-green shadow-glow-tv-green' : 'bg-white/5 text-white border-white/10 hover:border-white/30'}`}
                                        >
                                            {vaultView ? 'Disable Privacy' : 'Access Vault'}
                                        </button>
                                        <div className="bg-white/5 border border-white/10 px-6 py-2 rounded-xl text-[10px] font-black text-white uppercase tracking-widest hidden sm:block">
                                            {contracts.length} Records
                                        </div>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                    {contracts.length > 0 ? contracts.map(contract => (
                                        <div
                                            key={contract.id}
                                            className="card-glass p-8 rounded-3xl border-white/5 hover:border-tv-green/30 group transition-all relative overflow-hidden flex flex-col justify-between"
                                            onClick={() => setSelectedContract(contract)}
                                        >
                                            {vaultView && <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-tv-green/50 to-transparent"></div>}

                                            <div className="relative z-10">
                                                <div className="flex items-center justify-between mb-8">
                                                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors ${vaultView ? 'bg-tv-green/10 group-hover:bg-tv-green/20' : 'bg-white/5 group-hover:bg-white/10'}`}>
                                                        <FileText className={`w-6 h-6 ${vaultView ? 'text-tv-green' : 'text-gray-400'}`} />
                                                    </div>
                                                    <span className={`px-3 py-1 rounded-lg text-[8px] font-black uppercase tracking-widest border ${contract.status === 'signed' ? 'bg-tv-green/20 border-tv-green/40 text-tv-green' :
                                                        contract.status === 'sent' ? 'bg-orange-500/20 border-orange-500/40 text-orange-500' :
                                                            'bg-white/10 border-white/20 text-gray-400'
                                                        }`}>
                                                        {contract.status}
                                                    </span>
                                                </div>

                                                <h3 className="text-xl font-display font-black text-white mb-3 uppercase italic tracking-tight truncate leading-none">{contract.title}</h3>

                                                <div className="space-y-3 mb-8 opacity-60">
                                                    <p className="text-[10px] font-black flex items-center gap-2 uppercase tracking-widest">
                                                        <User className="w-3.5 h-3.5 text-tv-green" />
                                                        {userType === 'producer' ? `Talent: ${contract.talent_name}` : `Producer: ${contract.producer_name}`}
                                                    </p>
                                                    <p className="text-[10px] font-black flex items-center gap-2 uppercase tracking-widest">
                                                        <CalendarIcon className="w-3.5 h-3.5 text-tv-green" />
                                                        Timestamp {new Date(contract.updated_at).toLocaleDateString()}
                                                    </p>
                                                    {contract.amount && (
                                                        <div className="pt-4 border-t border-white/5">
                                                            <p className="text-[9px] font-black text-gray-500 uppercase tracking-[0.2em] mb-1">Remuneration</p>
                                                            <p className={`text-xl font-display font-black flex items-center gap-2 ${vaultView ? 'text-tv-green' : 'text-white'}`}>
                                                                {new Intl.NumberFormat('en-PK', { style: 'currency', currency: contract.currency }).format(contract.amount)}
                                                            </p>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>

                                            <button className={`w-full py-4 font-black uppercase tracking-widest text-[10px] rounded-xl transition-all relative z-10 ${vaultView ? 'bg-white text-black hover:scale-[1.02] shadow-glow-white' : 'bg-white/5 text-gray-500'}`}>
                                                Open Protocol
                                            </button>
                                        </div>
                                    )) : (
                                        <div className="col-span-full py-24 card-glass rounded-3xl border-dashed border-white/10 flex flex-col items-center justify-center text-center px-8 relative overflow-hidden group">
                                            <div className="absolute inset-0 bg-tv-green/5 opacity-0 group-hover:opacity-100 transition-opacity blur-3xl rounded-full translate-y-1/2"></div>
                                            <div className="w-20 h-20 bg-white/5 rounded-3xl flex items-center justify-center mb-6 border border-white/10 relative z-10">
                                                <FileText className="w-10 h-10 text-gray-700" />
                                            </div>
                                            <h3 className="text-2xl font-display font-black text-white mb-3 uppercase italic tracking-tighter relative z-10">Vault Empty</h3>
                                            <p className="text-script text-sm font-medium max-w-sm mb-8 relative z-10 italic">No agreements currently active on this frequency. All protocols will appear here for synchronization.</p>
                                            <button className="bg-white text-black px-8 py-3 rounded-xl font-black uppercase tracking-widest text-[10px] hover:scale-105 transition-all shadow-glow-white relative z-10">
                                                Initiate Draft
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}

                        {activeTab === 'community' && (
                            <SungatCircle />
                        )}
                    </div>
                </div>
            </div >

            {/* Modals */}
            {
                selectedApplication && (
                    <ApplicationDetail
                        application={selectedApplication}
                        onClose={() => setSelectedApplication(null)}
                        onWithdraw={() => {
                            alert('Withdrawal request submitted!');
                            setSelectedApplication(null);
                        }}
                        isProducer={userType === 'producer'}
                        onUpdateStatus={(status) => {
                            handleUpdateApplicationStatus(selectedApplication.id, status);
                            setSelectedApplication(null);
                        }}
                        onMessage={handleMessage}
                    />
                )
            }

            {
                selectedCastingCall && (
                    <CastingCallDetail
                        castingCall={selectedCastingCall}
                        onClose={() => setSelectedCastingCall(null)}
                        onApply={(roleIdx) => {
                            alert(`Applied for role: ${selectedCastingCall.roles[roleIdx].name}`);
                            setSelectedCastingCall(null);
                        }}
                        isProducer={userType === 'producer'}
                        onEdit={() => {
                            alert('Editing feature coming soon!'); // Placeholder
                            setSelectedCastingCall(null);
                        }}
                    />
                )
            }

            {
                selectedEvent && !isEditingEvent && (
                    <EventDetail
                        event={selectedEvent}
                        onClose={() => setSelectedEvent(null)}
                        onEdit={() => setIsEditingEvent(true)}
                        onDelete={handleDeleteEvent}
                    />
                )
            }

            {
                selectedEvent && isEditingEvent && (
                    <EventEditorModal
                        initialEvent={selectedEvent}
                        onClose={() => setIsEditingEvent(false)}
                        onSave={handleUpdateEvent}
                    />
                )
            }
            {selectedContract && (
                <div
                    className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[110] flex items-end sm:items-center justify-center p-0 sm:p-4 transition-all"
                    onClick={() => setSelectedContract(null)}
                >
                    <div
                        className="bg-white rounded-t-[2.5rem] sm:rounded-3xl max-w-2xl w-full shadow-2xl max-h-[95vh] sm:max-h-[85vh] overflow-hidden flex flex-col animate-slide-up sm:animate-scale-in border-t-2 sm:border-2 border-black"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Mobile Pull Bar */}
                        <div className="sm:hidden flex justify-center py-4 bg-gray-50 border-b border-gray-100">
                            <div className="w-12 h-1.5 bg-gray-200 rounded-full" />
                        </div>

                        <div className="p-8 sm:p-10 border-b-2 border-black flex items-center justify-between bg-gray-50">
                            <div>
                                <h2 className="text-3xl sm:text-4xl font-black text-black uppercase tracking-tight">{selectedContract.title}</h2>
                                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mt-1">Legally Binding Agreement • v2.0</p>
                            </div>
                            <button
                                onClick={() => setSelectedContract(null)}
                                className="p-2 hover:bg-black hover:text-white transition-all rounded-full border-2 border-black hidden sm:flex"
                                aria-label="Close"
                            >
                                <X className="w-6 h-6" />
                            </button>
                        </div>

                        <div className="p-8 sm:p-10 space-y-8 overflow-y-auto flex-1 luxury-scroll">
                            <div className="bg-gray-50 p-8 rounded-3xl border-2 border-dashed border-gray-200 font-serif text-lg leading-relaxed text-gray-700 italic">
                                {selectedContract.content.split('\n').map((para, i) => (
                                    <p key={i} className="mb-6 last:mb-0 first-letter:text-4xl first-letter:font-black first-letter:text-black first-letter:mr-1">
                                        {para}
                                    </p>
                                ))}
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                <div className={`p-6 rounded-2xl border-2 transition-all ${selectedContract.producer_signed_at ? 'bg-green-50 border-green-500' : 'bg-gray-50 border-gray-100'}`}>
                                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3">Producer Signature</p>
                                    <div className="flex items-center gap-3">
                                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${selectedContract.producer_signed_at ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-400'}`}>
                                            <CheckCircle className="w-5 h-5" />
                                        </div>
                                        <div className="flex flex-col">
                                            {selectedContract.producer_signed_at ? (
                                                <>
                                                    <span className="text-lg font-black text-black uppercase tracking-tighter leading-none">{selectedContract.producer_name}</span>
                                                    <span className="text-[9px] font-bold text-green-600 uppercase mt-1">Signed via Sungat Auth</span>
                                                </>
                                            ) : (
                                                <span className="text-sm font-black text-gray-300 uppercase italic">Awaiting Signature</span>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                <div className={`p-6 rounded-2xl border-2 transition-all ${selectedContract.talent_signed_at ? 'bg-green-50 border-green-500' : 'bg-gray-50 border-gray-100'}`}>
                                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3">Talent Signature</p>
                                    <div className="flex items-center gap-3">
                                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${selectedContract.talent_signed_at ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-400'}`}>
                                            <CheckCircle className="w-5 h-5" />
                                        </div>
                                        <div className="flex flex-col">
                                            {selectedContract.talent_signed_at ? (
                                                <>
                                                    <span className="text-lg font-black text-black uppercase tracking-tighter leading-none">{selectedContract.talent_name}</span>
                                                    <span className="text-[9px] font-bold text-green-600 uppercase mt-1">Signed via Sungat Auth</span>
                                                </>
                                            ) : (
                                                <span className="text-sm font-black text-gray-300 uppercase italic">Awaiting Signature</span>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="p-8 sm:p-10 bg-gray-50 border-t-2 border-black flex flex-col sm:flex-row gap-4">
                            <button
                                onClick={() => setSelectedContract(null)}
                                className="flex-1 py-4 bg-white border-2 border-black text-black font-black uppercase tracking-widest text-xs rounded-xl hover:bg-gray-100 transition-all shadow-brutal active:translate-y-0.5 active:shadow-none"
                            >
                                Dismiss
                            </button>
                            {((userType === 'producer' && !selectedContract.producer_signed_at) ||
                                (userType === 'talent' && !selectedContract.talent_signed_at)) && (
                                    <button
                                        onClick={async () => {
                                            try {
                                                await dashboardService.signContract(selectedContract.id, userType as 'talent' | 'producer');
                                                alert('Contract executed successfully!');
                                                setSelectedContract(null);
                                            } catch {
                                                alert('System error: Signature failed');
                                            }
                                        }}
                                        className="flex-[2] py-4 bg-black text-white font-black uppercase tracking-widest text-xs rounded-xl border-2 border-black hover:bg-green-600 hover:border-black transition-all shadow-brutal active:translate-y-0.5 active:shadow-none flex items-center justify-center gap-3"
                                    >
                                        <CheckCircle className="w-5 h-5" />
                                        Execute Digital Signature
                                    </button>
                                )}
                        </div>
                    </div>
                </div>
            )}
            {isIdentityModalOpen && (
                <IdentityVerification
                    isOpen={isIdentityModalOpen}
                    onClose={() => setIsIdentityModalOpen(false)}
                />
            )}
            {isAddTaskModalOpen && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-md z-[150] flex items-center justify-center p-4">
                    <div className="bg-void border border-white/10 rounded-2xl p-8 max-w-md w-full animate-scale-in">
                        <h3 className="text-2xl font-black text-white uppercase tracking-tighter mb-6 italic">Deploy Task</h3>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-2">Operation Objective</label>
                                <input
                                    type="text"
                                    className="w-full bg-white/5 border border-white/20 rounded-xl px-4 py-3 text-white focus:border-tv-green transition-all outline-none"
                                    placeholder="Enter task title..."
                                    value={newTaskTitle}
                                    onChange={(e) => setNewTaskTitle(e.target.value)}
                                    autoFocus
                                    onKeyDown={(e) => e.key === 'Enter' && handleAddTask()}
                                />
                            </div>
                            <div className="flex gap-4 pt-4">
                                <button
                                    onClick={() => setIsAddTaskModalOpen(false)}
                                    className="flex-1 px-4 py-3 rounded-xl border border-white/10 text-white font-black uppercase tracking-widest text-xs hover:bg-white/5 transition-all"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={handleAddTask}
                                    className="flex-1 px-4 py-3 rounded-xl bg-tv-green text-black font-black uppercase tracking-widest text-xs hover:bg-white transition-all shadow-glow-white"
                                >
                                    Deploy
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
