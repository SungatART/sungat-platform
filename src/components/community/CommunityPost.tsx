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

    return (
        <div className="bg-zinc-900/40 backdrop-blur-sm border border-white/5 rounded-[2.5rem] p-8 sm:p-10 shadow-xl hover:border-brand-gold/30 transition-all duration-500 group">
            {/* Post Header */}
            <div className="flex items-start justify-between mb-6">
                <div className="flex items-start gap-4 flex-1">
                    {/* Avatar */}
                    {post.profiles.avatar_url ? (
                        <img
                            src={post.profiles.avatar_url}
                            alt={post.profiles.full_name}
                            className="w-14 h-14 rounded-2xl object-cover border border-white/10 grayscale group-hover:grayscale-0 transition-all duration-500 shadow-lg"
                        />
                    ) : (
                        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-brand-gold to-brand-gold/80 flex items-center justify-center font-bold text-white text-xl shadow-lg">
                            {post.profiles.full_name.charAt(0)}
                        </div>
                    )}

                    {/* User Info */}
                    <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap mb-1">
                            <h3 className="font-bold text-white text-base">
                                {post.profiles.full_name}
                            </h3>
                            {post.profiles.is_verified && (
                                <div className="flex items-center gap-1 px-2 py-0.5 bg-brand-gold/10 text-brand-gold border border-brand-gold/20 rounded-full">
                                    <Check className="w-3 h-3" />
                                    <span className="text-[8px] font-bold uppercase tracking-widest">
                                        Verified
                                    </span>
                                </div>
                            )}
                            {post.type !== 'update' && (
                                <div className="flex items-center gap-1.5 px-3 py-1 bg-white/5 text-white/60 border border-white/10 rounded-full">
                                    {getTypeIcon()}
                                    <span className="text-[9px] font-bold uppercase tracking-wider">
                                        {post.type}
                                    </span>
                                </div>
                            )}
                        </div>
                        <div className="flex items-center gap-2 text-xs text-gray-500">
                            <span className="font-semibold uppercase tracking-wider text-brand-gold/60">
                                {post.profiles.role?.replace('_', ' ')}
                            </span>
                            <span className="opacity-30">•</span>
                            <span>
                                {formatDistanceToNow(new Date(post.created_at), { addSuffix: true })}
                            </span>
                            {post.location && (
                                <>
                                    <span className="opacity-30">•</span>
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
                <button className="p-2 hover:bg-white/5 rounded-full transition-colors" title="More options" aria-label="More options">
                    <MoreVertical className="w-5 h-5 text-gray-500" />
                </button>
            </div>

            {/* Post Content */}
            <div className="mb-6">
                <p className="text-gray-300 text-base leading-relaxed whitespace-pre-wrap font-medium">
                    {post.content}
                </p>
            </div>

            {/* Post Image */}
            {post.image_url && (
                <div className="mb-8 rounded-3xl overflow-hidden border border-white/5 shadow-2xl">
                    <img
                        src={post.image_url}
                        alt="Post content"
                        className="w-full h-auto object-cover grayscale brightness-75 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-700"
                    />
                </div>
            )}

            {/* Engagement Stats */}
            <div className="flex items-center gap-4 mb-6 pb-6 border-b border-white/5 text-xs text-gray-500">
                {post.likes_count > 0 && (
                    <span className="font-bold uppercase tracking-widest flex items-center gap-1">
                        <Heart className="w-3 h-3 fill-brand-gold text-brand-gold" />
                        {post.likes_count} {post.likes_count === 1 ? 'Like' : 'Likes'}
                    </span>
                )}
                {post.comments_count > 0 && (
                    <span className="font-bold uppercase tracking-widest flex items-center gap-1">
                        <MessageCircle className="w-3 h-3 text-brand-gold" />
                        {post.comments_count} {post.comments_count === 1 ? 'Comment' : 'Comments'}
                    </span>
                )}
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-3">
                <button
                    onClick={handleLike}
                    disabled={isLiking}
                    className={`flex-1 flex items-center justify-center gap-2 px-6 py-4 rounded-2xl font-bold text-xs uppercase tracking-widest transition-all ${post.user_has_liked
                        ? 'bg-brand-gold text-white shadow-lg shadow-brand-gold/20'
                        : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white border border-white/5'
                        }`}
                >
                    <Heart className={`w-4 h-4 ${post.user_has_liked ? 'fill-current' : ''}`} />
                    {post.user_has_liked ? 'Liked' : 'Like'}
                </button>

                <button
                    onClick={() => setShowComments(!showComments)}
                    className="flex-1 flex items-center justify-center gap-2 px-6 py-4 bg-white/5 text-gray-400 font-bold text-xs uppercase tracking-widest hover:bg-white/10 hover:text-white border border-white/5 rounded-2xl transition-all"
                >
                    <MessageCircle className="w-4 h-4" />
                    Comment
                </button>

                <button
                    className="p-4 bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white border border-white/5 rounded-2xl transition-all"
                    title="Share post"
                    aria-label="Share post"
                >
                    <Share2 className="w-4 h-4" />
                </button>
            </div>

            {/* Comments Section */}
            {showComments && (
                <div className="mt-8 pt-8 border-t border-white/5">
                    <CommentSection postId={post.id} />
                </div>
            )}
        </div>
    );
}
