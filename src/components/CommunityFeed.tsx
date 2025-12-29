import { useState } from 'react';
import { useCommunity } from '../contexts/CommunityContext';
import { CommunityPost as CommunityPostComponent } from './community/CommunityPost';
import { CreatePostModal } from './community/CreatePostModal';
import { Plus, Sparkles, TrendingUp, Users } from 'lucide-react';

export function CommunityFeed() {
    const { posts, loading } = useCommunity();
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [filter, setFilter] = useState<'all' | 'update' | 'urgent' | 'workshop' | 'showcase'>('all');

    const filteredPosts = filter === 'all'
        ? posts
        : posts.filter(post => post.type === filter);

    const filterButtons = [
        { value: 'all' as const, label: 'All Updates', icon: Sparkles },
        { value: 'update' as const, label: 'Updates', icon: TrendingUp },
        { value: 'urgent' as const, label: 'Urgent', icon: Users },
        { value: 'workshop' as const, label: 'Workshops', icon: Users },
        { value: 'showcase' as const, label: 'Showcase', icon: Sparkles },
    ];

    return (
        <div className="min-h-screen bg-void py-8 px-4 sm:px-6 lg:px-8 font-body">
            <div className="max-w-4xl mx-auto">
                {/* Header */}
                <div className="mb-8 relative">
                    <div className="absolute inset-0 bg-tv-green/5 blur-3xl rounded-full" />
                    <div className="relative bg-black/40 backdrop-blur-xl border border-white/10 rounded-3xl p-6 sm:p-8 shadow-2xl">
                        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                            <div>
                                <h1 className="text-3xl sm:text-4xl font-display font-black text-white mb-2 uppercase tracking-tight">
                                    Community Feed
                                </h1>
                                <p className="text-gray-400 text-sm sm:text-base">
                                    Connect, collaborate, and stay updated with the creative community
                                </p>
                            </div>
                            <button
                                onClick={() => setShowCreateModal(true)}
                                className="flex items-center gap-2 px-6 py-3 bg-tv-green text-black font-black rounded-xl hover:bg-white transition-all shadow-glow-white active:scale-95 uppercase tracking-widest text-xs sm:text-sm"
                            >
                                <Plus className="w-5 h-5" />
                                Create Post
                            </button>
                        </div>

                        {/* Filter Tabs */}
                        <div className="mt-6 flex flex-wrap gap-2">
                            {filterButtons.map(({ value, label, icon: Icon }) => (
                                <button
                                    key={value}
                                    onClick={() => setFilter(value)}
                                    className={`flex items-center gap-2 px-4 py-2 rounded-xl font-bold text-xs uppercase tracking-widest transition-all ${filter === value
                                            ? 'bg-tv-green text-black shadow-glow-white'
                                            : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white border border-white/10'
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
                            <div key={i} className="bg-black/40 backdrop-blur-xl border border-white/10 rounded-3xl p-6 animate-pulse">
                                <div className="flex items-start gap-4 mb-4">
                                    <div className="w-12 h-12 bg-white/10 rounded-full" />
                                    <div className="flex-1 space-y-2">
                                        <div className="h-4 bg-white/10 rounded w-1/4" />
                                        <div className="h-3 bg-white/10 rounded w-1/6" />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <div className="h-4 bg-white/10 rounded w-full" />
                                    <div className="h-4 bg-white/10 rounded w-5/6" />
                                </div>
                            </div>
                        ))}
                    </div>
                ) : filteredPosts.length === 0 ? (
                    <div className="bg-black/40 backdrop-blur-xl border border-white/10 rounded-3xl p-12 text-center">
                        <div className="w-20 h-20 bg-white/5 border border-white/10 rounded-full flex items-center justify-center mx-auto mb-6">
                            <Sparkles className="w-10 h-10 text-tv-green animate-pulse" />
                        </div>
                        <h3 className="text-2xl font-display font-black text-white mb-2 uppercase tracking-tight">
                            No Posts Yet
                        </h3>
                        <p className="text-gray-400 mb-6 max-w-md mx-auto">
                            Be the first to share something with the community!
                        </p>
                        <button
                            onClick={() => setShowCreateModal(true)}
                            className="px-6 py-3 bg-tv-green text-black font-black rounded-xl hover:bg-white transition-all shadow-glow-white active:scale-95 uppercase tracking-widest text-sm"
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
