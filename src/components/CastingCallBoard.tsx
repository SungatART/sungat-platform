import { useState } from 'react';
import { Briefcase, MapPin, Calendar, DollarSign, Clock, Send, Plus, X, Search } from 'lucide-react';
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
    isRecommended?: boolean;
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


    return (
        <div className="space-y-8 animate-fade-in-up">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-white/5">
                <div>
                    <h2 className="text-3xl font-bold text-white mb-2 tracking-tight">Casting Board</h2>
                    <p className="text-gray-400 font-medium max-w-xl">
                        {isProducer ? 'Manage your active casting calls and find the perfect talent.' : 'Discover and apply to premium casting opportunities from top production houses.'}
                    </p>
                </div>
                <div className="flex items-center gap-4">
                    {isProducer && (
                        <button
                            onClick={() => setIsEditorOpen(true)}
                            className="bg-white text-black px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-brand-gold hover:text-white transition-all shadow-lg active:scale-95"
                        >
                            <Plus className="w-4 h-4" />
                            Post New Call
                        </button>
                    )}
                    <div className="bg-white/5 border border-white/10 px-5 py-2.5 rounded-xl shadow-lg backdrop-blur-sm">
                        <p className="text-2xl font-bold text-white leading-none">{filteredCalls.length}</p>
                        <p className="text-xs font-bold uppercase tracking-wide text-gray-500 mt-1">Active Calls</p>
                    </div>
                </div>
            </div>

            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-4 items-center bg-white/5 p-2 rounded-2xl border border-white/10 shadow-lg backdrop-blur-sm">
                <div className="relative flex-1 w-full group">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-brand-gold transition-colors w-4 h-4" />
                    <input
                        type="text"
                        placeholder="Search project, production, location..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-12 pr-4 py-3 bg-transparent rounded-xl focus:outline-none text-white placeholder-gray-500 font-medium"
                    />
                </div>
                <div className="w-px h-8 bg-white/10 hidden sm:block" />
                <div className="w-full sm:w-auto">
                    <select
                        value={selectedType}
                        onChange={(e) => setSelectedType(e.target.value)}
                        className="w-full sm:w-48 px-4 py-3 bg-zinc-900/50 hover:bg-zinc-900 border-none rounded-xl focus:ring-0 text-gray-400 focus:text-white font-bold text-sm cursor-pointer transition-colors"
                        aria-label="Filter by project type"
                        title="Filter by project type"
                    >
                        {projectTypes.map(type => (
                            <option key={type.value} value={type.value}>{type.label}</option>
                        ))}
                    </select>
                </div>
            </div>

            {/* Casting Calls Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-8">
                {filteredCalls.map(call => (
                    <div
                        key={call.id}
                        className="bg-zinc-900/40 backdrop-blur-md rounded-2xl border border-white/5 shadow-2xl hover:border-brand-gold/30 transition-all duration-300 cursor-pointer group flex flex-col h-full overflow-hidden"
                        onClick={() => onViewDetails?.(call)}
                    >
                        {/* Header Area */}
                        <div className="p-6 pb-4 border-b border-white/5 relative bg-white/[0.02]">
                            <div className="flex items-start justify-between mb-3">
                                <span className="bg-white/5 border border-white/10 px-3 py-1 rounded-full text-[10px] font-bold text-gray-400 uppercase tracking-widest group-hover:bg-brand-gold group-hover:text-white group-hover:border-brand-gold transition-all">
                                    {call.projectType}
                                </span>
                                <div className="text-xs font-medium text-gray-500">
                                    {new Date(call.postedDate).toLocaleDateString()}
                                </div>
                            </div>
                            <h3 className="text-xl font-bold text-white leading-tight mb-1 group-hover:text-brand-gold transition-colors line-clamp-1">
                                {call.title}
                            </h3>
                            <div className="flex items-center justify-between mb-4">
                                <p className="text-xs font-medium text-gray-500">
                                    by <span className="text-white font-bold">{call.productionCompany}</span>
                                </p>
                                {call.isRecommended && (
                                    <span className="bg-green-500/10 text-green-500 text-[10px] font-bold uppercase tracking-wide px-2 py-0.5 rounded-full border border-green-500/20">
                                        Match
                                    </span>
                                )}
                            </div>

                            <div className="space-y-2">
                                <div className="flex items-center gap-2 text-xs font-semibold text-gray-500">
                                    <MapPin className="w-3.5 h-3.5 text-gray-600" />
                                    <span>{call.location}</span>
                                </div>
                                <div className="flex items-center gap-2 text-xs font-semibold text-gray-500">
                                    <Clock className="w-3.5 h-3.5 text-gray-600" />
                                    <span>Deadline: {call.applicationDeadline.toLocaleDateString()}</span>
                                </div>
                            </div>
                        </div>

                        {/* Description */}
                        <div className="p-6 pt-5 flex-1 flex flex-col">
                            <p className="text-gray-400 text-sm leading-relaxed mb-6 line-clamp-2 font-medium">
                                "{call.description}"
                            </p>

                            {/* Roles Summary */}
                            <div className="bg-black/20 rounded-xl p-4 border border-white/5 group-hover:bg-black/30 transition-all flex-1">
                                <div className="flex items-center justify-between mb-3 pb-2 border-b border-white/5">
                                    <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Open Roles</span>
                                    <span className="text-[10px] font-bold text-brand-gold uppercase">{call.roles.length} Position(s)</span>
                                </div>
                                <div className="space-y-2">
                                    {call.roles.slice(0, 2).map((role, idx) => (
                                        <div key={idx} className="flex items-center justify-between gap-2">
                                            <span className="text-sm font-bold text-gray-300 truncate">{role.name}</span>
                                            {role.compensation && (
                                                <span className="text-[10px] font-semibold text-green-500 bg-green-500/10 px-2 py-0.5 rounded-full whitespace-nowrap border border-green-500/20">{role.compensation}</span>
                                            )}
                                        </div>
                                    ))}
                                    {call.roles.length > 2 && (
                                        <p className="text-[10px] text-gray-500 text-center font-bold uppercase mt-2">
                                            + {call.roles.length - 2} More
                                        </p>
                                    )}
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="pt-6 mt-auto">
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        onViewDetails?.(call);
                                    }}
                                    className="w-full py-3 bg-white/5 border border-white/10 text-gray-400 group-hover:bg-white group-hover:text-black group-hover:border-white transition-all rounded-xl font-bold uppercase tracking-wider text-xs shadow-lg"
                                >
                                    {isProducer ? 'Review Details' : 'View Opportunity'}
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {filteredCalls.length === 0 && (
                <div className="text-center py-20 bg-gray-50 rounded-2xl border border-dashed border-gray-200">
                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
                        <Briefcase className="w-8 h-8 text-gray-400" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">No Active Calls</h3>
                    <p className="text-gray-500 text-sm font-medium max-w-sm mx-auto">There are currently no casting calls that match your filters. Try adjusting your search criteria.</p>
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
        <div
            className="fixed inset-0 bg-black/80 backdrop-blur-md z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4 transition-all"
            onClick={onClose}
        >
            <div
                className="bg-zinc-950 rounded-t-[2.5rem] sm:rounded-[2.5rem] max-w-4xl w-full shadow-2xl max-h-[90vh] overflow-hidden flex flex-col animate-slide-up sm:animate-scale-in border border-white/10"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Mobile Pull Bar */}
                <div className="sm:hidden flex justify-center py-4 bg-gray-50 border-b border-gray-100">
                    <div className="w-12 h-1.5 bg-gray-300 rounded-full" />
                </div>

                {/* Header */}
                {/* Header */}
                <div className="p-6 sm:p-10 bg-white/5 border-b border-white/5 relative">
                    <button
                        onClick={onClose}
                        className="absolute top-6 right-6 p-2 bg-black/20 hover:bg-black/40 rounded-full transition-all text-gray-400 hover:text-white shadow-sm border border-white/10"
                        aria-label="Close"
                    >
                        <X className="w-6 h-6" />
                    </button>
                    <div className="flex flex-col gap-4">
                        <div className="inline-flex">
                            <span className="px-3 py-1 bg-black/20 rounded-full text-xs font-bold uppercase tracking-wider text-gray-400 border border-white/10 shadow-sm">
                                {castingCall.projectType}
                            </span>
                        </div>
                        <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-none">{castingCall.title}</h2>
                        <p className="text-lg sm:text-xl font-bold text-gray-400 mb-2">{castingCall.productionCompany}</p>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-8 pt-6 mt-2 border-t border-white/5">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-black/20 rounded-lg shadow-sm">
                                    <MapPin className="w-5 h-5 text-gray-400" />
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Location</span>
                                    <span className="font-bold text-sm text-gray-200">{castingCall.location}</span>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-black/20 rounded-lg shadow-sm">
                                    <Calendar className="w-5 h-5 text-gray-400" />
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Deadline</span>
                                    <span className="font-bold text-sm text-gray-200">{new Date(castingCall.applicationDeadline).toLocaleDateString()}</span>
                                </div>
                            </div>
                            {castingCall.budget && (
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-black/20 rounded-lg shadow-sm">
                                        <DollarSign className="w-5 h-5 text-gray-400" />
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Budget Est.</span>
                                        <span className="font-bold text-sm text-gray-200">{castingCall.budget}</span>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Body */}
                <div className="p-6 sm:p-10 space-y-10 overflow-y-auto flex-1 luxury-scroll bg-zinc-950">
                    {/* Description */}
                    <div className="space-y-4">
                        <h3 className="text-sm font-bold text-gray-500 uppercase tracking-widest">Brief & Concept</h3>
                        <p className="text-gray-300 text-lg leading-relaxed font-medium">{castingCall.description}</p>
                    </div>

                    {/* Roles Selection */}
                    <div className="space-y-6">
                        <div className="flex items-center justify-between">
                            <h3 className="text-sm font-bold text-gray-500 uppercase tracking-widest">Review Roles</h3>
                            <span className="text-xs font-bold text-brand-gold uppercase tracking-wide px-3 py-1 bg-brand-gold/10 rounded-full">{castingCall.roles.length} Position(s)</span>
                        </div>
                        <div className="grid grid-cols-1 gap-4">
                            {castingCall.roles.map((role, idx) => (
                                <div
                                    key={idx}
                                    className={`group border rounded-2xl p-6 cursor-pointer transition-all duration-300 relative overflow-hidden ${selectedRole === idx
                                        ? 'border-brand-gold bg-brand-gold/5 shadow-md scale-[1.01]'
                                        : 'border-white/5 bg-zinc-900/50 hover:border-white/20 hover:shadow-lg'
                                        }`}
                                    onClick={() => setSelectedRole(idx)}
                                >
                                    <div className="flex items-start justify-between mb-2">
                                        <h4 className={`text-xl font-bold tracking-tight ${selectedRole === idx ? 'text-white' : 'text-gray-200'}`}>{role.name}</h4>
                                        {role.compensation && (
                                            <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${selectedRole === idx ? 'bg-brand-gold text-white' : 'bg-green-500/10 text-green-500 border border-green-500/20'}`}>
                                                {role.compensation}
                                            </span>
                                        )}
                                    </div>
                                    <p className="text-base mb-6 font-medium leading-relaxed text-gray-400">
                                        {role.description}
                                    </p>

                                    {role.requirements && role.requirements.length > 0 && (
                                        <div className={`pt-5 border-t ${selectedRole === idx ? 'border-brand-gold/20' : 'border-white/5'}`}>
                                            <div className="flex flex-wrap gap-2">
                                                {role.requirements.map((req, reqIdx) => (
                                                    <span
                                                        key={reqIdx}
                                                        className={`text-[10px] font-bold uppercase tracking-wide px-3 py-1.5 rounded-full border ${selectedRole === idx
                                                            ? 'bg-black/20 border-brand-gold/30 text-gray-300'
                                                            : 'bg-black/20 border-white/5 text-gray-500'}`}
                                                    >
                                                        {req}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Schedule & Requirements */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10 p-8 bg-black/20 rounded-2xl border border-white/5">
                        {castingCall.shootingDates && (
                            <div className="space-y-4">
                                <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest">Production Schedule</h3>
                                <div className="flex flex-col gap-4">
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm font-semibold text-gray-400">Start Date</span>
                                        <span className="font-bold text-gray-200">{new Date(castingCall.shootingDates.start).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                                    </div>
                                    <div className="w-full h-px bg-white/5" />
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm font-semibold text-gray-400">Wrap Date</span>
                                        <span className="font-bold text-gray-200">{new Date(castingCall.shootingDates.end).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                                    </div>
                                </div>
                            </div>
                        )}

                        {castingCall.requirements.length > 0 && (
                            <div className="space-y-4">
                                <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest">Submission Terms</h3>
                                <ul className="space-y-3">
                                    {castingCall.requirements.map((req, idx) => (
                                        <li key={idx} className="flex items-start gap-3 text-sm font-medium text-gray-400">
                                            <div className="w-1.5 h-1.5 rounded-full bg-brand-gold mt-2 flex-shrink-0" />
                                            {req}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>
                </div>

                {/* Footer */}
                <div className="p-6 sm:p-8 bg-zinc-950 border-t border-white/5 flex flex-col sm:flex-row gap-4">
                    <button
                        onClick={onClose}
                        className="flex-1 py-4 bg-zinc-900 border border-white/10 text-gray-400 font-bold uppercase tracking-wider text-xs rounded-xl hover:bg-zinc-800 hover:text-white transition-all"
                    >
                        Back to Board
                    </button>
                    {isProducer ? (
                        <button
                            onClick={onEdit}
                            className="flex-[2] py-4 bg-white text-black font-bold uppercase tracking-wider text-xs rounded-xl hover:bg-brand-gold hover:text-white transition-all flex items-center justify-center gap-3 shadow-lg"
                        >
                            <Plus className="w-5 h-5" />
                            Edit Production Listing
                        </button>
                    ) : (
                        <button
                            onClick={() => {
                                if (selectedRole !== null) {
                                    onApply?.(selectedRole);
                                }
                            }}
                            disabled={selectedRole === null}
                            className="flex-[2] py-4 bg-brand-gold text-white font-black uppercase tracking-widest text-sm rounded-xl hover:bg-brand-gold/80 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3 shadow-lg shadow-brand-gold/20"
                        >
                            <Send className={`w-5 h-5 ${selectedRole !== null ? 'animate-bounce' : ''}`} />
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
