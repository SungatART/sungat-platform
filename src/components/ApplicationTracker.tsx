import { useState } from 'react';
import { CheckCircle, Clock, XCircle, Eye, MessageCircle, Calendar } from 'lucide-react';

export interface Application {
    id: string;
    projectTitle: string;
    role: string;
    company: string;
    appliedDate: Date;
    status: 'pending' | 'reviewing' | 'shortlisted' | 'rejected' | 'accepted';
    deadline?: Date;
    nextStep?: string;
    contactPerson?: string;
    notes?: string;
}

interface ApplicationTrackerProps {
    applications: Application[];
    onViewDetails?: (application: Application) => void;
    onWithdraw?: (applicationId: string) => void;
    isProducer?: boolean;
    onUpdateStatus?: (applicationId: string, status: Application['status']) => void;
    onMessage?: (recipientId: string, context?: string) => void;
}

export function ApplicationTracker({ applications, onViewDetails, isProducer, onMessage }: ApplicationTrackerProps) {
    const [selectedStatus, setSelectedStatus] = useState<Application['status'] | null>(null);

    const getStatusColor = (status: Application['status']) => {
        switch (status) {
            case 'pending': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
            case 'reviewing': return 'bg-blue-100 text-blue-800 border-blue-200';
            case 'shortlisted': return 'bg-purple-100 text-purple-800 border-purple-200';
            case 'rejected': return 'bg-red-100 text-red-800 border-red-200';
            case 'accepted': return 'bg-green-100 text-green-800 border-green-200';
            default: return 'bg-gray-100 text-gray-800 border-gray-200';
        }
    };

    const getStatusIcon = (status: Application['status']) => {
        switch (status) {
            case 'pending': return <Clock className="w-4 h-4" />;
            case 'reviewing': return <Eye className="w-4 h-4" />;
            case 'shortlisted': return <CheckCircle className="w-4 h-4" />;
            case 'rejected': return <XCircle className="w-4 h-4" />;
            case 'accepted': return <CheckCircle className="w-4 h-4" />;
            default: return <Clock className="w-4 h-4" />;
        }
    };

    const groupedApplications = {
        active: applications.filter(app => ['pending', 'reviewing', 'shortlisted'].includes(app.status)),
        completed: applications.filter(app => ['accepted', 'rejected'].includes(app.status)),
    };

    const filteredApplications = selectedStatus
        ? applications.filter(app => app.status === selectedStatus)
        : null;

    const renderApplicationCard = (application: Application) => (
        <div
            key={application.id}
            className="bg-white border-2 border-gray-200 rounded-2xl p-6 hover:border-black hover:shadow-lg transition-all duration-300 cursor-pointer group"
            onClick={() => onViewDetails?.(application)}
        >
            <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                    <h3 className="text-xl font-black text-gray-900 mb-1 group-hover:text-black">
                        {application.projectTitle}
                    </h3>
                    <p className="text-gray-600 font-semibold">{application.role}</p>
                    <p className="text-sm text-gray-500">{application.company}</p>
                </div>
                <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-bold border-2 ${getStatusColor(application.status)}`}>
                    {getStatusIcon(application.status)}
                    <span className="capitalize">{application.status}</span>
                </div>
            </div>

            <div className="flex items-center gap-6 text-sm text-gray-600 mb-4">
                <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>Applied {application.appliedDate.toLocaleDateString()}</span>
                </div>
                {application.deadline && (
                    <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        <span>Deadline {application.deadline.toLocaleDateString()}</span>
                    </div>
                )}
            </div>

            {application.nextStep && (
                <div className="bg-blue-50 border-l-4 border-blue-500 p-3 rounded mb-4">
                    <p className="text-sm font-semibold text-blue-900">
                        Next Step: {application.nextStep}
                    </p>
                </div>
            )}

            <div className="flex gap-3 pt-4 border-t border-gray-200">
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        onViewDetails?.(application);
                    }}
                    className="flex-1 px-4 py-2 bg-black text-white font-semibold rounded-lg hover:bg-gray-900 transition-colors flex items-center justify-center gap-2"
                >
                    <Eye className="w-4 h-4" />
                    {isProducer ? 'Review Application' : 'View Details'}
                </button>
                {application.contactPerson && (
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            onMessage?.(application.company, application.projectTitle);
                        }}
                        className="px-4 py-2 bg-gray-100 text-gray-700 font-semibold rounded-lg hover:bg-gray-200 transition-colors flex items-center gap-2"
                    >
                        <MessageCircle className="w-4 h-4" />
                        Message
                    </button>
                )}
            </div>
        </div>
    );

    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-black text-gray-900 mb-2">Application Tracker</h2>
                    <p className="text-gray-600">
                        {isProducer ? 'Track and manage received applications' : 'Track your applications and stay updated on your opportunities'}
                    </p>
                </div>
                <div className="flex gap-4">
                    <div className="text-center">
                        <p className="text-3xl font-black text-gray-900">{groupedApplications.active.length}</p>
                        <p className="text-sm text-gray-600">Active</p>
                    </div>
                    <div className="text-center">
                        <p className="text-3xl font-black text-green-600">
                            {applications.filter(a => a.status === 'accepted').length}
                        </p>
                        <p className="text-sm text-gray-600">Accepted</p>
                    </div>
                </div>
            </div>

            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                {[
                    { label: 'Pending', count: applications.filter(a => a.status === 'pending').length, color: 'yellow', status: 'pending' },
                    { label: 'Reviewing', count: applications.filter(a => a.status === 'reviewing').length, color: 'blue', status: 'reviewing' },
                    { label: 'Shortlisted', count: applications.filter(a => a.status === 'shortlisted').length, color: 'purple', status: 'shortlisted' },
                    { label: 'Accepted', count: applications.filter(a => a.status === 'accepted').length, color: 'green', status: 'accepted' },
                    { label: 'Rejected', count: applications.filter(a => a.status === 'rejected').length, color: 'red', status: 'rejected' },
                ].map(stat => (
                    <div
                        key={stat.label}
                        onClick={() => setSelectedStatus(selectedStatus === stat.status ? null : stat.status as Application['status'])}
                        className={`bg-${stat.color}-50 border-2 ${selectedStatus === stat.status ? 'border-black scale-105 shadow-md' : `border-${stat.color}-200`} rounded-xl p-4 text-center cursor-pointer transition-all hover:scale-105`}
                    >
                        <p className={`text-2xl font-black text-${stat.color}-600`}>{stat.count}</p>
                        <p className={`text-sm font-semibold text-${stat.color}-800`}>{stat.label}</p>
                    </div>
                ))}
            </div>

            {/* Filtered View */}
            {selectedStatus && filteredApplications ? (
                <div className="animate-fade-in-up">
                    <h3 className="text-xl font-black text-gray-900 mb-4 flex items-center gap-2">
                        <div className="w-1 h-6 bg-black rounded"></div>
                        Filtered Applications: {selectedStatus.charAt(0).toUpperCase() + selectedStatus.slice(1)}
                        <button
                            onClick={() => setSelectedStatus(null)}
                            className="ml-auto text-sm font-normal text-gray-500 hover:text-black underline"
                        >
                            Clear Filter
                        </button>
                    </h3>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {filteredApplications.map(renderApplicationCard)}
                        {filteredApplications.length === 0 && (
                            <p className="text-gray-500 col-span-2 text-center py-8">No applications found with this status.</p>
                        )}
                    </div>
                </div>
            ) : (
                <>
                    {/* Active Applications */}
                    {groupedApplications.active.length > 0 && (
                        <div>
                            <h3 className="text-xl font-black text-gray-900 mb-4 flex items-center gap-2">
                                <div className="w-1 h-6 bg-black rounded"></div>
                                Active Applications
                            </h3>
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                {groupedApplications.active.map(renderApplicationCard)}
                            </div>
                        </div>
                    )}

                    {/* Completed Applications */}
                    {groupedApplications.completed.length > 0 && (
                        <div>
                            <h3 className="text-xl font-black text-gray-900 mb-4 flex items-center gap-2">
                                <div className="w-1 h-6 bg-gray-400 rounded"></div>
                                Completed Applications
                            </h3>
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                {groupedApplications.completed.map(renderApplicationCard)}
                            </div>
                        </div>
                    )}
                </>
            )}

            {applications.length === 0 && (
                <div className="text-center py-16 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-300">
                    <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Eye className="w-8 h-8 text-gray-400" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">No Applications Yet</h3>
                    <p className="text-gray-600 mb-6">Start applying to opportunities to track your progress here</p>
                    <button className="px-6 py-3 bg-black text-white font-semibold rounded-xl hover:bg-gray-900 transition-colors">
                        Browse Opportunities
                    </button>
                </div>
            )}
        </div>
    );
}

// Application Detail Modal
interface ApplicationDetailProps {
    application: Application;
    onClose: () => void;
    onWithdraw?: () => void;
    isProducer?: boolean;
    onUpdateStatus?: (status: Application['status']) => void;
    onMessage?: (recipientId: string, context?: string) => void;
}

export function ApplicationDetail({ application, onClose, onWithdraw, isProducer, onUpdateStatus, onMessage }: ApplicationDetailProps) {
    const getStatusColor = (status: Application['status']) => {
        switch (status) {
            case 'accepted': return 'bg-green-500';
            case 'rejected': return 'bg-red-500';
            case 'shortlisted': return 'bg-purple-500';
            case 'reviewing': return 'bg-blue-500';
            default: return 'bg-yellow-500';
        }
    };

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl max-w-2xl w-full shadow-2xl max-h-[90vh] overflow-y-auto">
                <div className={`${getStatusColor(application.status)} text-white p-6 rounded-t-2xl`}>
                    <h3 className="text-2xl font-black mb-2">{application.projectTitle}</h3>
                    <p className="text-lg font-semibold opacity-90">{application.role}</p>
                    <p className="text-sm opacity-75">{application.company}</p>
                </div>

                <div className="p-6 space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <p className="text-sm text-gray-500 mb-1">Applied Date</p>
                            <p className="font-semibold text-gray-900">
                                {application.appliedDate.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                            </p>
                        </div>
                        {application.deadline && (
                            <div>
                                <p className="text-sm text-gray-500 mb-1">Deadline</p>
                                <p className="font-semibold text-gray-900">
                                    {application.deadline.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                                </p>
                            </div>
                        )}
                    </div>

                    {application.nextStep && (
                        <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
                            <p className="text-sm font-semibold text-blue-900 mb-1">Next Step</p>
                            <p className="text-blue-800">{application.nextStep}</p>
                        </div>
                    )}

                    {application.contactPerson && (
                        <div>
                            <p className="text-sm text-gray-500 mb-1">Contact Person</p>
                            <p className="font-semibold text-gray-900">{application.contactPerson}</p>
                        </div>
                    )}

                    {application.notes && (
                        <div>
                            <p className="text-sm text-gray-500 mb-2">Notes</p>
                            <div className="bg-gray-50 p-4 rounded-lg">
                                <p className="text-gray-700">{application.notes}</p>
                            </div>
                        </div>
                    )}

                    <div className="pt-4 border-t border-gray-200">
                        <p className="text-sm text-gray-500 mb-2">Status</p>
                        <span className={`inline-block px-4 py-2 rounded-full text-sm font-bold ${application.status === 'accepted' ? 'bg-green-100 text-green-800' :
                            application.status === 'rejected' ? 'bg-red-100 text-red-800' :
                                application.status === 'shortlisted' ? 'bg-purple-100 text-purple-800' :
                                    application.status === 'reviewing' ? 'bg-blue-100 text-blue-800' :
                                        'bg-yellow-100 text-yellow-800'
                            }`}>
                            {application.status.charAt(0).toUpperCase() + application.status.slice(1)}
                        </span>
                    </div>
                </div>

                <div className="p-6 bg-gray-50 rounded-b-2xl flex gap-3">
                    <button
                        onClick={onClose}
                        className="px-4 py-3 bg-white border-2 border-gray-300 text-gray-700 font-semibold rounded-xl hover:bg-gray-50 transition-colors"
                    >
                        Close
                    </button>
                    {!isProducer && ['pending', 'reviewing'].includes(application.status) && (
                        <button
                            onClick={onWithdraw}
                            className="px-4 py-3 bg-red-500 text-white font-semibold rounded-xl hover:bg-red-600 transition-colors"
                        >
                            Withdraw
                        </button>
                    )}
                    {isProducer && onUpdateStatus && (
                        <>
                            <button
                                onClick={() => onUpdateStatus('rejected')}
                                className="px-4 py-3 bg-red-100 text-red-700 font-semibold rounded-xl hover:bg-red-200 transition-colors"
                            >
                                Reject
                            </button>
                            <button
                                onClick={() => onUpdateStatus('shortlisted')}
                                className="px-4 py-3 bg-purple-100 text-purple-700 font-semibold rounded-xl hover:bg-purple-200 transition-colors"
                            >
                                Shortlist
                            </button>
                            <button
                                onClick={() => onUpdateStatus('accepted')}
                                className="px-4 py-3 bg-green-500 text-white font-semibold rounded-xl hover:bg-green-600 transition-colors"
                            >
                                Accept
                            </button>
                        </>
                    )}
                    {application.contactPerson && (
                        <button
                            onClick={() => onMessage?.(application.company, application.projectTitle)}
                            className="flex-1 px-4 py-3 bg-black text-white font-semibold rounded-xl hover:bg-gray-900 transition-colors"
                        >
                            Send Message
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}
