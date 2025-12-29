/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useState, ReactNode, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from './AuthContext';
import { communityService, CommunityPost, CommunityComment } from '../services/communityService';
import { logger } from '../lib/logger';

interface CommunityContextType {
    posts: CommunityPost[];
    loading: boolean;
    refreshPosts: () => Promise<void>;
    createPost: (content: string, type: string, location?: string, image_url?: string) => Promise<void>;
    toggleLike: (postId: string) => Promise<void>;
    getComments: (postId: string) => Promise<CommunityComment[]>;
    addComment: (postId: string, content: string) => Promise<void>;
}

const CommunityContext = createContext<CommunityContextType | undefined>(undefined);

export function useCommunity() {
    const context = useContext(CommunityContext);
    if (context === undefined) {
        throw new Error('useCommunity must be used within a CommunityProvider');
    }
    return context;
}

export function CommunityProvider({ children }: { children: ReactNode }) {
    const { user } = useAuth();
    const [posts, setPosts] = useState<CommunityPost[]>([]);
    const [loading, setLoading] = useState(false);

    const refreshPosts = useCallback(async () => {
        if (!user) {
            setPosts([]);
            return;
        }

        setLoading(true);
        try {
            const { data, error } = await communityService.getPosts();
            if (error) throw error;
            setPosts(data || []);
        } catch (error) {
            logger.error('Failed to fetch community posts', error, 'CommunityContext');
        } finally {
            setLoading(false);
        }
    }, [user]);

    useEffect(() => {
        refreshPosts();
    }, [refreshPosts]);

    // Real-time subscriptions for posts
    useEffect(() => {
        if (!user) return;

        const channel = supabase
            .channel('public:community_posts')
            .on(
                'postgres_changes',
                {
                    event: '*',
                    schema: 'public',
                    table: 'community_posts'
                },
                () => {
                    refreshPosts();
                }
            )
            .on(
                'postgres_changes',
                {
                    event: '*',
                    schema: 'public',
                    table: 'community_post_likes'
                },
                () => {
                    refreshPosts();
                }
            )
            .subscribe();

        return () => {
            supabase.removeChannel(channel);
        };
    }, [user, refreshPosts]);

    const createPost = async (content: string, type: string, location?: string, image_url?: string) => {
        await communityService.createPost(content, type, location, image_url);
        await refreshPosts();
    };

    const toggleLike = async (postId: string) => {
        await communityService.toggleLike(postId);
        await refreshPosts();
    };

    const getComments = async (postId: string): Promise<CommunityComment[]> => {
        const { data } = await communityService.getComments(postId);
        return (data as unknown as CommunityComment[]) || [];
    };

    const addComment = async (postId: string, content: string) => {
        await communityService.addComment(postId, content);
        await refreshPosts();
    };

    return (
        <CommunityContext.Provider value={{
            posts,
            loading,
            refreshPosts,
            createPost,
            toggleLike,
            getComments,
            addComment
        }}>
            {children}
        </CommunityContext.Provider>
    );
}
