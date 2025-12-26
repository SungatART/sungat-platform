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
        <div
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4 transition-all"
            onClick={onClose}
        >
            <div
                className="bg-white rounded-t-[2.5rem] sm:rounded-3xl max-w-2xl w-full shadow-2xl max-h-[95vh] sm:max-h-[90vh] overflow-hidden flex flex-col animate-slide-up sm:animate-scale-in border-t-2 sm:border-2 border-black"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Mobile Pull Bar */}
                <div className={`${getStatusColor(application.status)} sm:hidden flex justify-center py-4`}>
                    <div className="w-12 h-1.5 bg-white/40 rounded-full" />
                </div>

                <div className={`${getStatusColor(application.status)} text-white p-6 sm:p-8 relative`}>
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 p-2 bg-black/20 hover:bg-black/40 rounded-full transition-all text-white"
                        aria-label="Close"
                    >
                        <XCircle className="w-6 h-6" />
                    </button>
                    <div className="inline-block px-3 py-1 bg-black/20 backdrop-blur-md rounded-lg text-[10px] font-black uppercase tracking-[0.2em] mb-3">
                        {application.status}
                    </div>
                    <h3 className="text-3xl sm:text-4xl font-black mb-2 tracking-tighter uppercase leading-none">{application.projectTitle}</h3>
                    <p className="text-lg font-bold opacity-90 italic">Role: {application.role}</p>
                    <p className="text-sm font-black uppercase tracking-widest opacity-75">{application.company}</p>
                </div>

                <div className="p-6 sm:p-8 space-y-8 overflow-y-auto flex-1">
                    <div className="grid grid-cols-2 gap-6 pb-6 border-b border-gray-100">
                        <div>
                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Applied Date</p>
                            <p className="text-lg font-black text-black">
                                {application.appliedDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                            </p>
                        </div>
                        {application.deadline && (
                            <div>
                                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Decision Deadline</p>
                                <p className="text-lg font-black text-black">
                                    {application.deadline.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                                </p>
                            </div>
                        )}
                    </div>

                    {application.nextStep && (
                        <div className="bg-yellow-50 border-2 border-black p-5 rounded-2xl shadow-brutal active:shadow-none transition-all">
                            <p className="text-[10px] font-black text-yellow-800 uppercase tracking-widest mb-1">Action Required / Next Step</p>
                            <p className="font-bold text-black text-lg">{application.nextStep}</p>
                        </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                        {application.contactPerson && (
                            <div>
                                <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Primary Contact</h4>
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center font-black text-black">
                                        {application.contactPerson.charAt(0)}
                                    </div>
                                    <p className="font-black text-black leading-tight uppercase">{application.contactPerson}</p>
                                </div>
                            </div>
                        )}

                        {application.notes && (
                            <div className="sm:col-span-2">
                                <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Submission Notes</h4>
                                <div className="bg-gray-50 p-5 rounded-2xl border-2 border-gray-100 italic font-medium text-gray-600 leading-relaxed shadow-inner">
                                    "{application.notes}"
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                <div className="p-6 sm:p-8 bg-gray-50 border-t-2 border-black flex flex-col sm:flex-row gap-4">
                    {!isProducer && ['pending', 'reviewing', 'shortlisted'].includes(application.status) && (
                        <button
                            onClick={onWithdraw}
                            className="flex-1 py-4 bg-white border-2 border-red-500 text-red-500 font-black uppercase tracking-widest text-xs rounded-xl hover:bg-red-50 transition-all shadow-brutal active:translate-y-0.5 active:shadow-none"
                        >
                            Withdraw
                        </button>
                    )}
                    {isProducer && onUpdateStatus && (
                        <div className="flex flex-1 gap-2">
                            <button
                                onClick={() => onUpdateStatus('rejected')}
                                className="flex-1 py-4 bg-white border-2 border-black text-black font-black uppercase tracking-widest text-[10px] rounded-xl hover:bg-gray-100 transition-all shadow-brutal active:translate-y-0.5"
                            >
                                Reject
                            </button>
                            <button
                                onClick={() => onUpdateStatus('shortlisted')}
                                className="flex-1 py-4 bg-purple-600 text-white font-black uppercase tracking-widest text-[10px] rounded-xl border-2 border-black transition-all shadow-brutal active:translate-y-0.5"
                            >
                                Shortlist
                            </button>
                            <button
                                onClick={() => onUpdateStatus('accepted')}
                                className="flex-2 py-4 bg-green-500 text-white font-black uppercase tracking-widest text-[10px] rounded-xl border-2 border-black transition-all shadow-brutal active:translate-y-0.5"
                            >
                                Hire / Accept
                            </button>
                        </div>
                    )}
                    {application.contactPerson && (
                        <button
                            onClick={() => onMessage?.(application.company, application.projectTitle)}
                            className="flex-1 py-4 bg-black text-white font-black uppercase tracking-widest text-xs rounded-xl hover:bg-gray-800 transition-all shadow-brutal active:translate-y-0.5 active:shadow-none border-2 border-black flex items-center justify-center gap-2"
                        >
                            <MessageCircle className="w-5 h-5" />
                            Send Direct Message
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}
