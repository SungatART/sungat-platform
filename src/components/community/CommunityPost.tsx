import { useState } from 'react';
import { Heart, MessageCircle, Share2, MapPin, AlertCircle, Briefcase, Award, MoreVertical, Check } from 'lucide-react';
import { CommunityPost as CommunityPostType } from '../../services/communityService';
import { useCommunity } from '../../contexts/CommunityContext';
import { formatDistanceToNow } from 'date-fns';
import { CommentSection } from './CommentSection';

interface CommunityPostProps {
    post: CommunityPostType;
}

export function CommunityPost({ post }: CommunityPostProps) {
    const { toggleLike } = useCommunity();
    const [showComments, setShowComments] = useState(false);
    const [isLiking, setIsLiking] = useState(false);

    const handleLike = async () => {
        if (isLiking) return;
        setIsLiking(true);
        try {
            await toggleLike(post.id);
        } finally {
            setIsLiking(false);
        }
    };

    const getTypeIcon = () => {
        switch (post.type) {
            case 'urgent':
                return <AlertCircle className="w-4 h-4" />;
            case 'workshop':
                return <Briefcase className="w-4 h-4" />;
            case 'showcase':
                return <Award className="w-4 h-4" />;
            default:
                return null;
        }
    };

    const getTypeColor = () => {
        switch (post.type) {
            case 'urgent':
                return 'bg-red-500/20 text-red-400 border-red-500/30';
            case 'workshop':
                return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
            case 'showcase':
                return 'bg-purple-500/20 text-purple-400 border-purple-500/30';
            default:
                return 'bg-tv-green/20 text-tv-green border-tv-green/30';
        }
    };

    return (
        <div className="bg-black/40 backdrop-blur-xl border border-white/10 rounded-3xl p-6 shadow-2xl hover:border-white/20 transition-all">
            {/* Post Header */}
            <div className="flex items-start justify-between mb-4">
                <div className="flex items-start gap-4 flex-1">
                    {/* Avatar */}
                    {post.profiles.avatar_url ? (
                        <img
                            src={post.profiles.avatar_url}
                            alt={post.profiles.full_name}
                            className="w-12 h-12 rounded-full object-cover border-2 border-white/20"
                        />
                    ) : (
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-tv-green to-white flex items-center justify-center font-black text-black text-lg">
                            {post.profiles.full_name.charAt(0)}
                        </div>
                    )}

                    {/* User Info */}
                    <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                            <h3 className="font-bold text-white text-sm sm:text-base">
                                {post.profiles.full_name}
                            </h3>
                            {post.profiles.is_verified && (
                                <div className="flex items-center gap-1 px-2 py-0.5 bg-tv-green/20 border border-tv-green/30 rounded-full">
                                    <Check className="w-3 h-3 text-tv-green" />
                                    <span className="text-[10px] font-black uppercase tracking-widest text-tv-green">
                                        Verified
                                    </span>
                                </div>
                            )}
                            {post.type !== 'update' && (
                                <div className={`flex items-center gap-1 px-2 py-0.5 border rounded-full ${getTypeColor()}`}>
                                    {getTypeIcon()}
                                    <span className="text-[10px] font-black uppercase tracking-widest">
                                        {post.type}
                                    </span>
                                </div>
                            )}
                        </div>
                        <div className="flex items-center gap-2 mt-1 text-xs text-gray-500">
                            <span className="font-bold uppercase tracking-widest">
                                {post.profiles.role?.replace('_', ' ')}
                            </span>
                            <span>•</span>
                            <span>
                                {formatDistanceToNow(new Date(post.created_at), { addSuffix: true })}
                            </span>
                            {post.location && (
                                <>
                                    <span>•</span>
                                    <div className="flex items-center gap-1">
                                        <MapPin className="w-3 h-3" />
                                        <span>{post.location}</span>
                                    </div>
                                </>
                            )}
                        </div>
                    </div>
                </div>

                {/* More Options */}
                <button className="p-2 hover:bg-white/5 rounded-lg transition-colors" title="More options" aria-label="More options">
                    <MoreVertical className="w-5 h-5 text-gray-500" />
                </button>
            </div>

            {/* Post Content */}
            <div className="mb-4">
                <p className="text-white text-sm sm:text-base leading-relaxed whitespace-pre-wrap">
                    {post.content}
                </p>
            </div>

            {/* Post Image */}
            {post.image_url && (
                <div className="mb-4 rounded-2xl overflow-hidden border border-white/10">
                    <img
                        src={post.image_url}
                        alt="Post content"
                        className="w-full h-auto object-cover"
                    />
                </div>
            )}

            {/* Engagement Stats */}
            <div className="flex items-center gap-4 mb-4 pb-4 border-b border-white/10 text-xs text-gray-500">
                {post.likes_count > 0 && (
                    <span className="font-bold uppercase tracking-widest">
                        {post.likes_count} {post.likes_count === 1 ? 'Like' : 'Likes'}
                    </span>
                )}
                {post.comments_count > 0 && (
                    <span className="font-bold uppercase tracking-widest">
                        {post.comments_count} {post.comments_count === 1 ? 'Comment' : 'Comments'}
                    </span>
                )}
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-2">
                <button
                    onClick={handleLike}
                    disabled={isLiking}
                    className={`flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs uppercase tracking-widest transition-all ${post.user_has_liked
                            ? 'bg-tv-green/20 text-tv-green border border-tv-green/30 hover:bg-tv-green/30'
                            : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white border border-white/10'
                        }`}
                >
                    <Heart className={`w-4 h-4 ${post.user_has_liked ? 'fill-current' : ''}`} />
                    Like
                </button>

                <button
                    onClick={() => setShowComments(!showComments)}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white border border-white/10 rounded-xl font-bold text-xs uppercase tracking-widest transition-all"
                >
                    <MessageCircle className="w-4 h-4" />
                    Comment
                </button>

                <button
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white border border-white/10 rounded-xl font-bold text-xs uppercase tracking-widest transition-all"
                    title="Share post"
                    aria-label="Share post"
                >
                    <Share2 className="w-4 h-4" />
                    Share
                </button>
            </div>

            {/* Comments Section */}
            {showComments && (
                <div className="mt-6 pt-6 border-t border-white/10">
                    <CommentSection postId={post.id} />
                </div>
            )}
        </div>
    );
}
