import { useState } from 'react';
import { Briefcase, MapPin, Calendar, DollarSign, Users, Clock, Send, Plus, X } from 'lucide-react';
import { CastingCallEditor } from './CastingCallEditor';

export interface CastingCall {
    id: string;
    title: string;
    productionCompany: string;
    projectType: 'film' | 'tv' | 'commercial' | 'theater' | 'web-series';
    roles: {
        name: string;
        description: string;
        requirements: string[];
        compensation?: string;
    }[];
    location: string;
    shootingDates?: {
        start: Date;
        end: Date;
    };
    applicationDeadline: Date;
    budget?: string;
    description: string;
    requirements: string[];
    perks?: string[];
    postedDate: Date;
    applicantsCount?: number;
    status: 'open' | 'closed' | 'filled';
}

interface CastingCallBoardProps {
    castingCalls: CastingCall[];
    onApply?: (castingCallId: string, roleIndex: number) => void;
    onViewDetails?: (castingCall: CastingCall) => void;
    isProducer?: boolean;
    onCreate?: (call: Partial<CastingCall>) => void;
}

export function CastingCallBoard({ castingCalls, onViewDetails, isProducer, onCreate }: CastingCallBoardProps) {
    const [selectedType, setSelectedType] = useState<string>('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [isEditorOpen, setIsEditorOpen] = useState(false);

    const projectTypes = [
        { value: 'all', label: 'All Projects' },
        { value: 'film', label: 'Film' },
        { value: 'tv', label: 'TV Series' },
        { value: 'commercial', label: 'Commercial' },
        { value: 'theater', label: 'Theater' },
        { value: 'web-series', label: 'Web Series' },
    ];

    const filteredCalls = castingCalls.filter(call => {
        const matchesType = selectedType === 'all' || call.projectType === selectedType;
        const matchesSearch = call.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            call.productionCompany.toLowerCase().includes(searchQuery.toLowerCase()) ||
            call.location.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesType && matchesSearch && call.status === 'open';
    });

    const getProjectTypeColor = (type: CastingCall['projectType']) => {
        switch (type) {
            case 'film': return 'bg-purple-100 text-purple-800 border-purple-200';
            case 'tv': return 'bg-blue-100 text-blue-800 border-blue-200';
            case 'commercial': return 'bg-green-100 text-green-800 border-green-200';
            case 'theater': return 'bg-red-100 text-red-800 border-red-200';
            case 'web-series': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
            default: return 'bg-gray-100 text-gray-800 border-gray-200';
        }
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-3xl font-black text-gray-900 mb-2">Casting Calls</h2>
                    <p className="text-gray-600">
                        {isProducer ? 'Manage your casting calls' : 'Find your next opportunity'}
                    </p>
                </div>
                <div className="flex items-center gap-3">
                    {isProducer && (
                        <button
                            onClick={() => setIsEditorOpen(true)}
                            className="bg-black text-white px-4 py-2 rounded-xl font-bold flex items-center gap-2 hover:bg-gray-800 transition-colors"
                        >
                            <Plus className="w-5 h-5" />
                            Create New
                        </button>
                    )}
                    <div className="bg-black text-white px-4 py-2 rounded-lg">
                        <p className="text-2xl font-black">{filteredCalls.length}</p>
                        <p className="text-xs">Open Positions</p>
                    </div>
                </div>
            </div>

            {/* Filters */}
            <div className="flex flex-col md:flex-row gap-4">
                <input
                    type="text"
                    placeholder="Search by title, company, or location..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:border-black transition-colors"
                />
                <select
                    value={selectedType}
                    onChange={(e) => setSelectedType(e.target.value)}
                    className="px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:border-black transition-colors bg-white font-semibold"
                >
                    {projectTypes.map(type => (
                        <option key={type.value} value={type.value}>{type.label}</option>
                    ))}
                </select>
            </div>

            {/* Casting Calls Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {filteredCalls.map(call => (
                    <div
                        key={call.id}
                        className="bg-white border-2 border-gray-200 rounded-2xl overflow-hidden hover:border-black hover:shadow-xl transition-all duration-300 cursor-pointer group"
                        onClick={() => onViewDetails?.(call)}
                    >
                        {/* Header */}
                        <div className="p-6 bg-gradient-to-r from-black to-gray-900 text-white">
                            <div className="flex items-start justify-between mb-3">
                                <div className="flex-1">
                                    <h3 className="text-xl font-black mb-2 group-hover:text-gray-200 transition-colors">
                                        {call.title}
                                    </h3>
                                    <p className="text-sm text-gray-300">{call.productionCompany}</p>
                                </div>
                                <span className={`px-3 py-1 rounded-full text-xs font-bold border-2 ${getProjectTypeColor(call.projectType)} bg-white`}>
                                    {call.projectType.toUpperCase()}
                                </span>
                            </div>
                            <div className="flex flex-wrap gap-3 text-sm">
                                <div className="flex items-center gap-1">
                                    <MapPin className="w-4 h-4" />
                                    <span>{call.location}</span>
                                </div>
                                <div className="flex items-center gap-1">
                                    <Calendar className="w-4 h-4" />
                                    <span>Deadline: {call.applicationDeadline.toLocaleDateString()}</span>
                                </div>
                            </div>
                        </div>

                        {/* Body */}
                        <div className="p-6 space-y-4">
                            <p className="text-gray-700 line-clamp-3">{call.description}</p>

                            {/* Roles */}
                            <div>
                                <p className="text-sm font-bold text-gray-900 mb-2 flex items-center gap-2">
                                    <Users className="w-4 h-4" />
                                    Roles ({call.roles.length})
                                </p>
                                <div className="space-y-2">
                                    {call.roles.slice(0, 2).map((role, idx) => (
                                        <div key={idx} className="bg-gray-50 p-3 rounded-lg border border-gray-200">
                                            <p className="font-bold text-gray-900 text-sm">{role.name}</p>
                                            <p className="text-xs text-gray-600 line-clamp-2">{role.description}</p>
                                            {role.compensation && (
                                                <p className="text-xs text-green-600 font-semibold mt-1">
                                                    {role.compensation}
                                                </p>
                                            )}
                                        </div>
                                    ))}
                                    {call.roles.length > 2 && (
                                        <p className="text-sm text-gray-500 text-center">
                                            +{call.roles.length - 2} more roles
                                        </p>
                                    )}
                                </div>
                            </div>

                            {/* Stats */}
                            <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                                <div className="flex items-center gap-4 text-sm text-gray-600">
                                    {call.applicantsCount !== undefined && (
                                        <div className="flex items-center gap-1">
                                            <Users className="w-4 h-4" />
                                            <span>{call.applicantsCount} applicants</span>
                                        </div>
                                    )}
                                    <div className="flex items-center gap-1">
                                        <Clock className="w-4 h-4" />
                                        <span>Posted {call.postedDate.toLocaleDateString()}</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Footer */}
                        <div className="px-6 py-4 bg-gray-50 border-t-2 border-gray-200">
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    onViewDetails?.(call);
                                }}
                                className="w-full px-4 py-3 bg-black text-white font-bold rounded-xl hover:bg-gray-900 transition-colors flex items-center justify-center gap-2"
                            >
                                <Send className="w-4 h-4" />
                                {isProducer ? 'View Details' : 'View & Apply'}
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {filteredCalls.length === 0 && (
                <div className="text-center py-16 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-300">
                    <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Briefcase className="w-8 h-8 text-gray-400" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">No Casting Calls Found</h3>
                    <p className="text-gray-600">Try adjusting your filters or check back later for new opportunities</p>
                </div>
            )}

            {isEditorOpen && (
                <CastingCallEditor
                    onSave={(data) => {
                        onCreate?.(data);
                        setIsEditorOpen(false);
                    }}
                    onCancel={() => setIsEditorOpen(false)}
                />
            )}
        </div>
    );
}

// Casting Call Detail Modal
interface CastingCallDetailProps {
    castingCall: CastingCall;
    onClose: () => void;
    onApply?: (roleIdx: number) => void;
    isProducer?: boolean;
    onEdit?: () => void;
}

export function CastingCallDetail({ castingCall, onClose, onApply, isProducer, onEdit }: CastingCallDetailProps) {
    const [selectedRole, setSelectedRole] = useState<number | null>(null);

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
            <div className="bg-white rounded-2xl max-w-4xl w-full shadow-2xl my-8">
                {/* Header */}
                <div className="p-6 sm:p-8 bg-gradient-to-r from-black to-gray-900 text-white rounded-t-2xl relative">
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 p-2 hover:bg-white/10 rounded-lg transition-colors sm:hidden"
                        aria-label="Close"
                    >
                        <X className="w-6 h-6" />
                    </button>
                    <h2 className="text-2xl sm:text-3xl font-black mb-3 pr-8 sm:pr-0">{castingCall.title}</h2>
                    <p className="text-base sm:text-lg text-gray-300 mb-4">{castingCall.productionCompany}</p>
                    <div className="flex flex-wrap gap-4 text-xs sm:text-sm">
                        <div className="flex items-center gap-2">
                            <MapPin className="w-4 h-4 text-gray-400" />
                            <span>{castingCall.location}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4 text-gray-400" />
                            <span>Deadline: {new Date(castingCall.applicationDeadline).toLocaleDateString()}</span>
                        </div>
                        {castingCall.budget && (
                            <div className="flex items-center gap-2">
                                <DollarSign className="w-4 h-4 text-gray-400" />
                                <span>{castingCall.budget}</span>
                            </div>
                        )}
                    </div>
                </div>

                {/* Body */}
                <div className="p-6 sm:p-8 space-y-8 max-h-[60vh] sm:max-h-[70vh] overflow-y-auto custom-scrollbar">
                    {/* Description */}
                    <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                        <h3 className="text-xl font-black text-gray-900 mb-3">About the Project</h3>
                        <p className="text-gray-700 leading-relaxed">{castingCall.description}</p>
                    </div>

                    {/* Shooting Dates */}
                    {castingCall.shootingDates && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="p-4 bg-gray-50 rounded-xl border border-gray-100">
                                <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Shooting Start</p>
                                <p className="text-lg font-black text-gray-900">
                                    {new Date(castingCall.shootingDates.start).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                                </p>
                            </div>
                            <div className="p-4 bg-gray-50 rounded-xl border border-gray-100">
                                <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Shooting End</p>
                                <p className="text-lg font-black text-gray-900">
                                    {new Date(castingCall.shootingDates.end).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                                </p>
                            </div>
                        </div>
                    )}

                    {/* Roles */}
                    <div>
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-xl font-black text-gray-900">Available Roles</h3>
                            <span className="text-sm font-bold text-gray-500">{castingCall.roles.length} Opening(s)</span>
                        </div>
                        <div className="grid grid-cols-1 gap-4">
                            {castingCall.roles.map((role, idx) => (
                                <div
                                    key={idx}
                                    className={`group border-2 rounded-2xl p-6 cursor-pointer transition-all duration-300 relative overflow-hidden ${selectedRole === idx
                                        ? 'border-black bg-black text-white shadow-xl'
                                        : 'border-gray-100 bg-white hover:border-gray-300 hover:shadow-md'
                                        }`}
                                    onClick={() => setSelectedRole(idx)}
                                >
                                    {selectedRole === idx && (
                                        <div className="absolute top-0 right-0 p-2">
                                            <div className="bg-white/20 rounded-full p-1">
                                                <Users className="w-4 h-4 text-white" />
                                            </div>
                                        </div>
                                    )}
                                    <div className="flex items-start justify-between mb-3">
                                        <h4 className={`text-lg font-black ${selectedRole === idx ? 'text-white' : 'text-gray-900'}`}>{role.name}</h4>
                                        {role.compensation && (
                                            <span className={`font-bold text-sm ${selectedRole === idx ? 'text-gray-200' : 'text-green-600'}`}>
                                                {role.compensation}
                                            </span>
                                        )}
                                    </div>
                                    <p className={`text-sm mb-4 leading-relaxed ${selectedRole === idx ? 'text-gray-300' : 'text-gray-600'}`}>
                                        {role.description}
                                    </p>
                                    {role.requirements && role.requirements.length > 0 && (
                                        <div className={`pt-4 border-t ${selectedRole === idx ? 'border-white/10' : 'border-gray-100'}`}>
                                            <p className={`text-xs font-bold uppercase tracking-wider mb-2 ${selectedRole === idx ? 'text-gray-400' : 'text-gray-900'}`}>
                                                Requirements:
                                            </p>
                                            <ul className={`grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1 text-xs ${selectedRole === idx ? 'text-gray-300' : 'text-gray-600'}`}>
                                                {role.requirements.map((req, reqIdx) => (
                                                    <li key={reqIdx} className="flex items-center gap-2">
                                                        <span className={`w-1 h-1 rounded-full ${selectedRole === idx ? 'bg-white/40' : 'bg-gray-400'}`} />
                                                        {req}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Requirements & Perks */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {castingCall.requirements.length > 0 && (
                            <div>
                                <h3 className="text-lg font-black text-gray-900 mb-3 flex items-center gap-2">
                                    <Briefcase className="w-5 h-5" />
                                    General Requirements
                                </h3>
                                <ul className="space-y-3">
                                    {castingCall.requirements.map((req, idx) => (
                                        <li key={idx} className="flex items-start gap-3 text-sm text-gray-700">
                                            <div className="w-5 h-5 rounded-full bg-gray-100 flex-shrink-0 flex items-center justify-center mt-0.5">
                                                <div className="w-1.5 h-1.5 rounded-full bg-black" />
                                            </div>
                                            {req}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        {castingCall.perks && castingCall.perks.length > 0 && (
                            <div>
                                <h3 className="text-lg font-black text-gray-900 mb-3 flex items-center gap-2">
                                    <DollarSign className="w-5 h-5" />
                                    Perks & Benefits
                                </h3>
                                <ul className="space-y-3">
                                    {castingCall.perks.map((perk, idx) => (
                                        <li key={idx} className="flex items-start gap-3 text-sm text-gray-700">
                                            <div className="w-5 h-5 rounded-full bg-green-50 flex-shrink-0 flex items-center justify-center mt-0.5">
                                                <div className="w-1.5 h-1.5 rounded-full bg-green-600" />
                                            </div>
                                            {perk}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>
                </div>

                {/* Footer */}
                <div className="p-6 bg-gray-50 rounded-b-2xl border-t-2 border-gray-200 flex flex-col sm:flex-row gap-3">
                    <button
                        onClick={onClose}
                        className="w-full sm:flex-1 px-6 py-4 bg-white border-2 border-gray-200 text-gray-700 font-bold rounded-2xl hover:bg-gray-50 hover:border-black transition-all"
                    >
                        Close
                    </button>
                    {isProducer ? (
                        <button
                            onClick={onEdit}
                            className="w-full sm:flex-[2] px-6 py-4 bg-black text-white font-bold rounded-2xl hover:bg-gray-800 transition-all flex items-center justify-center gap-2 shadow-lg shadow-black/20"
                        >
                            <Send className="w-5 h-5" />
                            Edit Casting Call
                        </button>
                    ) : (
                        <button
                            onClick={() => {
                                if (selectedRole !== null) {
                                    onApply?.(selectedRole);
                                }
                            }}
                            disabled={selectedRole === null}
                            className="w-full sm:flex-[2] px-6 py-4 bg-black text-white font-bold rounded-2xl hover:bg-gray-800 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-lg shadow-black/20"
                        >
                            <Send className="w-5 h-5" />
                            {selectedRole !== null
                                ? `Apply for ${castingCall.roles[selectedRole].name}`
                                : 'Select a Role to Apply'}
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}
