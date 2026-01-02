import { useState } from 'react';
import { MoreVertical, Star, Calendar, Users, Edit, Trash2, Phone, Mail } from 'lucide-react';

interface RosterMember {
    id: string;
    name: string;
    category: string;
    status: 'available' | 'booked' | 'unavailable';
    nextGig?: string;
    earnings: number;
    rating: number;
    image: string;
}

interface AgencyRosterProps {
    onMessage?: (recipientId: string, context?: string) => void;
}

export function AgencyRoster({ onMessage }: AgencyRosterProps) {
    const [roster] = useState<RosterMember[]>([
        {
            id: '1',
            name: 'Zara Sheikh',
            category: 'Lead Actress',
            status: 'booked',
            nextGig: 'Dec 15 - TVC Shoot',
            earnings: 450000,
            rating: 4.9,
            image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
        },
        {
            id: '2',
            name: 'Ahmed Ali',
            category: 'Voice Artist',
            status: 'available',
            earnings: 120000,
            rating: 4.8,
            image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=200',
        },
        {
            id: '3',
            name: 'Sana Mir',
            category: 'Model',
            status: 'booked',
            nextGig: 'Dec 18 - Fashion Week',
            earnings: 850000,
            rating: 5.0,
            image: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&q=80&w=200',
        },
        {
            id: '4',
            name: 'Bilal Khan',
            category: 'Stunt Double',
            status: 'unavailable',
            earnings: 50000,
            rating: 4.5,
            image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
        },
        {
            id: '5',
            name: 'Hina Altaf',
            category: 'Makeup Artist',
            status: 'available',
            earnings: 210000,
            rating: 4.7,
            image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200',
        }
    ]);

    return (
        <div className="space-y-8 animate-fade-in font-body">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h2 className="text-4xl font-bold text-white tracking-tight">Talent Roster</h2>
                    <p className="text-gray-500 font-medium mt-1">Manage your agency's professional pool ({roster.length} active nodes)</p>
                </div>
                <button
                    aria-label="Onboard new talent"
                    className="bg-brand-gold text-black px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3 shadow-xl shadow-brand-gold/20"
                >
                    <Users className="w-5 h-5" />
                    <span>Onboard Talent</span>
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {roster.map((member) => (
                    <div key={member.id} className="bg-zinc-900/40 backdrop-blur-xl rounded-[2.5rem] border border-white/5 hover:border-brand-gold/30 transition-all duration-500 overflow-hidden group shadow-2xl">
                        {/* Header */}
                        <div className="p-8 flex items-start gap-6">
                            <div className="relative">
                                <img
                                    src={member.image}
                                    alt={member.name}
                                    loading="lazy"
                                    className="w-20 h-20 rounded-2xl object-cover border border-white/10 group-hover:border-brand-gold/50 transition-colors"
                                />
                                <div className="absolute -bottom-2 -right-2 bg-zinc-950 p-1.5 rounded-lg border border-white/10 shadow-xl">
                                    <div className="flex items-center gap-1">
                                        <Star className="w-3 h-3 fill-brand-gold text-brand-gold" />
                                        <span className="text-[10px] font-black text-white">{member.rating}</span>
                                    </div>
                                </div>
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="flex items-start justify-between mb-1">
                                    <h3 className="font-bold text-xl text-white truncate group-hover:text-brand-gold transition-colors">{member.name}</h3>
                                    <button
                                        aria-label="More options"
                                        className="text-gray-500 hover:text-white transition-colors"
                                    >
                                        <MoreVertical className="w-5 h-5" />
                                    </button>
                                </div>
                                <p className="text-xs text-brand-gold/60 font-black uppercase tracking-widest mb-4 italic">{member.category}</p>
                                <div className="text-sm font-bold text-white/40">
                                    PKR <span className="text-white text-lg">{(member.earnings / 1000).toFixed(0)}K</span>
                                </div>
                            </div>
                        </div>

                        {/* Status Bar */}
                        <div className="px-8 py-4 bg-white/5 border-y border-white/5 flex items-center justify-between">
                            <div className={`flex items-center gap-2 text-[10px] font-black uppercase tracking-widest
                                ${member.status === 'booked' ? 'text-electric-blue' :
                                    member.status === 'available' ? 'text-tv-green' : 'text-gray-500'}`}>
                                <div className={`w-1.5 h-1.5 rounded-full animate-pulse
                                    ${member.status === 'booked' ? 'bg-electric-blue' :
                                        member.status === 'available' ? 'bg-tv-green' : 'bg-gray-500'}`} />
                                {member.status}
                            </div>
                        </div>

                        {/* Next Gig / Info */}
                        <div className="p-8 pt-6 space-y-6">
                            {member.nextGig ? (
                                <div className="flex items-center gap-4 text-xs text-white/70 bg-white/5 p-4 rounded-2xl border border-white/5">
                                    <Calendar className="w-4 h-4 text-brand-gold" />
                                    <span className="font-medium tracking-tight leading-relaxed">{member.nextGig}</span>
                                </div>
                            ) : (
                                <div className="text-xs text-gray-600 italic p-4 text-center bg-white/[0.02] rounded-2xl border border-dashed border-white/10">
                                    No upcoming engagements
                                </div>
                            )}

                            {/* Quick Actions */}
                            <div className="flex items-center gap-3 pt-2">
                                <button
                                    aria-label={`Edit ${member.name}`}
                                    title="Edit Node"
                                    className="flex-1 py-3.5 bg-white text-black text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-brand-gold transition-all flex items-center justify-center gap-2"
                                >
                                    <Edit className="w-3.5 h-3.5" /> Edit
                                </button>
                                <button
                                    aria-label={`Call ${member.name}`}
                                    title="Voice Line"
                                    className="p-3.5 bg-white/5 border border-white/10 rounded-xl text-gray-400 hover:text-white hover:border-white/30 transition-all"
                                >
                                    <Phone className="w-4 h-4" />
                                </button>
                                <button
                                    aria-label={`Message ${member.name}`}
                                    title="Send Transmission"
                                    onClick={() => onMessage?.(member.name, 'Agency Node Contact')}
                                    className="p-3.5 bg-white/5 border border-white/10 rounded-xl text-gray-400 hover:text-white hover:border-white/30 transition-all"
                                >
                                    <Mail className="w-4 h-4" />
                                </button>
                                <button
                                    aria-label={`Remove ${member.name}`}
                                    title="Decommission"
                                    className="p-3.5 bg-white/5 border border-white/10 rounded-xl text-gray-600 hover:text-record-red hover:border-record-red/30 transition-all"
                                >
                                    <Trash2 className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
