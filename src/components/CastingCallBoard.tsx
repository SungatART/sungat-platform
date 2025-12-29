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
        <div className="space-y-8 animate-page-enter">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-white/10">
                <div>
                    <h2 className="text-3xl sm:text-4xl font-display font-black text-white mb-2 uppercase tracking-tighter italic">Casting Deck</h2>
                    <p className="text-script text-sm sm:text-base font-medium">
                        {isProducer ? 'Oversee your active production requirements' : 'Synchronize with premium industry opportunities'}
                    </p>
                </div>
                <div className="flex items-center gap-4">
                    {isProducer && (
                        <button
                            onClick={() => setIsEditorOpen(true)}
                            className="bg-tv-green text-black px-6 py-3 rounded-xl font-black flex items-center gap-2 hover:bg-white transition-all shadow-glow-white uppercase tracking-widest text-xs"
                        >
                            <Plus className="w-4 h-4" />
                            Launch Call
                        </button>
                    )}
                    <div className="bg-white/5 border border-white/10 px-4 py-2 rounded-xl backdrop-blur-md">
                        <p className="text-2xl font-black text-tv-green leading-none">{filteredCalls.length}</p>
                        <p className="text-[10px] font-black uppercase tracking-widest text-gray-500 mt-1">Active</p>
                    </div>
                </div>
            </div>

            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-4 items-center">
                <div className="relative flex-1 w-full group">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-tv-green transition-colors w-4 h-4" />
                    <input
                        type="text"
                        placeholder="Search project, production, location..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-tv-green focus:bg-white/10 transition-all text-white placeholder-gray-600 text-sm font-bold"
                    />
                </div>
                <div className="w-full sm:w-auto">
                    <select
                        value={selectedType}
                        onChange={(e) => setSelectedType(e.target.value)}
                        className="w-full sm:w-48 px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-tv-green focus:bg-white/10 transition-all text-white font-black uppercase tracking-widest text-xs appearance-none cursor-pointer"
                        aria-label="Filter by project type"
                        title="Filter by project type"
                    >
                        {projectTypes.map(type => (
                            <option key={type.value} value={type.value} className="bg-void text-white">{type.label.toUpperCase()}</option>
                        ))}
                    </select>
                </div>
            </div>

            {/* Casting Calls Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-8">
                {filteredCalls.map(call => (
                    <div
                        key={call.id}
                        className="card-glass group cursor-pointer flex flex-col h-full border-white/5 hover:border-tv-green/30"
                        onClick={() => onViewDetails?.(call)}
                    >
                        {/* Header Area */}
                        <div className="p-6 pb-4 border-b border-white/5 relative">
                            <div className="flex items-start justify-between mb-3">
                                <span className="bg-white/5 border border-white/10 px-2.5 py-1 rounded-md text-[10px] font-black text-gray-400 uppercase tracking-widest group-hover:text-tv-green group-hover:border-tv-green/20 transition-all">
                                    {call.projectType}
                                </span>
                                <div className="text-[10px] font-black text-gray-600 uppercase tracking-tight">
                                    {new Date(call.postedDate).toLocaleDateString()}
                                </div>
                            </div>
                            <h3 className="text-xl font-display font-black text-white group-hover:text-tv-green transition-colors leading-tight mb-1 uppercase italic">
                                {call.title}
                            </h3>
                            <div className="flex items-center justify-between mb-4">
                                <p className="text-[10px] sm:text-xs font-black text-script uppercase tracking-widest">
                                    By {call.productionCompany}
                                </p>
                                {call.isRecommended && (
                                    <span className="bg-tv-green text-black text-[8px] font-black uppercase tracking-widest px-2 py-1 rounded shadow-glow-tv-green animate-pulse">
                                        Best Match
                                    </span>
                                )}
                            </div>

                            <div className="space-y-2">
                                <div className="flex items-center gap-2 text-[10px] font-bold text-gray-500 uppercase tracking-tighter">
                                    <MapPin className="w-3 h-3 text-tv-green" />
                                    <span>{call.location}</span>
                                </div>
                                <div className="flex items-center gap-2 text-[10px] font-bold text-gray-500 uppercase tracking-tighter">
                                    <Clock className="w-3 h-3 text-tv-green" />
                                    <span>Deadline: {call.applicationDeadline.toLocaleDateString()}</span>
                                </div>
                            </div>
                        </div>

                        {/* Description */}
                        <div className="p-6 pt-4 flex-1 flex flex-col">
                            <p className="text-gray-400 text-sm leading-relaxed mb-6 line-clamp-2 italic font-medium">
                                "{call.description}"
                            </p>

                            {/* Roles Summary */}
                            <div className="bg-white/5 rounded-xl p-4 border border-white/5 group-hover:bg-white/10 transition-all flex-1">
                                <div className="flex items-center justify-between mb-3 pb-2 border-b border-white/5">
                                    <span className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">Open Roles</span>
                                    <span className="text-[10px] font-black text-tv-green uppercase">{call.roles.length} Position(s)</span>
                                </div>
                                <div className="space-y-2">
                                    {call.roles.slice(0, 2).map((role, idx) => (
                                        <div key={idx} className="flex items-center justify-between gap-2">
                                            <span className="text-xs font-bold text-white truncate">{role.name.toUpperCase()}</span>
                                            {role.compensation && (
                                                <span className="text-[8px] font-black text-tv-green/80 uppercase whitespace-nowrap">{role.compensation}</span>
                                            )}
                                        </div>
                                    ))}
                                    {call.roles.length > 2 && (
                                        <p className="text-[10px] text-gray-600 text-center font-black uppercase mt-2">
                                            + {call.roles.length - 2} Additional Positions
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
                                    className="w-full py-3 bg-white/5 border border-white/10 text-white hover:bg-white hover:text-black transition-all rounded-xl font-black uppercase tracking-widest text-xs group-hover:shadow-glow-white"
                                >
                                    {isProducer ? 'Review Deck' : 'Secure Role'}
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {filteredCalls.length === 0 && (
                <div className="text-center py-20 bg-white/5 rounded-3xl border-2 border-dashed border-white/10">
                    <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6">
                        <Briefcase className="w-8 h-8 text-gray-700" />
                    </div>
                    <h3 className="text-xl font-display font-black text-white mb-2 uppercase tracking-tight">Signal Lost</h3>
                    <p className="text-gray-500 text-sm font-medium italic">No opportunities match the current frequency. Adjustment required.</p>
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
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4 transition-all"
            onClick={onClose}
        >
            <div
                className="bg-white rounded-t-[2.5rem] sm:rounded-3xl max-w-4xl w-full shadow-2xl max-h-[95vh] sm:max-h-[85vh] overflow-hidden flex flex-col animate-slide-up sm:animate-scale-in border-t-2 sm:border-2 border-black"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Mobile Pull Bar */}
                <div className="sm:hidden flex justify-center py-4 bg-black">
                    <div className="w-12 h-1.5 bg-white/40 rounded-full" />
                </div>

                {/* Header */}
                <div className="p-6 sm:p-10 bg-black text-white relative">
                    <button
                        onClick={onClose}
                        className="absolute top-6 right-6 p-2 bg-white/10 hover:bg-white/20 rounded-full transition-all text-white border border-white/20"
                        aria-label="Close"
                    >
                        <X className="w-6 h-6" />
                    </button>
                    <div className="flex flex-col gap-4">
                        <div className="inline-flex">
                            <span className="px-3 py-1 bg-white/10 backdrop-blur-md rounded-lg text-[10px] font-black uppercase tracking-[0.2em] border border-white/10">
                                {castingCall.projectType}
                            </span>
                        </div>
                        <h2 className="text-3xl sm:text-5xl font-black tracking-tighter uppercase leading-none">{castingCall.title}</h2>
                        <p className="text-lg sm:text-xl font-bold text-gray-400 italic mb-2">{castingCall.productionCompany}</p>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-8 pt-4 border-t border-white/10">
                            <div className="flex items-center gap-3">
                                <MapPin className="w-5 h-5 text-gray-500" />
                                <div className="flex flex-col">
                                    <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Location</span>
                                    <span className="font-bold text-sm">{castingCall.location}</span>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <Calendar className="w-5 h-5 text-gray-500" />
                                <div className="flex flex-col">
                                    <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Deadline</span>
                                    <span className="font-bold text-sm">{new Date(castingCall.applicationDeadline).toLocaleDateString()}</span>
                                </div>
                            </div>
                            {castingCall.budget && (
                                <div className="flex items-center gap-3">
                                    <DollarSign className="w-5 h-5 text-gray-500" />
                                    <div className="flex flex-col">
                                        <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Budget Est.</span>
                                        <span className="font-bold text-sm">{castingCall.budget}</span>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Body */}
                <div className="p-6 sm:p-10 space-y-10 overflow-y-auto flex-1 luxury-scroll">
                    {/* Description */}
                    <div className="space-y-4">
                        <h3 className="text-xs font-black text-black uppercase tracking-[0.3em] border-l-4 border-black pl-4">Brief & Concept</h3>
                        <p className="text-gray-700 text-lg leading-relaxed font-medium pl-5">{castingCall.description}</p>
                    </div>

                    {/* Roles Selection */}
                    <div className="space-y-6">
                        <div className="flex items-center justify-between">
                            <h3 className="text-xs font-black text-black uppercase tracking-[0.3em] border-l-4 border-black pl-4">Review Roles</h3>
                            <span className="text-xs font-black text-gray-400 uppercase tracking-widest px-3 py-1 bg-gray-50 rounded-lg">{castingCall.roles.length} Position(s)</span>
                        </div>
                        <div className="grid grid-cols-1 gap-4">
                            {castingCall.roles.map((role, idx) => (
                                <div
                                    key={idx}
                                    className={`group border-2 rounded-2xl p-6 cursor-pointer transition-all duration-300 relative overflow-hidden ${selectedRole === idx
                                        ? 'border-black bg-black text-white shadow-brutal translate-y-[-4px]'
                                        : 'border-gray-100 bg-white hover:border-black hover:shadow-md'
                                        }`}
                                    onClick={() => setSelectedRole(idx)}
                                >
                                    <div className="flex items-start justify-between mb-4">
                                        <h4 className={`text-xl font-black uppercase tracking-tight ${selectedRole === idx ? 'text-white' : 'text-black'}`}>{role.name}</h4>
                                        {role.compensation && (
                                            <span className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-widest ${selectedRole === idx ? 'bg-white/20 text-white' : 'bg-green-50 text-green-700 border border-green-200'}`}>
                                                {role.compensation}
                                            </span>
                                        )}
                                    </div>
                                    <p className={`text-base mb-6 font-medium leading-relaxed ${selectedRole === idx ? 'text-gray-300' : 'text-gray-600'}`}>
                                        {role.description}
                                    </p>

                                    {role.requirements && role.requirements.length > 0 && (
                                        <div className={`pt-5 border-t ${selectedRole === idx ? 'border-white/10' : 'border-gray-100'}`}>
                                            <div className="flex flex-wrap gap-2">
                                                {role.requirements.map((req, reqIdx) => (
                                                    <span
                                                        key={reqIdx}
                                                        className={`text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-md border ${selectedRole === idx
                                                            ? 'bg-white/10 border-white/20 text-gray-300'
                                                            : 'bg-gray-50 border-gray-100 text-gray-500'}`}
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
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                        {castingCall.shootingDates && (
                            <div className="space-y-4">
                                <h3 className="text-xs font-black text-black uppercase tracking-[0.3em] border-l-4 border-black pl-4">Production Cycle</h3>
                                <div className="bg-gray-50 p-6 rounded-2xl border-2 border-dashed border-gray-200 flex flex-col gap-4">
                                    <div className="flex items-center justify-between">
                                        <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Start Date</span>
                                        <span className="font-black text-black uppercase">{new Date(castingCall.shootingDates.start).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                                    </div>
                                    <div className="w-full h-px bg-gray-200" />
                                    <div className="flex items-center justify-between">
                                        <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Wrap Date</span>
                                        <span className="font-black text-black uppercase">{new Date(castingCall.shootingDates.end).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                                    </div>
                                </div>
                            </div>
                        )}

                        {castingCall.requirements.length > 0 && (
                            <div className="space-y-4">
                                <h3 className="text-xs font-black text-black uppercase tracking-[0.3em] border-l-4 border-black pl-4">Submission Terms</h3>
                                <ul className="space-y-3 pl-5">
                                    {castingCall.requirements.map((req, idx) => (
                                        <li key={idx} className="flex items-start gap-3 text-sm font-bold text-gray-700">
                                            <div className="w-1.5 h-1.5 rounded-full bg-black mt-1.5 flex-shrink-0" />
                                            {req}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>
                </div>

                {/* Footer */}
                <div className="p-6 sm:p-10 bg-gray-50 border-t-2 border-black flex flex-col sm:flex-row gap-4">
                    <button
                        onClick={onClose}
                        className="flex-1 py-4 bg-white border-2 border-black text-black font-black uppercase tracking-widest text-xs rounded-xl hover:bg-gray-100 transition-all shadow-brutal active:translate-y-0.5"
                    >
                        Back to Board
                    </button>
                    {isProducer ? (
                        <button
                            onClick={onEdit}
                            className="flex-[2] py-4 bg-black text-white font-black uppercase tracking-widest text-xs rounded-xl border-2 border-black hover:bg-gray-800 transition-all shadow-brutal active:translate-y-0.5 flex items-center justify-center gap-3"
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
                            className="flex-[2] py-4 bg-black text-white font-black uppercase tracking-widest text-sm rounded-xl border-2 border-black hover:bg-gray-900 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3 shadow-brutal active:translate-y-0.5"
                        >
                            <Send className={`w-5 h-5 ${selectedRole !== null ? 'animate-bounce' : ''}`} />
                            {selectedRole !== null
                                ? `Apply for ${castingCall.roles[selectedRole].name}`
                                : 'Select Position Above'}
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}
