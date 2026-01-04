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
            case 'pending': return 'bg-yellow-50 text-yellow-700 border-yellow-200';
            case 'reviewing': return 'bg-blue-50 text-blue-700 border-blue-200';
            case 'shortlisted': return 'bg-purple-50 text-purple-700 border-purple-200';
            case 'rejected': return 'bg-red-50 text-red-700 border-red-200';
            case 'accepted': return 'bg-green-50 text-green-700 border-green-200';
            default: return 'bg-gray-50 text-gray-700 border-gray-200';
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
            className="bg-white border border-gray-100 rounded-2xl p-6 hover:border-brand-gold/30 hover:shadow-lg transition-all duration-300 cursor-pointer group"
            onClick={() => onViewDetails?.(application)}
        >
            <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                    <h3 className="text-lg font-bold text-gray-900 mb-1 group-hover:text-brand-gold transition-colors">
                        {application.projectTitle}
                    </h3>
                    <p className="text-gray-600 font-medium">{application.role}</p>
                    <p className="text-sm text-gray-500">{application.company}</p>
                </div>
                <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold border ${getStatusColor(application.status)}`}>
                    {getStatusIcon(application.status)}
                    <span className="capitalize">{application.status}</span>
                </div>
            </div>

            <div className="flex items-center gap-6 text-sm text-gray-500 mb-4">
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
                <div className="bg-blue-50/50 border-l-4 border-blue-400 p-3 rounded-r-lg mb-4">
                    <p className="text-sm font-medium text-blue-900">
                        Next Step: {application.nextStep}
                    </p>
                </div>
            )}

            <div className="flex gap-3 pt-4 border-t border-gray-100">
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        onViewDetails?.(application);
                    }}
                    className="flex-1 px-4 py-2 bg-gray-900 text-white font-medium rounded-xl hover:bg-black transition-colors flex items-center justify-center gap-2 text-sm"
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
                        className="px-4 py-2 bg-gray-50 text-gray-700 font-medium rounded-xl hover:bg-gray-100 transition-colors flex items-center gap-2 text-sm"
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
                    <h2 className="text-2xl font-bold text-gray-900 mb-1">Application Tracker</h2>
                    <p className="text-gray-500 text-sm">
                        {isProducer ? 'Track and manage received applications' : 'Track your applications and stay updated on your opportunities'}
                    </p>
                </div>
                <div className="flex gap-6">
                    <div className="text-center">
                        <p className="text-2xl font-bold text-gray-900">{groupedApplications.active.length}</p>
                        <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">Active</p>
                    </div>
                    <div className="text-center">
                        <p className="text-2xl font-bold text-green-600">
                            {applications.filter(a => a.status === 'accepted').length}
                        </p>
                        <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">Accepted</p>
                    </div>
                </div>
            </div>

            {/* Stats Overview */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                {[
                    { label: 'Pending', count: applications.filter(a => a.status === 'pending').length, color: 'yellow', status: 'pending' },
                    { label: 'Reviewing', count: applications.filter(a => a.status === 'reviewing').length, color: 'blue', status: 'reviewing' },
                    { label: 'Shortlisted', count: applications.filter(a => a.status === 'shortlisted').length, color: 'purple', status: 'shortlisted' },
                    { label: 'Accepted', count: applications.filter(a => a.status === 'accepted').length, color: 'green', status: 'accepted' },
                    { label: 'Rejected', count: applications.filter(a => a.status === 'rejected').length, color: 'red', status: 'rejected' },
                ].map(stat => (
                    <button
                        key={stat.label}
                        onClick={() => setSelectedStatus(selectedStatus === stat.status ? null : stat.status as Application['status'])}
                        className={`
                            relative overflow-hidden rounded-xl p-4 text-center transition-all duration-300 border
                            ${selectedStatus === stat.status
                                ? `bg-${stat.color}-50 border-${stat.color}-200 shadow-md transform scale-[1.02]`
                                : `bg-white border-gray-100 hover:border-${stat.color}-200 hover:bg-${stat.color}-50/30`
                            }
                        `}
                    >
                        <p className={`text-2xl font-bold text-${stat.color}-600 mb-1`}>{stat.count}</p>
                        <p className={`text-xs font-semibold text-gray-600 uppercase tracking-wide`}>{stat.label}</p>
                    </button>
                ))}
            </div>

            {/* Filtered View */}
            {selectedStatus && filteredApplications ? (
                <div className="animate-fade-in-up">
                    <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                        <div className="w-1 h-5 bg-brand-gold rounded-full"></div>
                        Filtered: {selectedStatus.charAt(0).toUpperCase() + selectedStatus.slice(1)}
                        <button
                            onClick={() => setSelectedStatus(null)}
                            className="ml-auto text-xs font-medium text-gray-400 hover:text-gray-900 transition-colors"
                        >
                            Clear Filter
                        </button>
                    </h3>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {filteredApplications.map(renderApplicationCard)}
                        {filteredApplications.length === 0 && (
                            <p className="text-gray-500 col-span-2 text-center py-12 bg-gray-50 rounded-2xl border border-dashed border-gray-200">
                                No applications found with this status.
                            </p>
                        )}
                    </div>
                </div>
            ) : (
                <>
                    {/* Active Applications */}
                    {groupedApplications.active.length > 0 && (
                        <div>
                            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                                <div className="w-1 h-5 bg-brand-gold rounded-full"></div>
                                Active Applications
                            </h3>
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                {groupedApplications.active.map(renderApplicationCard)}
                            </div>
                        </div>
                    )}

                    {/* Completed Applications */}
                    {groupedApplications.completed.length > 0 && (
                        <div className="mt-8">
                            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                                <div className="w-1 h-5 bg-gray-300 rounded-full"></div>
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
                <div className="text-center py-20 bg-gray-50 rounded-2xl border border-dashed border-gray-200">
                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm text-gray-400">
                        <Eye className="w-8 h-8" />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">No Applications Yet</h3>
                    <p className="text-gray-500 mb-6 text-sm">Start applying to opportunities to track your progress here</p>
                    <button className="px-6 py-3 bg-brand-gold text-white font-semibold rounded-xl hover:bg-brand-gold/80 transition-all shadow-lg shadow-brand-gold/20">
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
        <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4 transition-all"
            onClick={onClose}
        >
            <div
                className="bg-white rounded-t-[2rem] sm:rounded-3xl max-w-2xl w-full shadow-2xl max-h-[90vh] overflow-hidden flex flex-col animate-slide-up sm:animate-scale-in"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Mobile Pull Bar */}
                <div className={`${getStatusColor(application.status)} sm:hidden flex justify-center py-3`}>
                    <div className="w-12 h-1.5 bg-white/40 rounded-full" />
                </div>

                <div className={`${getStatusColor(application.status)} text-white p-6 sm:p-8 relative transition-colors duration-300`}>
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 p-2 bg-white/20 hover:bg-white/30 rounded-full transition-all text-white backdrop-blur-sm"
                        aria-label="Close"
                    >
                        <XCircle className="w-6 h-6" />
                    </button>
                    <div className="inline-block px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-bold uppercase tracking-wider mb-3">
                        {application.status}
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-bold mb-2 tracking-tight">{application.projectTitle}</h3>
                    <p className="text-lg font-medium opacity-90">Role: {application.role}</p>
                    <p className="text-sm font-semibold uppercase tracking-wide opacity-75 mt-1">{application.company}</p>
                </div>

                <div className="p-6 sm:p-8 space-y-8 overflow-y-auto flex-1 bg-gray-50/50">
                    <div className="grid grid-cols-2 gap-6 pb-6 border-b border-gray-100">
                        <div>
                            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Applied Date</p>
                            <p className="text-lg font-bold text-gray-900">
                                {application.appliedDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                            </p>
                        </div>
                        {application.deadline && (
                            <div>
                                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Decision Deadline</p>
                                <p className="text-lg font-bold text-gray-900">
                                    {application.deadline.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                                </p>
                            </div>
                        )}
                    </div>

                    {application.nextStep && (
                        <div className="bg-white border border-blue-100 p-5 rounded-2xl shadow-sm">
                            <p className="text-xs font-bold text-blue-600 uppercase tracking-wider mb-2">Action Required / Next Step</p>
                            <p className="font-medium text-gray-900 text-lg">{application.nextStep}</p>
                        </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                        {application.contactPerson && (
                            <div>
                                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Primary Contact</h4>
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-brand-gold/10 rounded-full flex items-center justify-center font-bold text-brand-gold">
                                        {application.contactPerson.charAt(0)}
                                    </div>
                                    <p className="font-bold text-gray-900">{application.contactPerson}</p>
                                </div>
                            </div>
                        )}

                        {application.notes && (
                            <div className="sm:col-span-2">
                                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Submission Notes</h4>
                                <div className="bg-white p-5 rounded-2xl border border-gray-100 italic font-medium text-gray-600 leading-relaxed shadow-sm">
                                    "{application.notes}"
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                <div className="p-6 sm:p-8 bg-white border-t border-gray-100 flex flex-col sm:flex-row gap-4 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
                    {!isProducer && ['pending', 'reviewing', 'shortlisted'].includes(application.status) && (
                        <button
                            onClick={onWithdraw}
                            className="flex-1 py-3.5 bg-white border border-red-200 text-red-500 font-bold uppercase tracking-wider text-xs rounded-xl hover:bg-red-50 transition-all"
                        >
                            Withdraw Application
                        </button>
                    )}
                    {isProducer && onUpdateStatus && (
                        <div className="flex flex-1 gap-3">
                            <button
                                onClick={() => onUpdateStatus('rejected')}
                                className="flex-1 py-3.5 bg-white border border-gray-200 text-gray-700 font-bold uppercase tracking-wider text-[10px] rounded-xl hover:bg-gray-50 transition-all"
                            >
                                Reject
                            </button>
                            <button
                                onClick={() => onUpdateStatus('shortlisted')}
                                className="flex-1 py-3.5 bg-purple-600 text-white font-bold uppercase tracking-wider text-[10px] rounded-xl hover:bg-purple-700 transition-all shadow-lg shadow-purple-200"
                            >
                                Shortlist
                            </button>
                            <button
                                onClick={() => onUpdateStatus('accepted')}
                                className="flex-2 py-3.5 bg-green-500 text-white font-bold uppercase tracking-wider text-[10px] rounded-xl hover:bg-green-600 transition-all shadow-lg shadow-green-200"
                            >
                                Hire / Accept
                            </button>
                        </div>
                    )}
                    {application.contactPerson && (
                        <button
                            onClick={() => onMessage?.(application.company, application.projectTitle)}
                            className="flex-1 py-3.5 bg-gray-900 text-white font-bold uppercase tracking-wider text-xs rounded-xl hover:bg-black transition-all flex items-center justify-center gap-2 shadow-lg shadow-gray-200"
                        >
                            <MessageCircle className="w-5 h-5" />
                            Direct Message
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}
