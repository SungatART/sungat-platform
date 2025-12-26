import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { dashboardService, AgencyTask } from '../services/dashboardService';
import { Calendar as CalendarIcon, Briefcase, MessageCircle, User, Users, TrendingUp, Globe, Search, Trophy, Flame, Target, Award, FileText, CheckCircle, X } from 'lucide-react';
import { Calendar, EventDetail, CalendarEvent, EventEditorModal } from './Calendar';
import { ApplicationTracker, Application, ApplicationDetail } from './ApplicationTracker';
import { MessagingSystem, Conversation } from './MessagingSystem';
import { CastingCallBoard, CastingCall, CastingCallDetail } from './CastingCallBoard';
import { AgencyRoster } from './AgencyRoster';
import { SungatCircle } from './SungatCircle';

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

    const [applications, setApplications] = useState<Application[]>([]);
    const [contracts, setContracts] = useState<Contract[]>([]);
    const [tasks, setTasks] = useState<AgencyTask[]>([]);
    const [loading, setLoading] = useState(true);

    const { user } = useAuth();

    useEffect(() => {
        if (!user) return;

        const fetchData = async () => {
            setLoading(true);
            try {
                const [callsData, appsData, tasksData, contractsData] = await Promise.all([
                    dashboardService.getCastingCalls(),
                    userType === 'producer'
                        ? dashboardService.getProducerApplications(user.id)
                        : dashboardService.getMyApplications(user.id),
                    dashboardService.getTasks(user.id),
                    dashboardService.getMyContracts(user.id)
                ]);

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
            } catch (error) {
                console.error('Error fetching dashboard data:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [user, userType]);

    const displayEvents = userType === 'producer' ? producerEvents : calendarEvents;
    const displayApplications = (applications.length > 0) ? applications : (userType === 'producer' ? producerApplications : mockApplications);
    const displayCastingCalls = (castingCalls.length > 0) ? castingCalls : (userType === 'producer' ? producerCastingCalls : mockCastingCalls);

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

    const handleMessage = (recipientId: string, context?: string) => {
        console.log(`Starting message with ${recipientId} regarding ${context}`);
        setActiveTab('messages');
        // In a real app, this would set the active conversation
    };

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Main Content */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Tab Navigation */}
                <div className="relative mb-8 -mx-4 px-4 sm:mx-0 sm:px-0">
                    <div className="flex gap-2 overflow-x-auto pb-4 scrollbar-hide snap-x luxury-scroll">
                        {filteredNavItems.map(tab => {
                            const Icon = tab.icon;
                            // Check if it's the active tab to apply different styles
                            const isActive = activeTab === tab.id;
                            return (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id as 'overview' | 'calendar' | 'applications' | 'messages' | 'opportunities' | 'roster' | 'community' | 'contracts')}
                                    className={`flex items-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 rounded-xl font-bold transition-all whitespace-nowrap snap-start border-2 ${isActive
                                        ? 'bg-black text-white border-black shadow-brutal translate-y-[-2px]'
                                        : 'bg-white text-gray-600 border-gray-100 hover:border-black hover:text-black'
                                        }`}
                                >
                                    <Icon className={`w-4 h-4 sm:w-5 sm:h-5 ${isActive ? 'text-white' : 'text-gray-400 group-hover:text-black'}`} />
                                    <span className="text-xs sm:text-sm uppercase tracking-tight">
                                        {/* Use shorter labels for mobile if needed, or rely on horizontal scroll */}
                                        {tab.id === 'applications' && userType === 'producer' ? 'Apps' :
                                            tab.id === 'applications' ? 'My Apps' : tab.label}
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Tab Content */}
                <div className="relative min-h-[500px]">
                    <div key={activeTab} className="animate-page-enter w-full">
                        {activeTab === 'overview' && (
                            <div className="space-y-6">
                                {/* Welcome Banner */}
                                <div className="relative bg-gradient-to-br from-black via-gray-900 to-black p-6 sm:p-8 rounded-2xl border-2 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] overflow-hidden">
                                    {/* Background Pattern */}
                                    <div className="absolute inset-0 pattern-grid-white opacity-5"></div>
                                    <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>

                                    <div className="relative z-10">
                                        <div className="flex items-start justify-between gap-4 mb-4">
                                            <div className="flex-1">
                                                <p className="text-gray-400 text-sm font-semibold mb-2 uppercase tracking-wider">
                                                    {userType === 'producer' ? 'Producer Dashboard' : 'Talent Dashboard'}
                                                </p>
                                                <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-3">
                                                    Welcome back, {userName}!
                                                </h1>
                                                <p className="text-gray-300 text-base sm:text-lg max-w-2xl">
                                                    {userType === 'producer'
                                                        ? 'Manage your productions, review applications, and discover talent.'
                                                        : 'Track your applications, discover opportunities, and grow your career.'}
                                                </p>
                                            </div>

                                            {/* Rising Star Badge */}
                                            <div className="hidden md:flex items-center gap-2 bg-gradient-to-r from-yellow-400 to-orange-500 px-4 py-2 rounded-full text-black shadow-lg">
                                                <Trophy className="w-5 h-5 fill-black" />
                                                <span className="text-sm font-black uppercase tracking-wider">Rising Star</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {loading && (
                                    <div className="flex items-center gap-3 p-4 bg-blue-50 text-blue-700 rounded-xl animate-pulse border-2 border-blue-200">
                                        <div className="w-5 h-5 border-2 border-blue-700 border-t-transparent rounded-full animate-spin"></div>
                                        <p className="font-bold">Syncing with real-time data...</p>
                                    </div>
                                )}

                                {/* Consistency Engine Row */}
                                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-page-enter stagger-1 opacity-0">
                                    {/* Consistency Streak Tracker */}
                                    <div className="lg:col-span-2 bg-white p-6 rounded-2xl border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] overflow-hidden relative group transition-transform hover:-translate-y-1 hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] duration-300">
                                        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                                            <Flame className="w-32 h-32 text-orange-600" />
                                        </div>
                                        <div className="relative z-10">
                                            <div className="flex items-center justify-between mb-6">
                                                <div>
                                                    <h3 className="text-lg sm:text-xl font-black text-black flex items-center gap-2 uppercase tracking-tight">
                                                        Consistency Engine <Flame className="w-5 h-5 text-orange-500 fill-orange-500" />
                                                    </h3>
                                                    <p className="text-gray-500 text-sm font-semibold">Your dedication is your greatest asset.</p>
                                                </div>
                                                <div className="text-right">
                                                    <span className="text-3xl sm:text-4xl font-black text-black">12</span>
                                                    <span className="text-[10px] sm:text-sm font-bold text-gray-500 block uppercase tracking-widest">Day Streak</span>
                                                </div>
                                            </div>

                                            <div className="flex justify-between gap-2 mb-6">
                                                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, i) => (
                                                    <div key={day} className="flex-1 flex flex-col items-center gap-2">
                                                        <div className={`w-full aspect-square rounded-xl border-2 flex items-center justify-center transition-all ${i < 4 ? 'bg-black border-black text-white' : 'bg-gray-50 border-gray-200 text-gray-400'}`}>
                                                            {i < 4 ? <Target className="w-5 h-5" /> : <div className="w-2 h-2 rounded-full bg-gray-200"></div>}
                                                        </div>
                                                        <span className="text-[10px] font-bold uppercase tracking-tighter">{day}</span>
                                                    </div>
                                                ))}
                                            </div>

                                            <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl border border-gray-200">
                                                <div className="flex-1">
                                                    <div className="flex justify-between text-xs font-bold uppercase tracking-widest mb-1">
                                                        <span>Dedication Index</span>
                                                        <span>94%</span>
                                                    </div>
                                                    <div className="w-full bg-gray-200 rounded-full h-2">
                                                        <div className="bg-gradient-to-r from-orange-500 to-yellow-400 h-2 rounded-full w-[94%]"></div>
                                                    </div>
                                                </div>
                                                <div className="bg-black text-white px-3 py-1 rounded-lg text-xs font-black uppercase tracking-widest">
                                                    Elite Level
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Rising Star Status */}
                                    <div className="bg-gradient-to-br from-black to-zinc-800 p-6 rounded-2xl border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] text-white relative flex flex-col justify-between overflow-hidden transition-transform hover:-translate-y-1 hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] duration-300">
                                        <div className="absolute -right-4 -top-4 opacity-20">
                                            <Trophy className="w-32 h-32" />
                                        </div>
                                        <div className="relative z-10">
                                            <h3 className="text-xl font-black flex items-center gap-2 uppercase tracking-tight mb-2">
                                                Rising Star Status <Award className="w-5 h-5 text-yellow-400" />
                                            </h3>
                                            <p className="text-zinc-400 text-sm mb-6">You're in the top 10% of consistent {userType === 'producer' ? 'producers' : 'talent'} this month.</p>
                                        </div>

                                        <div className="space-y-4 relative z-10">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center border border-white/20">
                                                    <Trophy className="w-6 h-6 text-yellow-400" />
                                                </div>
                                                <div>
                                                    <p className="text-xs font-bold text-zinc-500 uppercase tracking-widest leading-none mb-1">Current Badge</p>
                                                    <p className="font-black text-lg">Consistent Hero</p>
                                                </div>
                                            </div>
                                            <button className="w-full py-3 bg-white text-black font-black uppercase tracking-widest text-sm rounded-xl hover:bg-yellow-400 transition-colors">
                                                View Perks
                                            </button>
                                        </div>
                                    </div>
                                </div>

                                {/* Role Specific Actions */}
                                <div className="bg-black text-white p-6 rounded-2xl shadow-lg relative overflow-hidden animate-page-enter stagger-2 opacity-0">
                                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>

                                    <div className="relative z-10 w-full">
                                        <div className="flex flex-col sm:flex-row gap-4">
                                            <div className="flex-1 relative">
                                                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                                                <input
                                                    type="text"
                                                    placeholder={userType === 'producer' ? "Search for actors, models, or crew..." : "Search for auditions, roles, or gigs..."}
                                                    className="w-full bg-white/10 border border-white/20 rounded-xl pl-12 pr-4 py-3 text-white placeholder-gray-400 focus:bg-white/20 focus:border-white transition-all outline-none"
                                                    onKeyDown={(e) => {
                                                        if (e.key === 'Enter') {
                                                            setActiveTab(userType === 'producer' ? 'roster' : 'opportunities');
                                                        }
                                                    }}
                                                />
                                            </div>
                                            <button
                                                onClick={() => setActiveTab('opportunities')}
                                                className="bg-white text-black px-6 py-3 rounded-xl font-bold hover:bg-gray-200 transition-colors whitespace-nowrap"
                                            >
                                                {userType === 'producer' ? 'Post Casting Call' : 'Browse Jobs'}
                                            </button>
                                        </div>
                                    </div>
                                </div>

                                {/* Quick Stats */}
                                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 animate-page-enter stagger-3 opacity-0">
                                    <button
                                        onClick={() => setActiveTab('applications')}
                                        className="bg-white p-6 rounded-2xl border-2 border-gray-200 hover:border-black hover:shadow-lg transition-all text-left group hover:-translate-y-1 duration-300"
                                    >
                                        <div className="flex items-center justify-between mb-2">
                                            <p className="text-gray-600 font-semibold group-hover:text-black">Active Applications</p>
                                            <Briefcase className="w-5 h-5 text-gray-400 group-hover:text-black" />
                                        </div>
                                        <p className="text-2xl sm:text-3xl font-black text-gray-900">
                                            {displayApplications.filter(a => ['pending', 'reviewing', 'shortlisted'].includes(a.status)).length}
                                        </p>
                                    </button>

                                    <button
                                        onClick={() => setActiveTab('calendar')}
                                        className="bg-white p-6 rounded-2xl border-2 border-gray-200 hover:border-black hover:shadow-lg transition-all text-left group hover:-translate-y-1 duration-300"
                                    >
                                        <div className="flex items-center justify-between mb-2">
                                            <p className="text-gray-600 font-semibold group-hover:text-black">Upcoming Events</p>
                                            <CalendarIcon className="w-5 h-5 text-gray-400 group-hover:text-black" />
                                        </div>
                                        <p className="text-2xl sm:text-3xl font-black text-gray-900">{displayEvents.length}</p>
                                    </button>

                                    <button
                                        onClick={() => setActiveTab('messages')}
                                        className="bg-white p-6 rounded-2xl border-2 border-gray-200 hover:border-black hover:shadow-lg transition-all text-left group hover:-translate-y-1 duration-300"
                                    >
                                        <div className="flex items-center justify-between mb-2">
                                            <p className="text-gray-600 font-semibold group-hover:text-black">Unread Messages</p>
                                            <MessageCircle className="w-5 h-5 text-gray-400 group-hover:text-black" />
                                        </div>
                                        <p className="text-2xl sm:text-3xl font-black text-gray-900">
                                            {mockConversations.reduce((sum, conv) => sum + conv.unreadCount, 0)}
                                        </p>
                                    </button>

                                    <button
                                        onClick={() => setActiveTab('opportunities')}
                                        className="bg-white p-6 rounded-2xl border-2 border-gray-200 hover:border-black hover:shadow-lg transition-all text-left group hover:-translate-y-1 duration-300"
                                    >
                                        <div className="flex items-center justify-between mb-2">
                                            <p className="text-gray-600 font-semibold group-hover:text-black">
                                                {userType === 'producer' ? 'Active Projects' : 'New Opportunities'}
                                            </p>
                                            <TrendingUp className="w-5 h-5 text-gray-400 group-hover:text-black" />
                                        </div>
                                        <p className="text-2xl sm:text-3xl font-black text-gray-900">{displayCastingCalls.length}</p>
                                    </button>
                                </div>

                                {/* Recent Activity */}
                                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-page-enter stagger-4 opacity-0">
                                    {/* Upcoming Schedule */}
                                    <div className="bg-white p-6 rounded-2xl border-2 border-gray-200 hover:shadow-md transition-shadow">
                                        <div className="flex items-center justify-between mb-4">
                                            <h3 className="text-xl font-black text-gray-900">Schedule</h3>
                                            <button
                                                onClick={() => setActiveTab('calendar')}
                                                className="text-sm font-bold text-gray-600 hover:text-black transition-colors hover:underline"
                                            >
                                                View All
                                            </button>
                                        </div>
                                        <div className="space-y-3">
                                            {displayEvents.slice(0, 3).map(event => (
                                                <div
                                                    key={event.id}
                                                    className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 cursor-pointer transition-colors"
                                                    onClick={() => setSelectedEvent(event)}
                                                >
                                                    <div className="w-12 h-12 bg-black text-white rounded-lg flex flex-col items-center justify-center flex-shrink-0">
                                                        <p className="text-xs font-bold">{event.date.toLocaleDateString('en-US', { month: 'short' })}</p>
                                                        <p className="text-lg font-black">{event.date.getDate()}</p>
                                                    </div>
                                                    <div className="flex-1 min-w-0">
                                                        <p className="font-bold text-gray-900 truncate">{event.title}</p>
                                                        <p className="text-sm text-gray-600">{event.startTime}</p>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Recent Applications */}
                                    <div className="bg-white p-6 rounded-2xl border-2 border-gray-200 hover:shadow-md transition-shadow">
                                        <div className="flex items-center justify-between mb-4">
                                            <h3 className="text-xl font-black text-gray-900">
                                                {userType === 'producer' ? 'Applicants' : 'Applications'}
                                            </h3>
                                            <button
                                                onClick={() => setActiveTab('applications')}
                                                className="text-sm font-bold text-gray-600 hover:text-black transition-colors hover:underline"
                                            >
                                                View All
                                            </button>
                                        </div>
                                        <div className="space-y-3">
                                            {displayApplications.slice(0, 3).map(app => (
                                                <div
                                                    key={app.id}
                                                    className="p-3 bg-gray-50 rounded-lg hover:bg-gray-100 cursor-pointer transition-colors"
                                                    onClick={() => setSelectedApplication(app)}
                                                >
                                                    <p className="font-bold text-gray-900 truncate">{app.projectTitle}</p>
                                                    <div className="flex items-center justify-between mt-2">
                                                        <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider ${app.status === 'shortlisted' ? 'bg-purple-100 text-purple-800' :
                                                            app.status === 'reviewing' ? 'bg-blue-100 text-blue-800' :
                                                                'bg-yellow-100 text-yellow-800'
                                                            }`}>
                                                            {app.status}
                                                        </span>
                                                        <span className="text-[10px] text-gray-500 font-bold">
                                                            {app.appliedDate.toLocaleDateString()}
                                                        </span>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Daily Tasks */}
                                    <div className="bg-white p-6 rounded-2xl border-2 border-gray-200 hover:shadow-md transition-shadow">
                                        <div className="flex items-center justify-between mb-4">
                                            <h3 className="text-xl font-black text-gray-900">Daily Tasks</h3>
                                            {tasks.length > 0 && (
                                                <span className="bg-black text-white px-2 py-0.5 rounded text-xs font-bold">
                                                    {tasks.filter(t => !t.completed).length} Pending
                                                </span>
                                            )}
                                        </div>
                                        <div className="space-y-3">
                                            {tasks.length > 0 ? tasks.slice(0, 3).map(task => (
                                                <div
                                                    key={task.id}
                                                    className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl group hover:bg-black hover:text-white transition-all cursor-pointer border border-transparent hover:border-black"
                                                    onClick={() => {
                                                        dashboardService.toggleTask(task.id, !task.completed);
                                                        setTasks(prev => prev.map(t => t.id === task.id ? { ...t, completed: !task.completed } : t));
                                                    }}
                                                >
                                                    <div className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${task.completed ? 'bg-green-500 border-green-500 text-white' : 'border-gray-300 group-hover:border-white/50'}`}>
                                                        {task.completed && <div className="w-2 h-2 bg-white rounded-full"></div>}
                                                    </div>
                                                    <div className="flex-1 min-w-0">
                                                        <p className={`font-bold text-sm truncate ${task.completed ? 'line-through opacity-50' : ''}`}>{task.title}</p>
                                                        <p className={`text-[10px] uppercase font-bold ${task.completed ? 'opacity-30' : 'text-gray-400 group-hover:text-white/70'}`}>{task.due_time || 'No deadline'}</p>
                                                    </div>
                                                </div>
                                            )) : (
                                                <div className="text-center py-8 bg-gray-50 rounded-xl border border-dashed border-gray-200">
                                                    <p className="text-gray-400 font-bold text-xs uppercase tracking-widest">No tasks today</p>
                                                </div>
                                            )}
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
                            <div className="space-y-6">
                                <div className="flex items-center justify-between mb-2">
                                    <div>
                                        <h2 className="text-3xl font-black text-black uppercase tracking-tight">Your Contracts</h2>
                                        <p className="text-gray-500 font-semibold italic">Manage your agreements and legal documents.</p>
                                    </div>
                                    <div className="bg-black text-white px-4 py-2 rounded-xl font-black text-sm uppercase tracking-widest shadow-brutal">
                                        {contracts.length} Total
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                    {contracts.length > 0 ? contracts.map(contract => (
                                        <div
                                            key={contract.id}
                                            className="bg-white p-6 rounded-2xl border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1 hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] transition-all cursor-pointer group"
                                            onClick={() => setSelectedContract(contract)}
                                        >
                                            <div className="flex items-center justify-between mb-4">
                                                <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center group-hover:bg-black transition-colors">
                                                    <FileText className="w-6 h-6 text-black group-hover:text-white transition-colors" />
                                                </div>
                                                <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border-2 ${contract.status === 'signed' ? 'bg-green-50 border-green-500 text-green-700' :
                                                    contract.status === 'sent' ? 'bg-blue-50 border-blue-500 text-blue-700' :
                                                        contract.status === 'cancelled' ? 'bg-red-50 border-red-500 text-red-700' :
                                                            'bg-gray-50 border-gray-500 text-gray-700'
                                                    }`}>
                                                    {contract.status}
                                                </span>
                                            </div>
                                            <h3 className="text-xl font-black text-black mb-2 line-clamp-1 uppercase tracking-tight">{contract.title}</h3>
                                            <div className="space-y-2 mb-6">
                                                <p className="text-sm text-gray-500 font-bold flex items-center gap-2">
                                                    <User className="w-4 h-4" />
                                                    {userType === 'producer' ? `Talent: ${contract.talent_name}` : `Producer: ${contract.producer_name}`}
                                                </p>
                                                <p className="text-sm text-gray-500 font-bold flex items-center gap-2">
                                                    <CalendarIcon className="w-4 h-4" />
                                                    Updated {new Date(contract.updated_at).toLocaleDateString()}
                                                </p>
                                            </div>
                                            <button className="w-full py-3 bg-black text-white font-black uppercase tracking-widest text-xs rounded-xl hover:bg-gray-800 transition-colors">
                                                View Document
                                            </button>
                                        </div>
                                    )) : (
                                        <div className="col-span-full py-20 bg-white rounded-2xl border-4 border-dashed border-gray-100 flex flex-col items-center justify-center text-center px-4">
                                            <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-6">
                                                <FileText className="w-10 h-10 text-gray-300" />
                                            </div>
                                            <h3 className="text-2xl font-black text-black mb-2 uppercase tracking-tight">No Contracts Found</h3>
                                            <p className="text-gray-500 font-semibold max-w-sm">When you have agreements or bookings, they will appear here for your review and signature.</p>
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
        </div >
    );
}
