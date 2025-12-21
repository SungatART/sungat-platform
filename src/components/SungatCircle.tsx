import { useState, useRef } from 'react';
import { Heart, MessageCircle, Share2, MoreVertical, MapPin, CheckCircle, Clock, Send } from 'lucide-react';
import { useScrollReveal } from '../hooks/useGSAP';

interface Post {
    id: string;
    author: {
        name: string;
        avatar: string;
        role: string;
        verified?: boolean;
    };
    content: string;
    image?: string;
    timestamp: string;
    likes: number;
    comments: number;
    type: 'update' | 'urgent' | 'workshop' | 'showcase';
    location?: string;
}

export function SungatCircle() {
    const feedRef = useRef<HTMLDivElement>(null);
    useScrollReveal();

    const [posts, setPosts] = useState<Post[]>([
        {
            id: '1',
            author: {
                name: 'Farooq Mannan',
                avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=100',
                role: 'Director @ Indus Vision',
                verified: true
            },
            content: 'URGENT: Looking for a replacement lead actor for a TVC shoot in Lahore tomorrow! Must be fluent in Punjabi. DM me immediately!',
            timestamp: '2 hours ago',
            likes: 45,
            comments: 12,
            type: 'urgent',
            location: 'Lahore, PK'
        },
        {
            id: '2',
            author: {
                name: 'Arts Council Karachi',
                avatar: 'https://images.unsplash.com/photo-1595759792622-d7b61a33a598?auto=format&fit=crop&q=80&w=100',
                role: 'Institution',
                verified: true
            },
            content: 'Registration open for our "Method Acting 101" workshop with veteran actor Talat Hussain. Limited seats available! #Acting #Workshop #Karachi',
            image: 'https://images.unsplash.com/photo-1595759792622-d7b61a33a598?auto=format&fit=crop&q=80&w=600',
            timestamp: '5 hours ago',
            likes: 128,
            comments: 34,
            type: 'workshop',
            location: 'Karachi, PK'
        },
        {
            id: '3',
            author: {
                name: 'Sana Javed',
                avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=100',
                role: 'Make-up Artist',
                verified: false
            },
            content: 'Just wrapped up an amazing shoot for HSY! The energy on set was incredible. Can\'t wait to share the portfolio shots. 💄✨',
            image: 'https://images.unsplash.com/photo-1487412947132-75d5543be04e?auto=format&fit=crop&q=80&w=600',
            timestamp: '1 day ago',
            likes: 89,
            comments: 8,
            type: 'showcase'
        }
    ]);

    const [likedPosts, setLikedPosts] = useState<Set<string>>(new Set());
    const [expandedComments, setExpandedComments] = useState<Set<string>>(new Set());

    const toggleLike = (id: string) => {
        setLikedPosts(prev => {
            const next = new Set(prev);
            if (next.has(id)) {
                next.delete(id);
                setPosts(posts.map(p => p.id === id ? { ...p, likes: p.likes - 1 } : p));
            } else {
                next.add(id);
                setPosts(posts.map(p => p.id === id ? { ...p, likes: p.likes + 1 } : p));
            }
            return next;
        });
    };

    const toggleComments = (id: string) => {
        setExpandedComments(prev => {
            const next = new Set(prev);
            if (next.has(id)) {
                next.delete(id);
            } else {
                next.add(id);
            }
            return next;
        });
    };

    return (
        <div ref={feedRef} className="max-w-2xl mx-auto space-y-6 font-montserrat pb-20">
            {/* Create Post Input */}
            <div className="bg-white border-2 border-gray-200 rounded-2xl p-4 shadow-sm animate-fade-in-up">
                <div className="flex gap-4">
                    <div className="w-10 h-10 bg-gray-200 rounded-full flex-shrink-0 overflow-hidden">
                        <img
                            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100"
                            alt="Your Avatar"
                            className="w-full h-full object-cover"
                        />
                    </div>
                    <div className="flex-1">
                        <input
                            type="text"
                            placeholder="Share an update, opportunity, or showcase your work..."
                            className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-all"
                        />
                        <div className="flex items-center justify-between mt-3">
                            <div className="flex gap-2 text-gray-500">
                                <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors" title="Select time">
                                    <Clock className="w-5 h-5" />
                                </button>
                                <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors" title="Add location">
                                    <MapPin className="w-5 h-5" />
                                </button>
                            </div>
                            <button className="bg-black text-white px-6 py-2 rounded-lg font-bold hover:bg-gray-900 transition-colors">
                                Post
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Feed */}
            {posts.map((post, index) => (
                <div
                    key={post.id}
                    className="bg-white border-2 border-gray-200 rounded-2xl p-6 hover:shadow-lg transition-all duration-300 animate-fade-in-up"
                    style={{ animationDelay: `${index * 150}ms` }}
                >
                    {/* Header */}
                    <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-3">
                            <img
                                src={post.author.avatar}
                                alt={post.author.name}
                                className="w-12 h-12 rounded-full object-cover border-2 border-gray-100"
                            />
                            <div>
                                <div className="flex items-center gap-2">
                                    <h3 className="font-bold text-black">{post.author.name}</h3>
                                    {post.author.verified && (
                                        <CheckCircle className="w-4 h-4 text-blue-500 fill-blue-50" />
                                    )}
                                </div>
                                <p className="text-xs text-gray-500 font-medium">{post.author.role}</p>
                            </div>
                        </div>
                        <button className="text-gray-400 hover:text-black" title="More options">
                            <MoreVertical className="w-5 h-5" />
                        </button>
                    </div>

                    {/* Content */}
                    <div className="mb-4">
                        {post.type === 'urgent' && (
                            <span className="inline-block px-2 py-1 bg-red-100 text-red-700 text-xs font-bold rounded mb-2 uppercase tracking-wide">
                                Urgent
                            </span>
                        )}
                        {post.type === 'workshop' && (
                            <span className="inline-block px-2 py-1 bg-purple-100 text-purple-700 text-xs font-bold rounded mb-2 uppercase tracking-wide">
                                Workshop
                            </span>
                        )}
                        <p className="text-gray-800 leading-relaxed whitespace-pre-wrap">{post.content}</p>
                    </div>

                    {/* Image Attachment */}
                    {post.image && (
                        <div className="mb-4 rounded-xl overflow-hidden border border-gray-200">
                            <img src={post.image} alt="Post content" className="w-full h-auto object-cover" />
                        </div>
                    )}

                    {/* Meta */}
                    <div className="flex items-center gap-4 text-xs text-gray-500 mb-4 font-medium">
                        <span>{post.timestamp}</span>
                        {post.location && (
                            <span className="flex items-center gap-1">
                                <MapPin className="w-3 h-3" />
                                {post.location}
                            </span>
                        )}
                    </div>

                    {/* Actions */}
                    <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                        <button
                            onClick={() => toggleLike(post.id)}
                            className={`flex items-center gap-2 text-sm font-semibold transition-all active:scale-95 ${likedPosts.has(post.id) ? 'text-red-500' : 'text-gray-500 hover:text-red-500'}`}
                        >
                            <Heart className={`w-5 h-5 ${likedPosts.has(post.id) ? 'fill-current animate-bounce-short' : ''}`} />
                            <span>{post.likes}</span>
                        </button>
                        <button
                            onClick={() => toggleComments(post.id)}
                            className={`flex items-center gap-2 text-sm font-semibold transition-colors ${expandedComments.has(post.id) ? 'text-black' : 'text-gray-500 hover:text-black'}`}
                        >
                            <MessageCircle className="w-5 h-5" />
                            <span>{post.comments}</span>
                        </button>
                        <button className="flex items-center gap-2 text-sm font-semibold text-gray-500 hover:text-black transition-colors">
                            <Share2 className="w-5 h-5" />
                            <span>Share</span>
                        </button>
                    </div>

                    {/* Native Comment Section */}
                    {expandedComments.has(post.id) && (
                        <div className="mt-4 pt-4 border-t border-gray-100 animate-slide-down">
                            <div className="flex gap-3 mb-4">
                                <input
                                    type="text"
                                    placeholder="Write a comment..."
                                    className="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-black transition-colors"
                                />
                                <button className="p-2 bg-black text-white rounded-xl hover:bg-gray-800 transition-colors" title="Send Comment" aria-label="Send Comment">
                                    <Send className="w-4 h-4" />
                                </button>
                            </div>
                            <div className="space-y-4">
                                <div className="flex gap-3">
                                    <div className="w-8 h-8 bg-gray-200 rounded-full flex-shrink-0"></div>
                                    <div className="bg-gray-50 p-3 rounded-2xl rounded-tl-none">
                                        <p className="text-xs font-bold text-black mb-1">Ali Raza</p>
                                        <p className="text-sm text-gray-700">Is this opportunity still available? I have the required experience.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            ))}
        </div>
    );
}
