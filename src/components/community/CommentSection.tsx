import { useState, useEffect } from 'react';
import { Send } from 'lucide-react';
import { useCommunity } from '../../contexts/CommunityContext';
import { CommunityComment } from '../../services/communityService';
import { formatDistanceToNow } from 'date-fns';

interface CommentSectionProps {
    postId: string;
}

export function CommentSection({ postId }: CommentSectionProps) {
    const { getComments, addComment } = useCommunity();
    const [comments, setComments] = useState<CommunityComment[]>([]);
    const [newComment, setNewComment] = useState('');
    const [loading, setLoading] = useState(false);
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        loadComments();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [postId]);

    const loadComments = async () => {
        setLoading(true);
        try {
            const data = await getComments(postId);
            setComments(data);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!newComment.trim() || submitting) return;

        setSubmitting(true);
        try {
            await addComment(postId, newComment);
            setNewComment('');
            await loadComments();
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="space-y-4">
            <h4 className="font-display font-black text-white text-sm uppercase tracking-tight">
                Comments ({comments.length})
            </h4>

            {/* Comment Input */}
            <form onSubmit={handleSubmit} className="flex gap-2">
                <input
                    type="text"
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    placeholder="Add a comment..."
                    className="flex-1 px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-600 focus:outline-none focus:border-tv-green focus:bg-white/10 transition-all text-sm"
                />
                <button
                    type="submit"
                    disabled={!newComment.trim() || submitting}
                    className="px-4 py-2.5 bg-tv-green text-black font-black rounded-xl hover:bg-white transition-all disabled:opacity-30 disabled:cursor-not-allowed shadow-glow-white active:scale-95"
                    aria-label="Send comment"
                >
                    <Send className="w-4 h-4" />
                </button>
            </form>

            {/* Comments List */}
            {loading ? (
                <div className="space-y-3">
                    {[1, 2].map(i => (
                        <div key={i} className="flex gap-3 animate-pulse">
                            <div className="w-8 h-8 bg-white/10 rounded-full" />
                            <div className="flex-1 space-y-2">
                                <div className="h-3 bg-white/10 rounded w-1/4" />
                                <div className="h-3 bg-white/10 rounded w-3/4" />
                            </div>
                        </div>
                    ))}
                </div>
            ) : comments.length === 0 ? (
                <p className="text-gray-500 text-sm text-center py-4 italic">
                    No comments yet. Be the first to comment!
                </p>
            ) : (
                <div className="space-y-4 max-h-96 overflow-y-auto luxury-scroll">
                    {comments.map(comment => (
                        <div key={comment.id} className="flex gap-3">
                            {/* Avatar */}
                            {comment.profiles.avatar_url ? (
                                <img
                                    src={comment.profiles.avatar_url}
                                    alt={comment.profiles.full_name}
                                    className="w-8 h-8 rounded-full object-cover border border-white/20 flex-shrink-0"
                                />
                            ) : (
                                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-tv-green to-white flex items-center justify-center font-black text-black text-xs flex-shrink-0">
                                    {comment.profiles.full_name.charAt(0)}
                                </div>
                            )}

                            {/* Comment Content */}
                            <div className="flex-1 min-w-0">
                                <div className="bg-white/5 border border-white/10 rounded-2xl px-4 py-3">
                                    <h5 className="font-bold text-white text-sm mb-1">
                                        {comment.profiles.full_name}
                                    </h5>
                                    <p className="text-gray-300 text-sm leading-relaxed">
                                        {comment.content}
                                    </p>
                                </div>
                                <p className="text-[10px] text-gray-600 mt-1 ml-4 font-bold uppercase tracking-widest">
                                    {formatDistanceToNow(new Date(comment.created_at), { addSuffix: true })}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
