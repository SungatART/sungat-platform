import React, { useState, useCallback } from 'react';
import { View, StyleSheet, FlatList, TouchableOpacity, Image, ActivityIndicator, StatusBar } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CompositeScreenProps, useFocusEffect } from '@react-navigation/native';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { MainTabParamList, RootStackParamList, Conversation } from '../types';
import { theme } from '../theme';
import { scale, verticalScale } from '../utils/responsive';
import { Typography, Layout } from '../components';
import { messageService } from '../services/messageService';

type Props = CompositeScreenProps<
    BottomTabScreenProps<MainTabParamList, 'Messages'>,
    NativeStackScreenProps<RootStackParamList>
>;

export default function MessagesScreen({ navigation }: Props) {
    const [conversations, setConversations] = useState<Conversation[]>([]);
    const [loading, setLoading] = useState(true);

    useFocusEffect(
        useCallback(() => {
            loadConversations();
        }, [])
    );

    const loadConversations = async () => {
        setLoading(true);
        try {
            const data = await messageService.getConversations();
            setConversations(data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const renderItem = ({ item }: { item: Conversation }) => (
        <TouchableOpacity
            style={styles.item}
            onPress={() => navigation.navigate('Chat', {
                conversationId: item.participantId,
                name: item.participantName,
                avatar: item.participantAvatar
            })}
            activeOpacity={0.7}
        >
            <View style={styles.avatarWrap}>
                <Image source={{ uri: item.participantAvatar }} style={styles.avatar} />
                {item.unreadCount > 0 && <View style={styles.onlineDot} />}
            </View>

            <View style={styles.content}>
                <View style={styles.itemHeader}>
                    <Typography variant="h3" bold color={theme.colors.white} style={styles.nameText}>
                        {item.participantName}
                    </Typography>
                    <Typography variant="caption" color={theme.colors.gray[600]}>
                        {new Date(item.lastMessageTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </Typography>
                </View>
                <View style={styles.itemFooter}>
                    <Typography
                        variant="body"
                        color={item.unreadCount > 0 ? theme.colors.gray[200] : theme.colors.gray[500]}
                        numberOfLines={1}
                        bold={item.unreadCount > 0}
                        style={styles.message}
                    >
                        {item.lastMessage}
                    </Typography>
                    {item.unreadCount > 0 && (
                        <View style={styles.unreadBadge}>
                            <Typography variant="label" bold color={theme.colors.void} style={{ fontSize: scale(9) }}>
                                {item.unreadCount}
                            </Typography>
                        </View>
                    )}
                </View>
            </View>
        </TouchableOpacity>
    );

    return (
        <Layout style={styles.container}>
            <StatusBar barStyle="light-content" />
            <SafeAreaView style={{ flex: 1 }} edges={['top']}>
                <View style={styles.header}>
                    <View>
                        <Typography variant="h1" bold style={styles.headerTitle} color={theme.colors.white}>CHATS</Typography>
                        <Typography variant="caption" color={theme.colors.gray[500]} style={styles.headerSubtitle}>DIRECT ACCESS TO PRODUCTION</Typography>
                    </View>
                    <TouchableOpacity style={styles.composeBtn}>
                        <Ionicons name="create-outline" size={scale(22)} color={theme.colors.white} />
                    </TouchableOpacity>
                </View>

                {loading ? (
                    <View style={styles.loadingContainer}>
                        <ActivityIndicator size="large" color={theme.colors.tvGreen} />
                    </View>
                ) : (
                    <FlatList
                        data={conversations}
                        renderItem={renderItem}
                        keyExtractor={(item) => item.id}
                        contentContainerStyle={styles.listContainer}
                        showsVerticalScrollIndicator={false}
                        ItemSeparatorComponent={() => <View style={styles.separator} />}
                        ListEmptyComponent={
                            <View style={styles.emptyContainer}>
                                <View style={styles.emptyIconCircle}>
                                    <Ionicons name="chatbubbles-outline" size={scale(48)} color={theme.colors.gray[800]} />
                                </View>
                                <Typography variant="h3" bold color={theme.colors.gray[600]} style={{ marginTop: 20 }}>NO MESSAGES YET</Typography>
                                <Typography variant="body" align='center' color={theme.colors.gray[700]} style={{ marginTop: 10, paddingHorizontal: 40 }}>
                                    Connections lead to roles. Start reaching out to producers and agencies.
                                </Typography>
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
        backgroundColor: '#020202',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: scale(25),
        paddingVertical: verticalScale(20),
    },
    headerTitle: {
        fontSize: scale(24),
        letterSpacing: 1,
        fontFamily: theme.fonts.display,
    },
    headerSubtitle: {
        letterSpacing: 2,
        marginTop: verticalScale(2),
    },
    composeBtn: {
        width: scale(48),
        height: scale(48),
        borderRadius: theme.roundness.md,
        backgroundColor: 'rgba(255,255,255,0.05)',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.08)',
    },
    listContainer: {
        paddingBottom: verticalScale(100),
    },
    item: {
        flexDirection: 'row',
        paddingHorizontal: scale(25),
        paddingVertical: verticalScale(18),
        alignItems: 'center',
    },
    avatarWrap: {
        position: 'relative',
    },
    avatar: {
        width: scale(54),
        height: scale(54),
        borderRadius: scale(27),
        backgroundColor: 'rgba(255,255,255,0.05)',
    },
    onlineDot: {
        position: 'absolute',
        bottom: scale(1),
        right: scale(1),
        width: scale(14),
        height: scale(14),
        borderRadius: scale(7),
        backgroundColor: theme.colors.tvGreen,
        borderWidth: 2,
        borderColor: '#020202',
    },
    content: {
        flex: 1,
        marginLeft: scale(15),
    },
    nameText: {
        fontSize: scale(16),
        letterSpacing: -0.2,
    },
    itemHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: verticalScale(2),
    },
    itemFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    message: {
        flex: 1,
        marginRight: scale(10),
        fontSize: scale(13),
    },
    unreadBadge: {
        backgroundColor: theme.colors.tvGreen,
        minWidth: scale(18),
        height: scale(18),
        borderRadius: scale(9),
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: scale(4),
    },
    separator: {
        height: 1,
        backgroundColor: 'rgba(255,255,255,0.05)',
        marginHorizontal: scale(25),
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: verticalScale(100),
    },
    emptyIconCircle: {
        width: scale(100),
        height: scale(100),
        borderRadius: scale(50),
        backgroundColor: 'rgba(255,255,255,0.02)',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.03)',
    }
});
