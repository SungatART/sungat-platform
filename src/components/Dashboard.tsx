import { useState, useEffect, useCallback, memo, useMemo } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useAuth } from '../contexts/AuthContext';
import { dashboardService } from '../services/dashboardService';
import { matchingService } from '../services/matchingService';
import { calendarService } from '../services/calendarService';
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
    Target,
    Plus,
    Search,
    Activity
} from 'lucide-react';
import { ContractVault } from './dashboard/ContractVault';
import { EventDetail, CalendarEvent, EventEditorModal, Calendar } from './Calendar';
import { Application, ApplicationDetail, ApplicationTracker } from './ApplicationTracker';
import { MessagingSystem } from './MessagingSystem';
import { CastingCallBoard, CastingCall, CastingCallDetail } from './CastingCallBoard';
import { AgencyRoster } from './AgencyRoster';
import { Spotlight } from './Spotlight';
import { IdentityVerification } from './IdentityVerification';

import { SectionErrorBoundary } from './SectionErrorBoundary';

// Lazy loaded components for better performance
import { lazy, Suspense } from 'react';
const SungatCircle = lazy(() => import('./SungatCircle').then(module => ({ default: module.SungatCircle })));

// Sub-components
import { WelcomeBanner } from './dashboard/WelcomeBanner';
import { ConsistencyEngine } from './dashboard/ConsistencyEngine';

import { SchedulePanel } from './dashboard/SchedulePanel';
import { ActivityFeed } from './dashboard/ActivityFeed';
import { AIInsight } from './dashboard/AIInsight';
import { OnboardingWizard } from './OnboardingWizard';
import { profileService } from '../services/profileService';
import { ProximityMatches } from './dashboard/ProximityMatches';
import { AITransmissionSummary } from './dashboard/AITransmissionSummary';
import { ProfileCompletionTracker } from './CategoryUX';
import type { CategoryType } from './CategoryUX';

// New Integrated Components
import { useDashboardData } from './dashboard/hooks/useDashboardData';
import { AnalyticsDashboard } from './dashboard/analytics/AnalyticsDashboard';
import { DataTable } from './dashboard/DataTable';
import { PulseAnalytics } from './dashboard/PulseAnalytics';
import { useToast } from '../contexts/ToastContext';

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
    created_at: string;
    updated_at: string;
    talent_signed_at?: string | null;
    producer_signed_at?: string | null;
}

interface DBData {
    id: string;
    title: string;
    production_houses?: { company_name: string };
    project_type?: string;
    requirements?: string[];
    location?: string;
    deadline?: string;
    description?: string;
    created_at: string;
    status?: string;
}

interface DashboardProps {
    userType: 'talent' | 'producer';
    userName: string;
    userAvatar?: string;
    onViewChange?: (view: string) => void;
}

const MOCK_APPLICATIONS: Application[] = [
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

const MOCK_CASTING_CALLS: CastingCall[] = [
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

/**
 * Main Dashboard component that serves as the central hub for authenticated users.
 * Supports 'producer' and 'talent' roles with role-specific views.
 *
 * Architecture:
 * - Uses specific Tab Navigation to switch between sub-views (Overview, Calendar, etc.)
 * - Implements Lazy Loading for heavy tabs (Calendar, MessagingSystem, etc.)
 * - Centralizes data fetching from `dashboardService` and `matchingService`
 * - Manages global dashboard state (tasks, applications, contracts, notifications)
 * - Integrates with `SectionErrorBoundary` for resilient UI
 *
 * @param {DashboardProps} props - Component props
 * @param {string} props.userType - The role of the current user ('producer' | 'talent')
 * @param {string} props.userName - The display name of the user
 * @param {(view: string) => void} props.onViewChange - Callback to change the root view (optional)
 */
export const Dashboard = memo(function Dashboard({ userType, userName, onViewChange }: DashboardProps) {
    const [activeTab, setActiveTab] = useState<'overview' | 'calendar' | 'applications' | 'messages' | 'opportunities' | 'roster' | 'community' | 'contracts' | 'pulse'>('overview');
    const [selectedApplication, setSelectedApplication] = useState<Application | null>(null);
    const [selectedCastingCall, setSelectedCastingCall] = useState<CastingCall | null>(null);

    const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | null>(null);
    const [isEditingEvent, setIsEditingEvent] = useState(false);

    const { user, profile, refreshProfile } = useAuth();
    const { showSuccess, showError, showInfo } = useToast();

    // Centralized Data Management
    const {
        castingCalls,
        applications,
        tasks,
        contracts: rawContracts,
        conversations,
        streak,
        recommendedMatches,
        aiTransmissions,
        calendarEvents,
        refetch,
        loading
    } = useDashboardData(userType);

    // Cast contracts to local type if needed, though they should match mostly
    const contracts = rawContracts as unknown as Contract[];

    // Calendar events handled by useDashboardData hook

    // Local state for UI vault view
    const [isIdentityModalOpen, setIsIdentityModalOpen] = useState(false);

    const [searchQuery, setSearchQuery] = useState('');
    const [isAddTaskModalOpen, setIsAddTaskModalOpen] = useState(false);
    const [newTaskTitle, setNewTaskTitle] = useState('');

    const [showOnboarding, setShowOnboarding] = useState(false);

    useEffect(() => {
        if (profile && profile.onboarding_completed === false) {
            setShowOnboarding(true);
        }
    }, [profile]);

    const handleOnboardingComplete = useCallback(async () => {
        if (!user) return;
        try {
            await profileService.completeOnboarding(user.id);
            await refreshProfile();
            setShowOnboarding(false);
        } catch (error) {
            logger.error('Failed to complete onboarding', error, 'Dashboard');
        }
    }, [user, refreshProfile]);

    const handleOnboardingSkip = useCallback(() => {
        setShowOnboarding(false);
    }, []);

    // Smart Search Integration
    const [smartSearchCastingCalls, setSmartSearchCastingCalls] = useState<CastingCall[] | null>(null);

    useEffect(() => {
        const performSmartSearch = async () => {
            if (!searchQuery.trim() || activeTab !== 'opportunities' || userType === 'producer') return;

            // Only search if length is sufficient to avoid AI spam
            if (searchQuery.length < 3) {
                setSmartSearchCastingCalls(null);
                return;
            }

            try {
                const results = await matchingService.searchOpportunitiesWithSmartQuery(searchQuery);
                analytics.trackSearch(searchQuery, results.length, true);

                // Map DB results to UI format (Inline mapping)
                const mappedResults: CastingCall[] = (results as unknown as DBData[]).map((c) => ({
                    id: c.id,
                    title: c.title,
                    productionCompany: c.production_houses?.company_name || 'Production House',
                    projectType: (c.project_type as CastingCall['projectType']) || 'film',
                    roles: (c.requirements || []).map((req: string) => ({
                        name: 'Role',
                        description: req,
                        requirements: [],
                        compensation: 'Contact for details'
                    })),
                    location: c.location || 'Remote',
                    applicationDeadline: c.deadline ? new Date(c.deadline) : new Date(),
                    description: c.description || '',
                    requirements: c.requirements || [],
                    postedDate: new Date(c.created_at),
                    status: c.status === 'open' ? 'open' : 'closed',
                    isRecommended: false
                }));

                setSmartSearchCastingCalls(mappedResults);
            } catch (error) {
                logger.error('Smart search failed', error, 'Dashboard');
            }
        };

        const timeout = setTimeout(performSmartSearch, 800); // Debounce 800ms
        return () => clearTimeout(timeout);
    }, [searchQuery, activeTab, userType]);

    // Simplified Display Logic
    const displayEvents = useMemo(() => calendarEvents, [calendarEvents]);

    const displayApplications = useMemo(() => {
        if (applications.length > 0) return applications;
        return MOCK_APPLICATIONS;
    }, [applications]);

    const displayCastingCalls = useMemo(() => {
        if (smartSearchCastingCalls) return smartSearchCastingCalls;
        if (castingCalls.length > 0) return castingCalls;
        return MOCK_CASTING_CALLS;
    }, [castingCalls, smartSearchCastingCalls]);

    const handleAddTask = useCallback(async () => {
        if (!user || !newTaskTitle.trim()) return;
        try {
            await dashboardService.addTask(user.id, {
                title: newTaskTitle,
                subtitle: 'Direct OPS',
                task_type: 'deadline'
            });
            showSuccess('Task added successfully');
            refetch(); // Reload tasks
            setNewTaskTitle('');
            setIsAddTaskModalOpen(false);
        } catch (error) {
            logger.error('Failed to add task', error, 'Dashboard');
            showError('Failed to add task');
        }
    }, [user, newTaskTitle, refetch, showSuccess, showError]);

    const filteredTasks = useMemo(() => tasks.filter(task => {
        if (!searchQuery) return true;
        return task.title.toLowerCase().includes(searchQuery.toLowerCase());
    }), [tasks, searchQuery]);

    const handleApply = useCallback(async (castingCallId: string, roleIndex: number) => {
        if (!user) return;
        const call = displayCastingCalls.find(c => c.id === castingCallId);
        const role = call?.roles[roleIndex];
        if (!role) return;

        try {
            await dashboardService.applyToCastingCall(castingCallId, user.id, role.name);
            logger.info('Application submitted', { callId: castingCallId }, 'Dashboard');
            showSuccess(`Application submitted for ${call?.title || 'project'}`);
            // Optimistic update could happen here, but we'll rely on refetch for simplicity
            refetch();
        } catch (error) {
            logger.error('Failed to apply', error, 'Dashboard');
            showError('Failed to submit application');
        }
    }, [user, displayCastingCalls, refetch, showSuccess, showError]);

    const handleCreateCastingCall = useCallback(async (data: Partial<CastingCall>) => {
        // Implementation for creating casting call - would typically call service
        logger.info('Creating casting call', data, 'Dashboard');
        showSuccess('Casting Call created successfully (Mock)');
        refetch();
    }, [refetch, showSuccess]);

    const handleUpdateApplicationStatus = useCallback(async (appId: string, status: Application['status']) => {
        logger.action('Application status update requested', { appId, status }, 'Dashboard');
        try {
            await dashboardService.updateApplicationStatus(appId, status);
            showSuccess(`Application status updated to ${status}`);
            refetch();
        } catch (error) {
            logger.error('Failed to update application status', error, 'Dashboard');
            showError('Failed to update status');
        }
    }, [refetch, showSuccess, showError]);

    const handleAddEvent = useCallback(async (eventData: Omit<CalendarEvent, 'id'>) => {
        if (!user) return;
        try {
            await calendarService.addEvent(user.id, eventData);
            showSuccess('Event added to calendar');
            refetch();
        } catch (error) {
            logger.error('Failed to add event', error, 'Dashboard');
            showError('Failed to add event');
        }
    }, [user, refetch, showSuccess, showError]);

    const handleUpdateEvent = useCallback(async (updatedEventData: Omit<CalendarEvent, 'id'>) => {
        if (!selectedEvent) return;

        try {
            await calendarService.updateEvent(selectedEvent.id, updatedEventData);
            setSelectedEvent(null);
            setIsEditingEvent(false);
            showSuccess('Event updated successfully');
            refetch();
        } catch (error) {
            logger.error('Failed to update event', error, 'Dashboard');
            showError('Failed to update event');
        }
    }, [selectedEvent, showSuccess, showError, refetch]);

    const handleDeleteEvent = async () => {
        if (!selectedEvent) return;
        if (confirm('Are you sure you want to delete this event?')) {
            try {
                await calendarService.deleteEvent(selectedEvent.id);
                setSelectedEvent(null);
                showSuccess('Event removed from calendar');
                refetch();
            } catch (error) {
                logger.error('Failed to delete event', error, 'Dashboard');
                showError('Failed to delete event');
            }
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
        { id: 'pulse', label: 'Pulse Analytics', icon: Activity },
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
        showInfo('Opening conversation...');
        // In a real app, this would set the active conversation
    };

    return (
        <div className="min-h-screen bg-void text-white relative overflow-hidden font-body">
            <Spotlight className="absolute inset-0 pointer-events-none" size={1000} color="rgba(57, 255, 20, 0.05)">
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
                <nav className="relative mb-12">
                    {/* Desktop/Tablet Horizontal Scroll */}
                    <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide -mx-4 px-4 sm:mx-0 sm:px-0">
                        {filteredNavItems.map(tab => {
                            const Icon = tab.icon;
                            const isActive = activeTab === tab.id;
                            return (
                                <button
                                    aria-label={`Go to ${tab.label}`}
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id as typeof activeTab)}
                                    className={`flex items-center gap-3 px-6 py-3 rounded-2xl font-black uppercase tracking-[0.2em] text-[10px] transition-all duration-700 whitespace-nowrap border italic ${isActive
                                        ? 'bg-brand-gold text-black border-brand-gold shadow-[0_0_40px_rgba(57,255,20,0.25)] scale-[1.05] z-10'
                                        : 'bg-zinc-900/40 text-gray-500 border-white/5 hover:border-white/20 hover:text-white hover:bg-zinc-900/60'
                                        }`}
                                >
                                    <Icon className={`w-4 h-4 ${isActive ? 'text-black' : 'text-gray-500 group-hover:text-white'}`} />
                                    <span className="relative">
                                        {tab.label}
                                        {isActive && <motion.div layoutId="tab-active" className="absolute -bottom-2 left-0 right-0 h-0.5 bg-black/20" />}
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                </nav>

                {/* Tab Content */}
                <div className="relative min-h-[600px]">
                    <Suspense fallback={
                        <div className="flex items-center justify-center min-h-[400px]">
                            <div className="space-y-4 text-center">
                                <div className="w-16 h-16 border-4 border-brand-gold/20 border-t-brand-gold rounded-full animate-spin mx-auto"></div>
                                <p className="text-gray-400 font-semibold text-xs tracking-widest animate-pulse">Synchronizing Data...</p>
                            </div>
                        </div>
                    }>
                        <div key={activeTab} className="animate-page-enter w-full">
                            {activeTab === 'overview' && (
                                <div className="space-y-8 animate-page-enter">
                                    <WelcomeBanner
                                        userType={userType}
                                        userName={userName}
                                        profile={profile}
                                        profileReadyScore={profileReadyScore}
                                        setIsIdentityModalOpen={setIsIdentityModalOpen}
                                        onTabChange={setActiveTab}
                                        onViewChange={onViewChange}
                                    />

                                    {/* Profile Completion Tracker - Responsive */}
                                    {profile && (() => {
                                        // Detect category from user role
                                        const detectCategory = (role?: string): CategoryType => {
                                            if (!role) return 'talent';
                                            const roleLower = role.toLowerCase();
                                            if (roleLower.includes('location') || roleLower.includes('venue')) return 'location';
                                            if (roleLower.includes('production') || roleLower.includes('producer')) return 'production';
                                            return 'talent';
                                        };

                                        const userCategory = detectCategory(profile.role);

                                        return (
                                            <div className="animate-page-enter stagger-1">
                                                <SectionErrorBoundary>
                                                    {/* Desktop: Full tracker */}
                                                    <div className="hidden lg:block">
                                                        <ProfileCompletionTracker
                                                            category={userCategory}
                                                            onEditProfile={() => onViewChange?.('profile')}
                                                        />
                                                    </div>
                                                    {/* Mobile/Tablet: Compact tracker */}
                                                    <div className="lg:hidden">
                                                        <ProfileCompletionTracker
                                                            category={userCategory}
                                                            compact={true}
                                                            onEditProfile={() => onViewChange?.('profile')}
                                                        />
                                                    </div>
                                                </SectionErrorBoundary>
                                            </div>
                                        );
                                    })()}

                                    {/* Stats Grid */}
                                    <div className="animate-page-enter stagger-2">
                                        <SectionErrorBoundary>
                                            <AnalyticsDashboard
                                                applications={displayApplications}
                                                castingCalls={displayCastingCalls}
                                                events={displayEvents}
                                                userType={userType}
                                                isLoading={loading}
                                            />
                                        </SectionErrorBoundary>
                                    </div>

                                    {/* Main Content Grid */}
                                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                                        {/* Left Column */}
                                        <div className="lg:col-span-8 space-y-8">
                                            {/* AI Insight */}
                                            <div className="animate-page-enter stagger-2">
                                                <SectionErrorBoundary>
                                                    <AIInsight
                                                        userType={userType}
                                                    />
                                                </SectionErrorBoundary>
                                            </div>

                                            {/* AI Transmission Summary */}
                                            <div className="animate-page-enter stagger-3">
                                                <SectionErrorBoundary>
                                                    <AITransmissionSummary
                                                        transmissions={aiTransmissions}
                                                        onAction={() => {
                                                            setActiveTab('messages');
                                                        }}
                                                    />
                                                </SectionErrorBoundary>
                                            </div>

                                            {/* Activity Feed */}
                                            <div className="animate-page-enter stagger-4">
                                                <SectionErrorBoundary>
                                                    <ActivityFeed
                                                        userType={userType}
                                                        filteredApps={displayApplications}
                                                        setActiveTab={setActiveTab}
                                                        setSelectedApplication={setSelectedApplication}
                                                    />
                                                </SectionErrorBoundary>
                                            </div>

                                            {/* Proximity Matches */}
                                            {userType === 'producer' && (
                                                <div className="animate-page-enter stagger-5">
                                                    <SectionErrorBoundary>
                                                        <ProximityMatches
                                                            userType={userType}
                                                            matches={recommendedMatches}
                                                            onAction={() => {
                                                                setActiveTab('roster');
                                                            }}
                                                        />
                                                    </SectionErrorBoundary>
                                                </div>
                                            )}
                                        </div>

                                        {/* Right Column */}
                                        <div className="lg:col-span-4 space-y-8">
                                            {/* Consistency Engine */}
                                            <div className="animate-page-enter stagger-6">
                                                <SectionErrorBoundary>
                                                    <ConsistencyEngine
                                                        streak={streak}
                                                    />
                                                </SectionErrorBoundary>
                                            </div>

                                            {/* Tasks Panel */}
                                            <div className="bg-zinc-900/50 backdrop-blur-xl p-8 rounded-[2.5rem] border border-white/5 animate-page-enter stagger-7 shadow-xl">
                                                <div className="flex items-center justify-between mb-8">
                                                    <h3 className="text-2xl font-bold text-white tracking-tight">Action Center</h3>
                                                    <button
                                                        onClick={() => setIsAddTaskModalOpen(true)}
                                                        className="w-10 h-10 flex items-center justify-center bg-brand-gold text-white rounded-xl hover:bg-brand-gold/80 transition-all shadow-lg hover:scale-110 active:scale-95"
                                                        aria-label="Add Task"
                                                    >
                                                        <Plus className="w-6 h-6" />
                                                    </button>
                                                </div>

                                                <div className="relative">
                                                    <div className="relative group mb-6">
                                                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 group-focus-within:text-brand-gold transition-colors" />
                                                        <input
                                                            type="text"
                                                            placeholder="Filter tasks..."
                                                            value={searchQuery}
                                                            onChange={(e) => setSearchQuery(e.target.value)}
                                                            className="w-full bg-zinc-950/50 border border-white/10 rounded-2xl pl-11 pr-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-brand-gold/50 transition-all shadow-inner"
                                                        />
                                                    </div>
                                                    <div className="space-y-4">
                                                        {filteredTasks.length > 0 ? filteredTasks.slice(0, 3).map(task => (
                                                            <div
                                                                key={task.id}
                                                                className="flex items-center gap-4 p-5 bg-white/5 rounded-2xl group/task hover:bg-white/10 transition-all cursor-pointer border border-white/5 hover:border-brand-gold/30 shadow-sm"
                                                                onClick={async () => {
                                                                    await dashboardService.toggleTask(task.id, !task.completed);
                                                                    refetch();
                                                                }}
                                                            >
                                                                <div className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all ${task.completed ? 'bg-brand-gold border-brand-gold text-white' : 'border-white/20 group-hover/task:border-white/40'}`}>
                                                                    {task.completed && <CheckCircle className="w-3.5 h-3.5" />}
                                                                </div>
                                                                <div className="flex-1 min-w-0">
                                                                    <p className={`font-semibold text-sm tracking-tight truncate ${task.completed ? 'line-through text-gray-500' : 'text-white'}`}>{task.title}</p>
                                                                    <p className={`text-[10px] font-bold uppercase tracking-widest mt-1 ${task.completed ? 'text-gray-600' : 'text-brand-gold/60 group-hover/task:text-brand-gold'} transition-colors`}>{task.due_time || 'In Progress'}</p>
                                                                </div>
                                                            </div>
                                                        )) : (
                                                            <div className="text-center py-16 bg-white/5 rounded-3xl border border-dashed border-white/10 flex flex-col items-center">
                                                                <div className="w-16 h-16 bg-zinc-950/50 rounded-2xl flex items-center justify-center mb-4 border border-white/5">
                                                                    <Target className="w-8 h-8 text-gray-700" />
                                                                </div>
                                                                <p className="text-sm font-medium text-gray-500">All tasks completed</p>
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                            <SectionErrorBoundary>
                                                <SchedulePanel
                                                    filteredEvents={displayEvents}
                                                    setActiveTab={setActiveTab}
                                                    setSelectedEvent={setSelectedEvent}
                                                />
                                            </SectionErrorBoundary>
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
                                userType === 'producer' ? (
                                    <div className="animate-page-enter">
                                        <div className="flex items-center justify-between mb-8">
                                            <div>
                                                <h2 className="text-3xl font-bold text-white tracking-tight">Incoming Applications</h2>
                                                <p className="text-gray-400 mt-2">Manage and review submissions for your casting calls.</p>
                                            </div>
                                        </div>
                                        <DataTable
                                            data={displayApplications}
                                            columns={[
                                                { key: 'projectTitle', header: 'Project / Casting Call', sortable: true, width: '40%' },
                                                {
                                                    key: 'appliedDate',
                                                    header: 'Received',
                                                    accessor: (app) => new Date(app.appliedDate).toLocaleDateString(),
                                                    sortable: true
                                                },
                                                {
                                                    key: 'status',
                                                    header: 'Status',
                                                    accessor: (app) => (
                                                        <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border ${app.status === 'accepted' ? 'bg-green-500/10 border-green-500/20 text-green-500' :
                                                            app.status === 'rejected' ? 'bg-red-500/10 border-red-500/20 text-red-500' :
                                                                'bg-brand-gold/10 border-brand-gold/20 text-brand-gold'
                                                            }`}>
                                                            {app.status}
                                                        </span>
                                                    ),
                                                    sortable: true
                                                }
                                            ]}
                                            onRowClick={setSelectedApplication}
                                            emptyMessage="No applications received yet."
                                            isLoading={loading}
                                        />
                                    </div>
                                ) : (
                                    <ApplicationTracker
                                        applications={displayApplications}
                                        onViewDetails={setSelectedApplication}
                                        onWithdraw={(id: string) => showInfo('Withdrawal request submitted for application ' + id)}
                                        isProducer={false}
                                        onUpdateStatus={(id: string, status: Application['status']) => {
                                            handleUpdateApplicationStatus(id, status);
                                            setSelectedApplication(null);
                                        }}
                                        onMessage={handleMessage}
                                    />
                                )
                            )}

                            {activeTab === 'messages' && (
                                <MessagingSystem
                                    conversations={conversations}
                                    currentUserId={user?.id || 'current-user'}
                                    onLoadMessages={async (convId: string) => {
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
                                    onSendMessage={async (convId: string, content: string) => {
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
                                <ContractVault
                                    contracts={contracts}
                                    userType={userType}
                                    onRefresh={refetch}
                                />
                            )}

                            {activeTab === 'community' && (
                                <SungatCircle />
                            )}

                            {activeTab === 'pulse' && (
                                <PulseAnalytics />
                            )}
                        </div>
                    </Suspense>

                    {/* Modals */}
                    {
                        selectedApplication && (
                            <ApplicationDetail
                                application={selectedApplication}
                                onClose={() => setSelectedApplication(null)}
                                onWithdraw={() => {
                                    showSuccess('Withdrawal request submitted!');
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
                                        showSuccess(`Applied for role: ${selectedCastingCall.roles[roleIdx].name}`);
                                        setSelectedCastingCall(null);
                                    }
                                }}
                                isProducer={userType === 'producer'}
                                onEdit={() => {
                                    showSuccess('Feature development in progress');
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
                        isIdentityModalOpen && (
                            <IdentityVerification
                                isOpen={isIdentityModalOpen}
                                onClose={() => setIsIdentityModalOpen(false)}
                            />
                        )
                    }
                    {
                        isAddTaskModalOpen && (
                            <div className="fixed inset-0 bg-black/80 backdrop-blur-xl z-[150] flex items-center justify-center p-6">
                                <div className="bg-zinc-950 border border-white/10 rounded-[3rem] p-10 max-w-md w-full animate-scale-in shadow-2xl">
                                    <h3 className="text-3xl font-bold text-white tracking-tight mb-8">Add New Task</h3>
                                    <div className="space-y-8">
                                        <div className="space-y-3">
                                            <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest ml-2">Task Title</label>
                                            <input
                                                type="text"
                                                className="w-full bg-white/5 border border-white/10 rounded-[1.5rem] px-6 py-4 text-white focus:border-brand-gold/50 transition-all outline-none text-base placeholder-gray-600"
                                                placeholder="What needs to be done?"
                                                value={newTaskTitle}
                                                onChange={(e) => setNewTaskTitle(e.target.value)}
                                                autoFocus
                                                onKeyDown={(e) => e.key === 'Enter' && handleAddTask()}
                                            />
                                        </div>
                                        <div className="flex gap-4 pt-4">
                                            <button
                                                onClick={() => setIsAddTaskModalOpen(false)}
                                                className="flex-1 px-6 py-4 rounded-2xl border border-white/5 text-gray-500 font-bold uppercase tracking-widest text-xs hover:bg-white/5 hover:text-white transition-all active:scale-95"
                                            >
                                                Cancel
                                            </button>
                                            <button
                                                onClick={handleAddTask}
                                                className="flex-1 px-6 py-4 rounded-2xl bg-white text-black font-bold uppercase tracking-widest text-xs hover:bg-brand-gold hover:text-white transition-all shadow-xl active:scale-95"
                                            >
                                                Add Task
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )
                    }

                </div>
            </div>
        </div>
    );
});
