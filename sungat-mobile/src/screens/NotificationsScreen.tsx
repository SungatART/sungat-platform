import React, { useState, useEffect, useCallback } from 'react';
import { View, StyleSheet, FlatList, TouchableOpacity, StatusBar, RefreshControl, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { theme } from '../theme';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { scale, verticalScale } from '../utils/responsive';
import { Typography, Layout } from '../components';
import { notificationService, Notification } from '../services/notificationService';

type Props = NativeStackScreenProps<RootStackParamList, 'Notifications'>;

export default function NotificationsScreen({ navigation }: Props) {
    const [notifications, setNotifications] = useState<Notification[]>([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);

    const loadNotifications = useCallback(async () => {
        setLoading(true);
        try {
            const data = await notificationService.getNotifications();
            setNotifications(data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    }, []);

    useEffect(() => {
        loadNotifications();
    }, [loadNotifications]);

    const onRefresh = () => {
        setRefreshing(true);
        loadNotifications();
    };

    const handleMarkAsRead = async (id: string, isRead: boolean) => {
        if (isRead) return;

        try {
            await notificationService.markAsRead(id);
            setNotifications(prev => prev.map(n => n.id === id ? { ...n, is_read: true } : n));
        } catch (error) {
            console.error(error);
        }
    };

    const getTimeAgo = (dateStr: string) => {
        const date = new Date(dateStr);
        const now = new Date();
        const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

        if (diffInSeconds < 60) return 'Just now';
        if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
        if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
        return `${Math.floor(diffInSeconds / 86400)}d ago`;
    };

    const renderItem = ({ item }: { item: Notification }) => {
        const iconStyle = item.type === 'message' ? styles.messageIcon :
            item.type === 'opportunity' ? styles.opportunityIcon :
                styles.systemIcon;

        return (
            <TouchableOpacity
                style={[styles.notificationItem, !item.is_read && styles.unreadBG]}
                onPress={() => handleMarkAsRead(item.id, item.is_read)}
            >
                <View style={[styles.iconWrap, iconStyle]}>
                    <Ionicons
                        name={item.type === 'message' ? 'chatbubble' : item.type === 'opportunity' ? 'briefcase' : 'notifications'}
                        size={scale(20)}
                        color={theme.colors.white}
                    />
                </View>
                <View style={styles.content}>
                    <View style={styles.row}>
                        <Typography variant="body" bold>{item.title}</Typography>
                        <Typography variant="caption" color={theme.colors.gray[400]}>{getTimeAgo(item.created_at)}</Typography>
                    </View>
                    <Typography variant="caption" color={theme.colors.gray[600]} numberOfLines={2} style={styles.notificationMessage}>
                        {item.content}
                    </Typography>
                </View>
                {!item.is_read && <View style={styles.dot} />}
            </TouchableOpacity>
        );
    };

    return (
        <Layout>
            <StatusBar barStyle="dark-content" />
            <SafeAreaView style={styles.container} edges={['top']}>
                <View style={styles.header}>
                    <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
                        <Ionicons name="close" size={scale(24)} color={theme.colors.black} />
                    </TouchableOpacity>
                    <Typography variant="h3">Notifications</Typography>
                    <TouchableOpacity onPress={loadNotifications}>
                        <Typography variant="caption" bold color={theme.colors.gray[400]}>REFRESH</Typography>
                    </TouchableOpacity>
                </View>

                {loading && !refreshing ? (
                    <View style={styles.loader}>
                        <ActivityIndicator size="large" color={theme.colors.brand.gold} />
                    </View>
                ) : (
                    <FlatList
                        data={notifications}
                        renderItem={renderItem}
                        keyExtractor={item => item.id}
                        contentContainerStyle={styles.list}
                        refreshControl={
                            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
                        }
                        ListEmptyComponent={
                            <View style={styles.empty}>
                                <Ionicons name="notifications-off-outline" size={scale(50)} color={theme.colors.gray[100]} />
                                <Typography variant="body" color={theme.colors.gray[400]}>All caught up!</Typography>
                            </View>
                        }
                    />
                )}
            </SafeAreaView>
        </Layout>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.white,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: scale(20),
        paddingVertical: verticalScale(15),
        borderBottomWidth: 1,
        borderBottomColor: theme.colors.gray[100],
    },
    backBtn: {
        width: scale(44),
        height: scale(44),
        borderRadius: theme.roundness.none,
        backgroundColor: theme.colors.gray[50],
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: theme.colors.black,
    },
    list: {
        paddingBottom: verticalScale(20),
    },
    notificationItem: {
        flexDirection: 'row',
        padding: scale(20),
        borderBottomWidth: 1,
        borderBottomColor: theme.colors.gray[50],
        alignItems: 'center',
    },
    unreadBG: {
        backgroundColor: theme.colors.gray[50],
    },
    iconWrap: {
        width: scale(44),
        height: scale(44),
        borderRadius: theme.roundness.none,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: scale(15),
        borderWidth: 2,
        borderColor: 'rgba(0,0,0,0.1)',
    },
    messageIcon: {
        backgroundColor: theme.colors.accent.greenText,
    },
    opportunityIcon: {
        backgroundColor: theme.colors.black,
    },
    systemIcon: {
        backgroundColor: theme.colors.gray[400],
    },
    notificationMessage: {
        lineHeight: verticalScale(18),
    },
    content: {
        flex: 1,
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: verticalScale(4),
    },
    dot: {
        width: scale(8),
        height: scale(8),
        borderRadius: scale(4),
        backgroundColor: theme.colors.accent.greenText,
        marginLeft: scale(10),
    },
    empty: {
        flex: 1,
        alignItems: 'center',
        marginTop: verticalScale(100),
        gap: 15,
    },
    loader: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: verticalScale(100),
    }
});
