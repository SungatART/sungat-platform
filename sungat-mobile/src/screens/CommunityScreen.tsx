import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    TouchableOpacity,
    Image,
    RefreshControl,
    ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../theme';
import { supabase } from '../config/supabase';
import { useAuth } from '../context/AuthContext';
import { Profile } from '../types';

import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';

interface Post {
    id: string;
    author_id: string;
    content: string;
    image_url: string | null;
    type: 'update' | 'urgent' | 'workshop' | 'showcase';
    location: string | null;
    created_at: string;
    profiles: Profile;
    likes_count: number;
    comments_count: number;
    user_has_liked: boolean;
}

export default function CommunityScreen() {
    const { user } = useAuth();
    const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
    const [posts, setPosts] = useState<Post[]>([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [filter, setFilter] = useState<'all' | 'update' | 'urgent' | 'workshop' | 'showcase'>('all');

    const fetchPosts = React.useCallback(async () => {
        try {
            const { data, error } = await supabase
                .from('community_posts')
                .select(`
                    *,
                    profiles:author_id (*),
                    community_post_likes (count),
                    community_post_comments (count)
                `)
                .order('created_at', { ascending: false });

            if (error) throw error;

            // Fetch current user likes
            const { data: userLikes } = await supabase
                .from('community_post_likes')
                .select('post_id')
                .eq('user_id', user?.id || '');

            interface CommunityPostWithCount {
                likes_count?: number;
                comments_count?: number;
                community_post_likes?: { count: number }[];
                community_post_comments?: { count: number }[];
            }

            const likedIds = new Set(userLikes?.map((l) => (l as { post_id: string }).post_id));

            const formattedPosts = (data as (Post & CommunityPostWithCount)[]).map((post) => ({
                ...post,
                likes_count: post.community_post_likes?.[0]?.count || 0,
                comments_count: post.community_post_comments?.[0]?.count || 0,
                user_has_liked: likedIds.has(post.id),
            }));

            setPosts(formattedPosts);
        } catch (error) {
            console.error('Error fetching posts:', error);
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    }, [user?.id]);

    useEffect(() => {
        fetchPosts();
    }, [fetchPosts, filter]);

    const onRefresh = () => {
        setRefreshing(true);
        fetchPosts();
    };

    const handleLike = async (postId: string, hasLiked: boolean) => {
        if (!user) return;

        try {
            if (hasLiked) {
                await supabase
                    .from('community_post_likes')
                    .delete()
                    .eq('post_id', postId)
                    .eq('user_id', user.id);
            } else {
                await supabase
                    .from('community_post_likes')
                    .insert({ post_id: postId, user_id: user.id });
            }
            fetchPosts(); // Refresh to update counts
        } catch (error) {
            console.error('Error toggling like:', error);
        }
    };

    const renderHeader = () => (
        <View style={styles.header}>
            <View style={styles.filterContainer}>
                {(['all', 'update', 'urgent', 'workshop', 'showcase'] as const).map((item) => (
                    <TouchableOpacity
                        key={item}
                        onPress={() => setFilter(item)}
                        style={[
                            styles.filterChip,
                            filter === item && styles.activeFilterChip
                        ]}
                    >
                        <Text style={[
                            styles.filterText,
                            filter === item && styles.activeFilterText
                        ]}>
                            {item.charAt(0).toUpperCase() + item.slice(1)}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>
        </View>
    );

    const renderPost = ({ item }: { item: Post }) => (
        <View style={styles.postCard}>
            <View style={styles.postHeader}>
                <Image
                    source={{ uri: item.profiles.avatar_url || 'https://via.placeholder.com/150' }}
                    style={styles.avatar}
                />
                <View style={styles.headerContent}>
                    <Text style={styles.authorName}>{item.profiles.full_name}</Text>
                    <View style={styles.metaRow}>
                        <Text style={styles.timestamp}>{new Date(item.created_at).toLocaleDateString()}</Text>
                        {item.location && (
                            <>
                                <Text style={styles.dot}>•</Text>
                                <Ionicons name="location-outline" size={12} color={theme.colors.gray[500]} />
                                <Text style={styles.location}>{item.location}</Text>
                            </>
                        )}
                    </View>
                </View>
                <View style={[styles.typeBadge, { backgroundColor: getTypeColor(item.type) }]}>
                    <Text style={styles.typeText}>{item.type.toUpperCase()}</Text>
                </View>
            </View>

            <Text style={styles.content}>{item.content}</Text>

            {item.image_url && (
                <Image source={{ uri: item.image_url }} style={styles.postImage} />
            )}

            <View style={styles.actionRow}>
                <TouchableOpacity
                    style={styles.actionButton}
                    onPress={() => handleLike(item.id, item.user_has_liked)}
                >
                    <Ionicons
                        name={item.user_has_liked ? "heart" : "heart-outline"}
                        size={20}
                        color={item.user_has_liked ? "#ff4757" : theme.colors.white}
                    />
                    <Text style={styles.actionText}>{item.likes_count}</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.actionButton}>
                    <Ionicons name="chatbubble-outline" size={20} color={theme.colors.white} />
                    <Text style={styles.actionText}>{item.comments_count}</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.actionButton}>
                    <Ionicons name="share-social-outline" size={20} color={theme.colors.white} />
                </TouchableOpacity>
            </View>
        </View>
    );

    const getTypeColor = (type: string) => {
        switch (type) {
            case 'urgent': return '#ff4757';
            case 'workshop': return '#2e86de';
            case 'showcase': return '#f368e0';
            default: return theme.colors.tvGreen;
        }
    };

    if (loading && !refreshing) {
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color={theme.colors.tvGreen} />
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <FlatList
                data={posts.filter(p => filter === 'all' || p.type === filter)}
                renderItem={renderPost}
                keyExtractor={item => item.id}
                ListHeaderComponent={renderHeader}
                refreshControl={
                    <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={theme.colors.tvGreen} />
                }
                contentContainerStyle={styles.listContent}
            />
            <TouchableOpacity
                style={styles.fab}
                onPress={() => navigation.navigate('CreatePost')}
            >
                <Ionicons name="add" size={30} color="#000" />
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000',
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#000',
    },
    listContent: {
        paddingBottom: 100,
    },
    header: {
        paddingVertical: 15,
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(255,255,255,0.1)',
    },
    filterContainer: {
        flexDirection: 'row',
        paddingHorizontal: 15,
    },
    filterChip: {
        paddingHorizontal: 15,
        paddingVertical: 8,
        borderRadius: theme.roundness.none,
        backgroundColor: 'rgba(255,255,255,0.05)',
        marginRight: 10,
        borderWidth: 2,
        borderColor: 'rgba(255,255,255,0.1)',
    },
    activeFilterChip: {
        backgroundColor: theme.colors.tvGreen,
        borderColor: theme.colors.tvGreen,
    },
    filterText: {
        color: theme.colors.gray[400],
        fontSize: 12,
        fontWeight: 'bold',
    },
    activeFilterText: {
        color: '#000',
    },
    postCard: {
        padding: 15,
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(255,255,255,0.05)',
    },
    postHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
    },
    avatar: {
        width: 45,
        height: 45,
        borderRadius: theme.roundness.none,
        borderWidth: 2,
        borderColor: 'rgba(255,255,255,0.2)',
    },
    headerContent: {
        flex: 1,
        marginLeft: 12,
    },
    authorName: {
        color: theme.colors.white,
        fontWeight: 'bold',
        fontSize: 16,
    },
    metaRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 2,
    },
    timestamp: {
        color: theme.colors.gray[500],
        fontSize: 12,
    },
    dot: {
        color: theme.colors.gray[500],
        marginHorizontal: 5,
    },
    location: {
        color: theme.colors.gray[500],
        fontSize: 12,
        marginLeft: 4,
    },
    typeBadge: {
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: theme.roundness.none,
    },
    typeText: {
        color: '#fff',
        fontSize: 8,
        fontWeight: '900',
    },
    content: {
        color: 'rgba(255,255,255,0.9)',
        fontSize: 15,
        lineHeight: 22,
        marginBottom: 12,
    },
    postImage: {
        width: '100%',
        height: 250,
        borderRadius: theme.roundness.none,
        marginBottom: 12,
        borderWidth: 2,
        borderColor: 'rgba(255,255,255,0.1)',
    },
    actionRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    actionButton: {
        flexDirection: 'row',
        alignItems: 'center',
        marginRight: 25,
    },
    actionText: {
        color: theme.colors.white,
        fontSize: 14,
        marginLeft: 6,
        fontWeight: '600',
    },
    fab: {
        position: 'absolute',
        bottom: 30,
        right: 20,
        width: 56,
        height: 56,
        borderRadius: theme.roundness.none,
        backgroundColor: theme.colors.tvGreen,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: '#000',
        ...theme.elevation.brutal,
    },
});
