import { useState, useMemo, useEffect } from 'react';
import { useCommunity } from '../contexts/CommunityContext';
import { useAuth } from '../contexts/AuthContext';
import { CommunityPost as CommunityPostComponent } from './community/CommunityPost';
import { CreatePostModal } from './community/CreatePostModal';
import { Plus, Sparkles, TrendingUp, Users, Heart } from 'lucide-react';
import { Spotlight } from './Spotlight';
import { followService } from '../services/followService';

export function CommunityFeed() {
    const { posts, loading } = useCommunity();
    const { user } = useAuth();
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [feedType, setFeedType] = useState<'trending' | 'following'>('trending');
    const [filter, setFilter] = useState<'all' | 'update' | 'urgent' | 'workshop' | 'showcase'>('all');

    // Get following list for filtering
    const [followingIds, setFollowingIds] = useState<string[]>([]);
    
    useEffect(() => {
        if (user && feedType === 'following') {
            followService.getFollowing(user.id).then(following => {
                setFollowingIds(following.map(f => f.following_id));
            });
        } else {
            setFollowingIds([]);
        }
    }, [user, feedType]);

    // Filter posts based on feed type and filter
    const filteredPosts = useMemo(() => {
        let filtered = posts;

        // Apply feed type filter
        if (feedType === 'following' && user) {
            filtered = filtered.filter(post => followingIds.includes(post.user_id));
        } else if (feedType === 'trending') {
            // Sort by likes + comments for trending
            filtered = [...filtered].sort((a, b) => {
                const aScore = (a.likes_count || 0) + (a.comments_count || 0);
                const bScore = (b.likes_count || 0) + (b.comments_count || 0);
                return bScore - aScore;
            });
        }

        // Apply type filter
        if (filter !== 'all') {
            filtered = filtered.filter(post => post.type === filter);
        }

        return filtered;
    }, [posts, feedType, filter, followingIds, user]);

    const filterButtons = [
        { value: 'all' as const, label: 'All Activity', icon: Sparkles },
        { value: 'update' as const, label: 'Updates', icon: TrendingUp },
        { value: 'urgent' as const, label: 'Urgent', icon: Users },
        { value: 'workshop' as const, label: 'Workshops', icon: Users },
        { value: 'showcase' as const, label: 'Showcase', icon: Sparkles },
    ];

    return (
        <div className="min-h-screen bg-black py-8 px-4 sm:px-6 lg:px-8 font-body relative overflow-hidden">
            <Spotlight className="absolute inset-0 pointer-events-none" size={1000} color="rgba(212, 175, 55, 0.05)">
                <div />
            </Spotlight>

            <div className="max-w-4xl mx-auto relative z-10">
                {/* Header */}
                <div className="mb-12">
                    <div className="bg-zinc-900/50 backdrop-blur-md border border-white/5 p-8 sm:p-12 rounded-[3rem] shadow-2xl">
                        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 border-b border-white/10 pb-8 mb-8">
                            <div>
                                <h1 className="text-4xl sm:text-5xl font-black mb-2 tracking-tight uppercase">
                                    Community <span className="text-brand-gold">Feed</span>
                                </h1>
                                <p className="text-gray-400 text-sm font-medium tracking-wide">
                                    Discover what's happening in the community
                                </p>
                            </div>
                            <button
                                onClick={() => setShowCreateModal(true)}
                                className="flex items-center gap-3 px-8 py-4 bg-white text-black font-bold rounded-2xl hover:bg-brand-gold hover:text-white transition-all shadow-xl hover:scale-105 uppercase tracking-widest text-xs"
                            >
                                <Plus className="w-5 h-5" />
                                Share Update
                            </button>
                        </div>

                        {/* Feed Type Tabs */}
                        <div className="flex items-center gap-4 mb-6 border-b border-white/10 pb-4">
                            <button
                                onClick={() => setFeedType('trending')}
                                className={`flex items-center gap-2 px-6 py-3 rounded-xl font-black text-xs uppercase tracking-wider transition-all ${
                                    feedType === 'trending'
                                        ? 'bg-brand-gold text-black shadow-lg shadow-brand-gold/20'
                                        : 'bg-white/5 text-gray-500 hover:text-white'
                                }`}
                            >
                                <TrendingUp className="w-4 h-4" />
                                Trending
                            </button>
                            {user && (
                                <button
                                    onClick={() => setFeedType('following')}
                                    className={`flex items-center gap-2 px-6 py-3 rounded-xl font-black text-xs uppercase tracking-wider transition-all ${
                                        feedType === 'following'
                                            ? 'bg-brand-gold text-black shadow-lg shadow-brand-gold/20'
                                            : 'bg-white/5 text-gray-500 hover:text-white'
                                    }`}
                                >
                                    <Users className="w-4 h-4" />
                                    Following
                                </button>
                            )}
                        </div>

                        {/* Filter Tabs */}
                        <div className="flex flex-wrap gap-2">
                            {filterButtons.map(({ value, label, icon: Icon }) => (
                                <button
                                    key={value}
                                    onClick={() => setFilter(value)}
                                    className={`flex items-center gap-2 px-5 py-3 rounded-xl font-bold text-[10px] uppercase tracking-wider transition-all border ${filter === value
                                        ? 'bg-brand-gold text-white border-brand-gold shadow-lg shadow-brand-gold/20'
                                        : 'bg-white/5 text-white/40 border-white/10 hover:border-white/30 hover:text-white'
                                        }`}
                                >
                                    <Icon className="w-4 h-4" />
                                    {label}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Posts Feed */}
                {loading ? (
                    <div className="space-y-6">
                        {[1, 2, 3].map(i => (
                            <div key={i} className="bg-zinc-900/30 border border-white/5 rounded-[2.5rem] p-8 animate-pulse">
                                <div className="flex items-start gap-4 mb-6">
                                    <div className="w-14 h-14 bg-white/5 rounded-2xl" />
                                    <div className="flex-1 space-y-3">
                                        <div className="h-5 bg-white/5 rounded-lg w-1/4" />
                                        <div className="h-4 bg-white/5 rounded-lg w-1/6" />
                                    </div>
                                </div>
                                <div className="space-y-3">
                                    <div className="h-4 bg-white/5 rounded-lg w-full" />
                                    <div className="h-4 bg-white/5 rounded-lg w-5/6" />
                                </div>
                            </div>
                        ))}
                    </div>
                ) : filteredPosts.length === 0 ? (
                    <div className="bg-zinc-900/20 border-2 border-dashed border-white/5 rounded-[3rem] p-24 text-center">
                        <div className="w-20 h-20 bg-white/5 rounded-3xl flex items-center justify-center mx-auto mb-8">
                            <Sparkles className="w-10 h-10 text-brand-gold opacity-50" />
                        </div>
                        <h3 className="text-3xl font-bold text-white mb-2 tracking-tight">
                            No Activity Yet
                        </h3>
                        <p className="text-gray-500 mb-8 max-w-sm mx-auto font-medium">
                            Be the first to share your journey with the community.
                        </p>
                        <button
                            onClick={() => setShowCreateModal(true)}
                            className="px-8 py-4 bg-white/5 text-white font-bold rounded-2xl hover:bg-white hover:text-black transition-all border border-white/10 uppercase tracking-widest text-xs"
                        >
                            Create First Post
                        </button>
                    </div>
                ) : (
                    <div className="space-y-6">
                        {filteredPosts.map(post => (
                            <CommunityPostComponent key={post.id} post={post} />
                        ))}
                    </div>
                )}
            </div>

            {/* Create Post Modal */}
            <CreatePostModal
                isOpen={showCreateModal}
                onClose={() => setShowCreateModal(false)}
            />
        </div>
    );
}

