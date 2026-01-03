import { useState, useRef, useMemo } from 'react';
import { Heart, MessageCircle, Share2, MoreVertical, MapPin, CheckCircle, Clock, Send, Image as ImageIcon } from 'lucide-react';
import { useScrollReveal } from '../hooks/useGSAP';
import { CommunityComment } from '../services/communityService';
import { useCommunity } from '../contexts/CommunityContext';
import { useAuth } from '../contexts/AuthContext';
import { logger } from '../lib/logger';

interface PostDisplay {
    id: string;
    author: {
        name: string;
        avatar: string;
        role: string;
        verified?: boolean;
        id: string;
    };
    content: string;
    image?: string;
    timestamp: string;
    likes: number;
    comments: number;
    type: 'update' | 'urgent' | 'workshop' | 'showcase';
    location?: string;
    userHasLiked: boolean;
}

function formatTimeAgo(dateString: string) {
    const date = new Date(dateString);
    const now = new Date();
    const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);

    let interval = seconds / 31536000;
    if (interval > 1) return Math.floor(interval) + " years ago";
    interval = seconds / 2592000;
    if (interval > 1) return Math.floor(interval) + " months ago";
    interval = seconds / 86400;
    if (interval > 1) return Math.floor(interval) + " days ago";
    interval = seconds / 3600;
    if (interval > 1) return Math.floor(interval) + " hours ago";
    interval = seconds / 60;
    if (interval > 1) return Math.floor(interval) + " minutes ago";
    return Math.floor(seconds) + " seconds ago";
}

export function SungatCircle() {
    const feedRef = useRef<HTMLDivElement>(null);
    useScrollReveal();
    const { posts: contextPosts, loading, createPost, toggleLike, getComments, addComment } = useCommunity();
    const { profile } = useAuth();

    const [newPostContent, setNewPostContent] = useState('');
    const [expandedComments, setExpandedComments] = useState<Set<string>>(new Set());
    const [postComments, setPostComments] = useState<Record<string, CommunityComment[]>>({});
    const [commentInputs, setCommentInputs] = useState<Record<string, string>>({});

    const formattedPosts = useMemo(() => {
        return contextPosts.map(p => ({
            id: p.id,
            author: {
                name: p.profiles?.full_name || 'Unknown',
                avatar: p.profiles?.avatar_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100', // Fallback
                role: p.profiles?.role || 'User',
                verified: p.profiles?.is_verified,
                id: p.author_id
            },
            content: p.content,
            image: p.image_url || undefined,
            timestamp: formatTimeAgo(p.created_at),
            likes: p.likes_count,
            comments: p.comments_count,
            type: p.type as PostDisplay['type'],
            location: p.location || undefined,
            userHasLiked: p.user_has_liked
        }));
    }, [contextPosts]);

    const handleCreatePost = async () => {
        if (!newPostContent.trim()) return;
        try {
            await createPost(newPostContent, 'update');
            setNewPostContent('');
        } catch (err) {
            logger.error('Failed to create post', err, 'SungatCircle');
        }
    };

    const handleToggleLike = async (id: string) => {
        try {
            await toggleLike(id);
        } catch (err) {
            logger.error('Failed to toggle like', err, 'SungatCircle');
        }
    };

    const toggleComments = async (id: string) => {
        const isExpanded = expandedComments.has(id);
        setExpandedComments(prev => {
            const next = new Set(prev);
            if (isExpanded) {
                next.delete(id);
            } else {
                next.add(id);
            }
            return next;
        });

        if (!isExpanded && !postComments[id]) {
            try {
                const comments = await getComments(id);
                if (comments) {
                    setPostComments(prev => ({ ...prev, [id]: comments }));
                }
            } catch (err) {
                logger.error('Failed to load comments', err, 'SungatCircle');
            }
        }
    };

    const handleSendComment = async (postId: string) => {
        const content = commentInputs[postId];
        if (!content?.trim()) return;

        try {
            await addComment(postId, content);
            // Refresh comments
            const comments = await getComments(postId);
            if (comments) {
                setPostComments(prev => ({ ...prev, [postId]: comments }));
            }
            setCommentInputs(prev => ({ ...prev, [postId]: '' }));
        } catch (err) {
            logger.error('Failed to add comment', err, 'SungatCircle');
        }
    };

    return (
        <div ref={feedRef} className="max-w-2xl mx-auto space-y-8 font-body pb-20">
            {/* Create Post Input */}
            <div className="card-glass p-6 rounded-3xl border-white/5 animate-fade-in-up relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>

                <div className="flex gap-4">
                    <div className="w-12 h-12 bg-white/10 rounded-full flex-shrink-0 overflow-hidden border border-white/10">
                        <img
                            src={profile?.avatar_url || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100"}
                            alt="Your Avatar"
                            className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                        />
                    </div>
                    <div className="flex-1">
                        <textarea
                            placeholder="Share an update, opportunity, or showcase your work..."
                            value={newPostContent}
                            onChange={(e) => setNewPostContent(e.target.value)}
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-gray-500 focus:outline-none focus:border-brand-gold/50 focus:ring-1 focus:ring-brand-gold/50 transition-all min-h-[100px] resize-none"
                        />
                        <div className="flex items-center justify-between mt-4">
                            <div className="flex gap-2 text-gray-400">
                                <button className="p-2 hover:bg-white/10 rounded-lg transition-colors text-brand-gold hover:text-white" title="Add Media">
                                    <ImageIcon className="w-5 h-5" />
                                </button>
                                <button className="p-2 hover:bg-white/10 rounded-lg transition-colors hover:text-white" title="Select time">
                                    <Clock className="w-5 h-5" />
                                </button>
                                <button className="p-2 hover:bg-white/10 rounded-lg transition-colors hover:text-white" title="Add location">
                                    <MapPin className="w-5 h-5" />
                                </button>
                            </div>
                            <button
                                onClick={handleCreatePost}
                                disabled={!newPostContent.trim()}
                                className="bg-white text-black px-6 py-2 rounded-xl font-black uppercase tracking-widest text-xs hover:scale-105 transition-all shadow-lg hover:bg-brand-gold hover:text-white hover:shadow-xl disabled:opacity-50 disabled:hover:scale-100 disabled:hover:bg-white"
                            >
                                Post Update
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Feed */}
            {loading ? (
                <div className="text-center text-gray-500 py-10">Loading community updates...</div>
            ) : formattedPosts.length === 0 ? (
                <div className="text-center text-gray-500 py-10">
                    <p>No posts yet. Be the first to share an update!</p>
                </div>
            ) : formattedPosts.map((post, index) => (
                <div
                    key={post.id}
                    className="card-glass p-0 rounded-3xl border-white/5 hover:border-white/20 transition-all duration-500 animate-fade-in-up group overflow-hidden"
                    style={{ animationDelay: `${index * 150}ms` }}
                >
                    <div className="p-6">
                        {/* Header */}
                        <div className="flex items-start justify-between mb-4">
                            <div className="flex items-center gap-3">
                                <img
                                    src={post.author.avatar}
                                    alt={post.author.name}
                                    className="w-10 h-10 rounded-full object-cover border border-white/10"
                                />
                                <div>
                                    <div className="flex items-center gap-2">
                                        <h3 className="font-bold text-white text-sm">{post.author.name}</h3>
                                        {post.author.verified && (
                                            <CheckCircle className="w-3.5 h-3.5 text-brand-gold fill-brand-gold/10" />
                                        )}
                                    </div>
                                    <p className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">{post.author.role}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="text-[10px] text-gray-600 font-medium">{post.timestamp}</span>
                                <button className="text-gray-500 hover:text-white transition-colors" title="More options">
                                    <MoreVertical className="w-4 h-4" />
                                </button>
                            </div>
                        </div>

                        {/* Content */}
                        <div className="mb-4">
                            {post.type === 'urgent' && (
                                <span className="inline-block px-2 py-1 bg-red-500/20 text-red-500 border border-red-500/30 text-[10px] font-black rounded mb-3 uppercase tracking-widest shadow-lg shadow-red-500/10">
                                    Urgent Casting
                                </span>
                            )}
                            {post.type === 'workshop' && (
                                <span className="inline-block px-2 py-1 bg-talent-purple/20 text-talent-purple border border-talent-purple/30 text-[10px] font-black rounded mb-3 uppercase tracking-widest shadow-lg shadow-talent-purple/10">
                                    Workshop
                                </span>
                            )}
                            {post.type === 'showcase' && (
                                <span className="inline-block px-2 py-1 bg-brand-gold/10 text-brand-gold border border-brand-gold/20 text-[10px] font-black rounded mb-3 uppercase tracking-widest shadow-lg shadow-brand-gold/10">
                                    Showcase
                                </span>
                            )}
                            <p className="text-gray-300 leading-relaxed whitespace-pre-wrap text-sm">{post.content}</p>
                        </div>

                        {/* Image Attachment */}
                        {post.image && (
                            <div className="mb-4 rounded-2xl overflow-hidden border border-white/5 relative group/image">
                                <img src={post.image} alt="Post content" className="w-full h-auto object-cover opacity-90 group-hover/image:opacity-100 transition-opacity duration-500" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover/image:opacity-100 transition-opacity"></div>
                            </div>
                        )}

                        {/* Actions */}
                        <div className="flex items-center gap-6 pt-4 border-t border-white/5">
                            <button
                                onClick={() => handleToggleLike(post.id)}
                                className={`flex items-center gap-2 text-xs font-bold uppercase tracking-wider transition-all active:scale-95 ${post.userHasLiked ? 'text-red-500' : 'text-gray-500 hover:text-red-500'}`}
                            >
                                <Heart className={`w-4 h-4 ${post.userHasLiked ? 'fill-current animate-bounce-short' : ''}`} />
                                <span>{post.likes}</span>
                            </button>
                            <button
                                onClick={() => toggleComments(post.id)}
                                className={`flex items-center gap-2 text-xs font-bold uppercase tracking-wider transition-colors ${expandedComments.has(post.id) ? 'text-white' : 'text-gray-500 hover:text-white'}`}
                            >
                                <MessageCircle className="w-4 h-4" />
                                <span>{post.comments}</span>
                            </button>
                            <button className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gray-500 hover:text-brand-gold transition-colors ml-auto">
                                <Share2 className="w-4 h-4" />
                                <span>Share</span>
                            </button>
                        </div>
                    </div>

                    {/* Native Comment Section */}
                    {expandedComments.has(post.id) && (
                        <div className="bg-white/5 p-6 border-t border-white/5 animate-slide-down">
                            <div className="space-y-4 mb-6 max-h-60 overflow-y-auto custom-scrollbar">
                                {(postComments[post.id] || []).map(comment => (
                                    <div key={comment.id} className="flex gap-3 group/comment">
                                        <div className="w-8 h-8 bg-white/10 rounded-full flex-shrink-0 border border-white/10 overflow-hidden">
                                            <img src={comment.profiles.avatar_url || 'https://via.placeholder.com/32'} alt="User" className="w-full h-full object-cover" />
                                        </div>
                                        <div className="flex-1">
                                            <div className="bg-white/5 p-3 rounded-2xl rounded-tl-none border border-white/5">
                                                <div className="flex items-center gap-2 mb-1">
                                                    <p className="text-xs font-bold text-white">{comment.profiles.full_name}</p>
                                                    <span className="text-[10px] text-gray-600">• {formatTimeAgo(comment.created_at)}</span>
                                                </div>
                                                <p className="text-xs text-gray-400 leading-relaxed">{comment.content}</p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                                {(!postComments[post.id] || postComments[post.id].length === 0) && (
                                    <p className="text-center text-xs text-gray-500">No comments yet. Be the first!</p>
                                )}
                            </div>

                            <div className="flex gap-3">
                                <input
                                    type="text"
                                    placeholder="Write a comment..."
                                    value={commentInputs[post.id] || ''}
                                    onChange={(e) => setCommentInputs(prev => ({ ...prev, [post.id]: e.target.value }))}
                                    onKeyPress={(e) => e.key === 'Enter' && handleSendComment(post.id)}
                                    className="flex-1 bg-black/20 border border-white/10 rounded-xl px-4 py-2 text-sm text-white placeholder:text-gray-600 focus:outline-none focus:border-white/30 transition-colors"
                                />
                                <button
                                    onClick={() => handleSendComment(post.id)}
                                    className="p-2 bg-white text-black rounded-xl hover:bg-brand-gold hover:text-white hover:scale-105 transition-all shadow-lg" title="Send Comment" aria-label="Send Comment">
                                    <Send className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            ))}
        </div>
    );
}
