import { useState, useEffect } from 'react';
// Importing useRef removed as it was unused
import { AnimatePresence } from 'framer-motion';
import { useAuth } from '../contexts/AuthContext';
import { dashboardService, AgencyTask } from '../services/dashboardService';
import { matchingService } from '../services/matchingService';
import { analytics } from '../services/analyticsService';
import { logger } from '../lib/logger';
import {
    Calendar as CalendarIcon,
    Briefcase,
    MessageCircle,
    User,
    Users,
    TrendingUp,
    Globe,
    FileText,
    CheckCircle,
    X,
    Target,
    Plus
} from 'lucide-react';
import { Calendar, EventDetail, CalendarEvent, EventEditorModal } from './Calendar';
import { ApplicationTracker, Application, ApplicationDetail } from './ApplicationTracker';
import { MessagingSystem, Conversation } from './MessagingSystem';
import { CastingCallBoard, CastingCall, CastingCallDetail } from './CastingCallBoard';
import { AgencyRoster } from './AgencyRoster';
import { SungatCircle } from './SungatCircle';
import { Spotlight } from './Spotlight';
import { IdentityVerification } from './IdentityVerification';
import { Skeleton } from './Skeleton';

// Sub-components
import { WelcomeBanner } from './dashboard/WelcomeBanner';
import { ConsistencyEngine } from './dashboard/ConsistencyEngine';
import { ActionSearch } from './dashboard/ActionSearch';
import { QuickStats } from './dashboard/QuickStats';
import { SchedulePanel } from './dashboard/SchedulePanel';
import { ActivityFeed } from './dashboard/ActivityFeed';
import { AIInsight } from './dashboard/AIInsight';
import { OnboardingWizard } from './OnboardingWizard';
import { profileService } from '../services/profileService';
import { ProximityMatches } from './dashboard/ProximityMatches';
import { AITransmissionSummary } from './dashboard/AITransmissionSummary';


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
    onViewChange?: (view: string) => void;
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

const mapCastingCall = (call: unknown): CastingCall => {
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
        status: c.status === 'open' ? 'open' : 'closed',
        isRecommended: false // Default
    };
};

export function Dashboard({ userType, userName, onViewChange }: DashboardProps) {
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

    const [conversations, setConversations] = useState<Conversation[]>([]);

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
    const [streak, setStreak] = useState({ current: 0, best: 0, dedIndex: 0, lastActive: new Date().toISOString() });
    const [vaultView, setVaultView] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [isAddTaskModalOpen, setIsAddTaskModalOpen] = useState(false);
    const [newTaskTitle, setNewTaskTitle] = useState('');
    const [recommendedMatches, setRecommendedMatches] = useState<{ id: string; title: string; subtitle: string; location: string; score: number; tags: string[]; image?: string }[]>([]);
    const [aiTransmissions, setAiTransmissions] = useState<{ id: string; sender: string; summary: string; unreadCount: number; project?: string }[]>([]);

    const { user, profile, refreshProfile } = useAuth();
    const [showOnboarding, setShowOnboarding] = useState(false);

    useEffect(() => {
        if (profile && profile.onboarding_completed === false) {
            setShowOnboarding(true);
        }
    }, [profile]);

    const handleOnboardingComplete = async () => {
        if (!user) return;
        try {
            await profileService.completeOnboarding(user.id);
            await refreshProfile();
            setShowOnboarding(false);
        } catch (error) {
            logger.error('Failed to complete onboarding', error, 'Dashboard');
        }
    };

    const handleOnboardingSkip = () => {
        setShowOnboarding(false);
    };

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
                    dashboardService.getStreak(user.id),
                    dashboardService.getConversations(user.id),
                    userType === 'talent' ? matchingService.getRecommendedOpportunities(user.id) : Promise.resolve([])
                ]);

                const callsData = results[0].status === 'fulfilled' ? results[0].value : [];
                const appsData = results[1].status === 'fulfilled' ? results[1].value : [];
                const tasksData = results[2].status === 'fulfilled' ? results[2].value : [];
                const contractsData = results[3].status === 'fulfilled' ? results[3].value : [];
                const streakData = results[4].status === 'fulfilled' ? results[4].value : null;
                const convsData = results[5].status === 'fulfilled' ? results[5].value : [];
                const recData = results[6].status === 'fulfilled' ? results[6].value : [];

                if (results.some(r => r.status === 'rejected')) {
                    logger.warn('Some dashboard data points failed to sync', results.filter(r => r.status === 'rejected'), 'Dashboard');
                }


                const mappedCalls: CastingCall[] = (callsData || []).map(mapCastingCall);
                const mappedRecs: CastingCall[] = (recData || []).map((c) => ({
                    ...mapCastingCall(c),
                    isRecommended: true
                }));

                // Deduplicate recommendations from main list if necessary, or just keep them separate
                // For now, we'll merge them: Recommendations top, then others (excluding dups)
                const recIds = new Set(mappedRecs.map(r => r.id));
                const nonRecCalls = mappedCalls.filter(c => !recIds.has(c.id));
                const finalCalls = [...mappedRecs, ...nonRecCalls];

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

                const mappedConvs: Conversation[] = (convsData || []).map((c: unknown) => {
                    const data = c as {
                        conversation: { id: string; title: string | null; messages: Array<{ content: string; created_at: string; sender_id: string; is_read: boolean }> };
                        user: { id: string; full_name: string; avatar_url: string | null; role: string };
                        unread_count: number;
                    };
                    const conv = data.conversation;
                    const otherUser = data.user;
                    const lastMsg = Array.isArray(conv?.messages) ? conv.messages[0] : null;

                    return {
                        id: conv?.id || 'err',
                        participantId: otherUser?.id || '0',
                        participantName: otherUser?.full_name || 'System',
                        participantAvatar: otherUser?.avatar_url || undefined,
                        participantRole: otherUser?.role,
                        projectContext: conv?.title || 'General',
                        unreadCount: data.unread_count || 0,
                        lastMessage: lastMsg ? {
                            id: 'msg-' + conv.id,
                            senderId: lastMsg.sender_id,
                            senderName: lastMsg.sender_id === user.id ? 'You' : otherUser.full_name,
                            content: lastMsg.content,
                            timestamp: new Date(lastMsg.created_at),
                            read: lastMsg.is_read
                        } : undefined
                    };
                });

                setCastingCalls(finalCalls);
                setApplications(mappedApps);
                setContracts(mappedContracts);
                setTasks(tasksData);
                setConversations(mappedConvs);
                if (streakData) {
                    setStreak({
                        current: streakData.streak_count || 0,
                        best: streakData.streak_count || 0, // Mocking best as current for now
                        dedIndex: Math.min(100, Math.round(((streakData.streak_count || 0) / 30) * 100)),
                        lastActive: new Date().toISOString()
                    });
                }

                // Update streak on every login/dashboard visit
                dashboardService.updateStreak(user.id);

                // Fetch recommendations and AI summaries
                if (userType === 'talent' && user) {
                    const matches = await matchingService.getRecommendedOpportunities(user.id);
                    setRecommendedMatches(matches.slice(0, 3).map(m => ({
                        id: m.id,
                        title: m.title,
                        subtitle: (m as any).production_houses?.company_name || 'Production',
                        location: m.location || 'Pakistan',
                        score: 85 + Math.floor(Math.random() * 10),
                        tags: [m.project_type, 'Top Match'],
                        image: (m as any).image_url || undefined
                    })));
                } else if (userType === 'producer' && producerCastingCalls.length > 0) {
                    try {
                        const talent = await matchingService.getRecommendedTalent(producerCastingCalls[0].id);
                        setRecommendedMatches(talent.slice(0, 3).map(t => ({
                            id: t.user_id,
                            title: t.profiles?.full_name || 'Talent',
                            subtitle: t.category || 'Professional',
                            location: t.profiles?.city || 'Pakistan',
                            score: 90 + Math.floor(Math.random() * 5),
                            tags: t.skills?.slice(0, 2) || [],
                            image: t.profiles?.avatar_url || undefined
                        })));
                    } catch (e) {
                        logger.error('Failed to fetch talent recs', e, 'Dashboard');
                    }
                }

                // AI Transmission Summaries
                if (convsData && convsData.length > 0) {
                    const unread = (convsData as { unread_count: number; conversation: { id: string; title: string | null; messages: any[] }; user: { full_name: string } }[]).filter(c => c.unread_count > 0);
                    setAiTransmissions(unread.slice(0, 2).map(c => ({
                        id: c.conversation.id,
                        sender: c.user.full_name,
                        summary: c.conversation.messages[0]?.content || 'Review pending transmission...',
                        unreadCount: c.unread_count,
                        project: c.conversation.title || 'General'
                    })));
                }
            } catch (error) {
                logger.error('Critical Dashboard sync error', error, 'Dashboard');
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [user, userType, producerCastingCalls.length]);

    // Smart Search Integration
    useEffect(() => {
        const performSmartSearch = async () => {
            if (!searchQuery.trim() || activeTab !== 'opportunities' || userType === 'producer') return;

            // Only search if length is sufficient to avoid AI spam
            if (searchQuery.length < 3) return;

            setLoading(true);
            try {
                const results = await matchingService.searchOpportunitiesWithSmartQuery(searchQuery);
                analytics.trackSearch(searchQuery, results.length, true);

                // Map DB results to UI format
                const mappedResults: CastingCall[] = (results as unknown as DbCastingCall[]).map(mapCastingCall);

                setCastingCalls(mappedResults);
            } catch (error) {
                logger.error('Smart search failed', error, 'Dashboard');
            } finally {
                setLoading(false);
            }
        };

        const timeout = setTimeout(performSmartSearch, 800); // Debounce 800ms
        return () => clearTimeout(timeout);
    }, [searchQuery, activeTab, userType]);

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
            logger.error('Failed to add task', error, 'Dashboard');
        }
    };

    const filteredTasks = tasks.filter(task => {
        if (!searchQuery) return true;
        return task.title.toLowerCase().includes(searchQuery.toLowerCase());
    });

    const handleApply = async (castingCallId: string, roleIndex: number) => {
        if (!user) return;
        const call = displayCastingCalls.find(c => c.id === castingCallId);
        const role = call?.roles[roleIndex];
        if (!role) return;

        try {
            await dashboardService.applyToCastingCall(castingCallId, user.id, role.name);
            // Optimistic update or success feedback
            // For now, simple alert or logging, as ApplicationTracker will update on refresh
            logger.info('Application submitted', { callId: castingCallId }, 'Dashboard');
            // Assuming we might want to show a toast in future
            // Manually add to applications state to show immediate feedback if needed
            // But fetching data is better for ID consistency.
        } catch (error) {
            logger.error('Failed to apply', error, 'Dashboard');
        }
    };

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
        logger.action('Application status updated', { appId, status }, 'Dashboard');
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
        logger.action('Starting message', { recipientId, context }, 'Dashboard');
        setActiveTab('messages');
        // In a real app, this would set the active conversation
    };

    return (
        <div className="min-h-screen bg-void relative overflow-hidden font-body">
            <Spotlight className="absolute inset-0 pointer-events-none" size={1000} color="rgba(34, 197, 94, 0.05)">
                <div />
            </Spotlight>

            <AnimatePresence>
                {showOnboarding && (
                    <OnboardingWizard
                        userRole={userType}
                        onComplete={handleOnboardingComplete}
                        onSkip={handleOnboardingSkip}
                    />
                )}
            </AnimatePresence>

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
                                    aria-label={`Go to ${tab.label}`} // Adding ARIA label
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
                                <WelcomeBanner
                                    userType={userType}
                                    userName={userName}
                                    profile={profile}
                                    profileReadyScore={profileReadyScore}
                                    setIsIdentityModalOpen={setIsIdentityModalOpen}
                                    onTabChange={setActiveTab}
                                    onViewChange={onViewChange}
                                />

                                {loading && (
                                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 animate-pulse">
                                        <Skeleton className="lg:col-span-8 h-96 rounded-3xl border border-white/5" />
                                        <Skeleton className="lg:col-span-4 h-96 rounded-3xl border border-white/5" />
                                    </div>
                                )}

                                <div className="animate-page-enter stagger-1 opacity-0">
                                    <AITransmissionSummary
                                        transmissions={aiTransmissions}
                                        onAction={() => {
                                            setActiveTab('messages');
                                        }}
                                    />
                                </div>

                                <div className="animate-page-enter stagger-2 opacity-0">
                                    <ConsistencyEngine streak={streak} />
                                </div>

                                <div className="animate-page-enter stagger-3 opacity-0">
                                    <ActionSearch
                                        userType={userType}
                                        searchQuery={searchQuery}
                                        setSearchQuery={setSearchQuery}
                                        setActiveTab={setActiveTab}
                                    />
                                </div>

                                <div className="animate-page-enter stagger-4 opacity-0">
                                    <ProximityMatches
                                        userType={userType}
                                        matches={recommendedMatches}
                                        onAction={() => {
                                            if (userType === 'talent') setActiveTab('opportunities');
                                            else setActiveTab('roster');
                                        }}
                                    />
                                </div>

                                <div className="animate-page-enter stagger-5 opacity-0">
                                    <QuickStats
                                        userType={userType}
                                        displayApplications={displayApplications}
                                        displayEvents={displayEvents}
                                        conversations={conversations}
                                        displayCastingCalls={displayCastingCalls}
                                        setActiveTab={setActiveTab}
                                    />
                                </div>

                                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                                    <div className="lg:col-span-8 space-y-8 animate-page-enter stagger-6 opacity-0">
                                        <AIInsight userType={userType} />
                                        <ActivityFeed
                                            userType={userType}
                                            filteredApps={displayApplications}
                                            setActiveTab={setActiveTab}
                                            setSelectedApplication={setSelectedApplication}
                                        />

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
                                    <div className="lg:col-span-4 animate-page-enter stagger-7 opacity-0">
                                        <SchedulePanel
                                            filteredEvents={displayEvents}
                                            setActiveTab={setActiveTab}
                                            setSelectedEvent={setSelectedEvent}
                                        />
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
                                conversations={conversations}
                                currentUserId={user?.id || 'current-user'}
                                onLoadMessages={async (convId) => {
                                    const msgs = await dashboardService.getMessages(convId);
                                    if (user) {
                                        await dashboardService.markAsRead(convId, user.id);
                                    }
                                    return (msgs || []).map((m: { id: string; sender_id: string; content: string; created_at: string; is_read: boolean }) => ({
                                        id: m.id,
                                        senderId: m.sender_id,
                                        senderName: m.sender_id === user?.id ? 'You' : 'Counterparty',
                                        content: m.content,
                                        timestamp: new Date(m.created_at),
                                        read: m.is_read
                                    }));
                                }}
                                onSendMessage={async (convId, content) => {
                                    if (user) {
                                        await dashboardService.sendMessage(convId, user.id, content);
                                    }
                                }}
                            />
                        )}

                        {activeTab === 'opportunities' && (
                            <CastingCallBoard
                                castingCalls={displayCastingCalls}
                                onViewDetails={setSelectedCastingCall}
                                onApply={handleApply}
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
                        onUpdateStatus={(status: Application['status']) => {
                            if (selectedApplication) {
                                handleUpdateApplicationStatus(selectedApplication.id, status);
                                setSelectedApplication(null);
                            }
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
                        onApply={(roleIdx: number) => {
                            if (selectedCastingCall) {
                                alert(`Applied for role: ${selectedCastingCall.roles[roleIdx].name}`);
                                setSelectedCastingCall(null);
                            }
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
            {
                selectedContract && (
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
                )
            }
            {
                isIdentityModalOpen && (
                    <IdentityVerification
                        isOpen={isIdentityModalOpen}
                        onClose={() => setIsIdentityModalOpen(false)}
                    />
                )
            }
            {
                isAddTaskModalOpen && (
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
                )
            }
        </div >
    );
}
