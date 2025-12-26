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
        <div className="space-y-6 animate-fade-in font-montserrat">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-black text-black">Talent Roster</h2>
                    <p className="text-gray-600">Manage your agency's talent pool ({roster.length} active)</p>
                </div>
                <button className="btn-primary flex items-center gap-2">
                    <Users className="w-4 h-4" />
                    <span>Add New Talent</span>
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {roster.map((member) => (
                    <div key={member.id} className="glass-card group hover:border-black/20 transition-all duration-500">
                        {/* Header */}
                        <div className="p-4 flex items-start gap-4">
                            <img
                                src={member.image}
                                alt={member.name}
                                className="w-16 h-16 rounded-xl object-cover border border-gray-200"
                            />
                            <div className="flex-1 min-w-0">
                                <div className="flex items-start justify-between">
                                    <h3 className="font-bold text-lg text-black truncate">{member.name}</h3>
                                    <button className="text-gray-400 hover:text-black">
                                        <MoreVertical className="w-5 h-5" />
                                    </button>
                                </div>
                                <p className="text-sm text-gray-500 font-medium mb-1">{member.category}</p>
                                <div className="flex items-center gap-1">
                                    <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                                    <span className="text-xs font-bold">{member.rating}</span>
                                </div>
                            </div>
                        </div>

                        {/* Status Bar */}
                        <div className="px-4 py-2 border-y border-gray-100/10 bg-white/5 flex items-center justify-between">
                            <div className={`flex items-center gap-2 text-xs font-bold uppercase tracking-wide
                ${member.status === 'booked' ? 'text-blue-600' :
                                    member.status === 'available' ? 'text-green-600' : 'text-gray-500'}`}>
                                <span className={`w-2 h-2 rounded-full 
                  ${member.status === 'booked' ? 'bg-blue-600' :
                                        member.status === 'available' ? 'bg-green-600' : 'bg-gray-500'}`}>
                                </span>
                                {member.status}
                            </div>
                            <span className="text-xs font-bold text-gray-900">
                                PKR {member.earnings.toLocaleString()}
                            </span>
                        </div>

                        {/* Next Gig / Info */}
                        <div className="p-4">
                            {member.nextGig ? (
                                <div className="flex items-center gap-3 text-sm text-gray-700 bg-blue-50 p-3 rounded-lg border border-blue-100">
                                    <Calendar className="w-4 h-4 text-blue-600 flex-shrink-0" />
                                    <span className="font-medium">{member.nextGig}</span>
                                </div>
                            ) : (
                                <div className="text-sm text-gray-400 italic p-3 text-center">
                                    No upcoming gigs scheduled
                                </div>
                            )}

                            {/* Quick Actions */}
                            <div className="flex items-center gap-2 mt-4 pt-4 border-t border-gray-100 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                                <button title="Edit Participant" className="flex-1 py-2 bg-black text-white text-xs font-bold uppercase rounded hover:bg-gray-800 transition-colors flex items-center justify-center gap-2">
                                    <Edit className="w-3 h-3" /> Edit
                                </button>
                                <button title="Call Participant" className="p-2 border border-gray-200 rounded hover:border-black hover:bg-gray-50 transition-colors">
                                    <Phone className="w-3 h-3 text-black" />
                                </button>
                                <button
                                    title="Email Participant"
                                    onClick={() => onMessage?.(member.name, 'Agency Representation')}
                                    className="p-2 border border-gray-200 rounded hover:border-black hover:bg-gray-50 transition-colors"
                                >
                                    <Mail className="w-3 h-3 text-black" />
                                </button>
                                <button title="Remove from Roster" className="p-2 border border-gray-200 rounded hover:border-red-500 hover:bg-red-50 hover:text-red-500 transition-colors">
                                    <Trash2 className="w-3 h-3" />
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
