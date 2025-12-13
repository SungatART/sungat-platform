import { useState } from 'react';
import { Calendar as CalendarIcon, Briefcase, MessageCircle, User, Users, TrendingUp, Bell, Settings } from 'lucide-react';
import { Calendar, EventDetail, CalendarEvent } from './Calendar';
import { ApplicationTracker, Application, ApplicationDetail } from './ApplicationTracker';
import { MessagingSystem, Conversation } from './MessagingSystem';
import { CastingCallBoard, CastingCall, CastingCallDetail } from './CastingCallBoard';
import { AgencyRoster } from './AgencyRoster';

interface DashboardProps {
    userType: 'talent' | 'producer';
    userName: string;
    userAvatar?: string;
}

export function Dashboard({ userType, userName, userAvatar }: DashboardProps) {
    const [activeTab, setActiveTab] = useState<'overview' | 'calendar' | 'applications' | 'messages' | 'opportunities' | 'roster'>('overview');
    const [selectedApplication, setSelectedApplication] = useState<Application | null>(null);
    const [selectedCastingCall, setSelectedCastingCall] = useState<CastingCall | null>(null);
    const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | null>(null);

    // Mock data - in real app, this would come from API/database
    const mockEvents = [
        {
            id: '1',
            title: 'Audition - Lead Actor (Tere Bin)',
            date: new Date(2025, 11, 15),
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
            date: new Date(2025, 11, 20),
            startTime: '9:00 AM',
            endTime: '5:00 PM',
            type: 'shoot' as const,
            location: 'Old Lahore Walled City',
            status: 'confirmed' as const,
        },
    ];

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
            applicantsCount: 45,
            status: 'open',
        },
    ];

    const tabs = userType === 'talent' ? [
        { id: 'overview', label: 'Overview', icon: TrendingUp },
        { id: 'opportunities', label: 'Opportunities', icon: Briefcase },
        { id: 'applications', label: 'Applications', icon: Briefcase },
        { id: 'calendar', label: 'Schedule', icon: CalendarIcon },
        { id: 'messages', label: 'Messages', icon: MessageCircle },
    ] : [
        { id: 'overview', label: 'Overview', icon: TrendingUp },
        { id: 'roster', label: 'Talent Roster', icon: Users },
        { id: 'opportunities', label: 'Post Casting Call', icon: Briefcase },
        { id: 'applications', label: 'Applicants', icon: User },
        { id: 'calendar', label: 'Schedule', icon: CalendarIcon },
        { id: 'messages', label: 'Messages', icon: MessageCircle },
    ];

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Top Navigation */}
            <nav className="bg-black text-white border-b border-white/10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                        <div className="flex items-center gap-3">
                            {userAvatar ? (
                                <img src={userAvatar} alt={userName} className="w-10 h-10 rounded-full" />
                            ) : (
                                <div className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center font-bold">
                                    {userName.charAt(0)}
                                </div>
                            )}
                            <div>
                                <p className="font-bold">{userName}</p>
                                <p className="text-xs text-gray-400 capitalize">{userType}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <button className="p-2 hover:bg-white/10 rounded-lg transition-colors relative">
                                <Bell className="w-5 h-5" />
                                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                            </button>
                            <button className="p-2 hover:bg-white/10 rounded-lg transition-colors">
                                <Settings className="w-5 h-5" />
                            </button>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Main Content */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Tab Navigation */}
                <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
                    {tabs.map(tab => {
                        const Icon = tab.icon;
                        return (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id as 'overview' | 'calendar' | 'applications' | 'messages' | 'opportunities' | 'roster')}
                                className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all whitespace-nowrap ${activeTab === tab.id
                                    ? 'bg-black text-white shadow-lg'
                                    : 'bg-white text-gray-700 hover:bg-gray-100'
                                    }`}
                            >
                                <Icon className="w-5 h-5" />
                                {tab.label}
                            </button>
                        );
                    })}
                </div>

                {/* Tab Content */}
                <div className="animate-fade-in">
                    {activeTab === 'overview' && (
                        <div className="space-y-6">
                            <h1 className="text-4xl font-black text-gray-900">
                                Welcome back, {userName}!
                            </h1>

                            {/* Quick Stats - Now Interactive */}
                            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                                <button
                                    onClick={() => setActiveTab('applications')}
                                    className="bg-white p-6 rounded-2xl border-2 border-gray-200 hover:border-black hover:shadow-lg transition-all text-left group"
                                >
                                    <div className="flex items-center justify-between mb-2">
                                        <p className="text-gray-600 font-semibold group-hover:text-black">Active Applications</p>
                                        <Briefcase className="w-5 h-5 text-gray-400 group-hover:text-black" />
                                    </div>
                                    <p className="text-3xl font-black text-gray-900">
                                        {mockApplications.filter(a => ['pending', 'reviewing', 'shortlisted'].includes(a.status)).length}
                                    </p>
                                </button>

                                <button
                                    onClick={() => setActiveTab('calendar')}
                                    className="bg-white p-6 rounded-2xl border-2 border-gray-200 hover:border-black hover:shadow-lg transition-all text-left group"
                                >
                                    <div className="flex items-center justify-between mb-2">
                                        <p className="text-gray-600 font-semibold group-hover:text-black">Upcoming Events</p>
                                        <CalendarIcon className="w-5 h-5 text-gray-400 group-hover:text-black" />
                                    </div>
                                    <p className="text-3xl font-black text-gray-900">{mockEvents.length}</p>
                                </button>

                                <button
                                    onClick={() => setActiveTab('messages')}
                                    className="bg-white p-6 rounded-2xl border-2 border-gray-200 hover:border-black hover:shadow-lg transition-all text-left group"
                                >
                                    <div className="flex items-center justify-between mb-2">
                                        <p className="text-gray-600 font-semibold group-hover:text-black">Unread Messages</p>
                                        <MessageCircle className="w-5 h-5 text-gray-400 group-hover:text-black" />
                                    </div>
                                    <p className="text-3xl font-black text-gray-900">
                                        {mockConversations.reduce((sum, conv) => sum + conv.unreadCount, 0)}
                                    </p>
                                </button>

                                <button
                                    onClick={() => setActiveTab('opportunities')}
                                    className="bg-white p-6 rounded-2xl border-2 border-gray-200 hover:border-black hover:shadow-lg transition-all text-left group"
                                >
                                    <div className="flex items-center justify-between mb-2">
                                        <p className="text-gray-600 font-semibold group-hover:text-black">New Opportunities</p>
                                        <TrendingUp className="w-5 h-5 text-gray-400 group-hover:text-black" />
                                    </div>
                                    <p className="text-3xl font-black text-gray-900">{mockCastingCalls.length}</p>
                                </button>
                            </div>

                            {/* Recent Activity */}
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                <div className="bg-white p-6 rounded-2xl border-2 border-gray-200">
                                    <div className="flex items-center justify-between mb-4">
                                        <h3 className="text-xl font-black text-gray-900">Upcoming Schedule</h3>
                                        <button
                                            onClick={() => setActiveTab('calendar')}
                                            className="text-sm font-bold text-gray-600 hover:text-black transition-colors hover:underline"
                                        >
                                            View Calendar
                                        </button>
                                    </div>
                                    <div className="space-y-3">
                                        {mockEvents.slice(0, 3).map(event => (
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
                                                    <p className="text-sm text-gray-600">{event.startTime} - {event.endTime}</p>
                                                    <p className="text-xs text-gray-500">{event.location}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="bg-white p-6 rounded-2xl border-2 border-gray-200">
                                    <div className="flex items-center justify-between mb-4">
                                        <h3 className="text-xl font-black text-gray-900">Recent Applications</h3>
                                        <button
                                            onClick={() => setActiveTab('applications')}
                                            className="text-sm font-bold text-gray-600 hover:text-black transition-colors hover:underline"
                                        >
                                            View All
                                        </button>
                                    </div>
                                    <div className="space-y-3">
                                        {mockApplications.slice(0, 3).map(app => (
                                            <div
                                                key={app.id}
                                                className="p-3 bg-gray-50 rounded-lg hover:bg-gray-100 cursor-pointer transition-colors"
                                                onClick={() => setSelectedApplication(app)}
                                            >
                                                <p className="font-bold text-gray-900 truncate">{app.projectTitle}</p>
                                                <p className="text-sm text-gray-600">{app.role}</p>
                                                <div className="flex items-center justify-between mt-2">
                                                    <span className={`text-xs px-2 py-1 rounded-full font-semibold ${app.status === 'shortlisted' ? 'bg-purple-100 text-purple-800' :
                                                        app.status === 'reviewing' ? 'bg-blue-100 text-blue-800' :
                                                            'bg-yellow-100 text-yellow-800'
                                                        }`}>
                                                        {app.status}
                                                    </span>
                                                    <span className="text-xs text-gray-500">
                                                        {app.appliedDate.toLocaleDateString()}
                                                    </span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'calendar' && (
                        <Calendar
                            events={mockEvents}
                            onEventClick={setSelectedEvent}
                        />
                    )}

                    {activeTab === 'applications' && (
                        <ApplicationTracker
                            applications={mockApplications}
                            onViewDetails={setSelectedApplication}
                            onWithdraw={(id) => alert('Withdrawal request submitted for application ' + id)}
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
                            castingCalls={mockCastingCalls}
                            onViewDetails={setSelectedCastingCall}
                            onApply={(id, roleIdx) => alert(`Application submitted for role index ${roleIdx} in casting call ${id}!`)}
                        />
                    )}

                    {activeTab === 'roster' && (
                        <AgencyRoster />
                    )}
                </div>
            </div>

            {/* Modals */}
            {selectedApplication && (
                <ApplicationDetail
                    application={selectedApplication}
                    onClose={() => setSelectedApplication(null)}
                    onWithdraw={() => {
                        alert('Withdrawal request submitted!');
                        setSelectedApplication(null);
                    }}
                />
            )}

            {selectedCastingCall && (
                <CastingCallDetail
                    castingCall={selectedCastingCall}
                    onClose={() => setSelectedCastingCall(null)}
                    onApply={(roleIdx) => {
                        alert(`Applied for role: ${selectedCastingCall.roles[roleIdx].name}`);
                        setSelectedCastingCall(null);
                    }}
                />
            )}

            {selectedEvent && (
                <EventDetail
                    event={selectedEvent}
                    onClose={() => setSelectedEvent(null)}
                />
            )}
        </div>
    );
}
