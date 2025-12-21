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
                    <Typography variant="h3" bold>{item.participantName}</Typography>
                    <Typography variant="caption" color={theme.colors.gray[400]}>
                        {new Date(item.lastMessageTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </Typography>
                </View>
                <View style={styles.itemFooter}>
                    <Typography
                        variant="body"
                        color={item.unreadCount > 0 ? theme.colors.black : theme.colors.gray[500]}
                        numberOfLines={1}
                        bold={item.unreadCount > 0}
                        style={styles.message}
                    >
                        {item.lastMessage}
                    </Typography>
                    {item.unreadCount > 0 && (
                        <View style={styles.unreadBadge}>
                            <Typography variant="label" bold color={theme.colors.white} style={{ fontSize: 10 }}>
                                {item.unreadCount}
                            </Typography>
                        </View>
                    )}
                </View>
            </View>
        </TouchableOpacity>
    );

    return (
        <Layout>
            <StatusBar barStyle="dark-content" />
            <SafeAreaView style={styles.container} edges={['top']}>
                <View style={styles.header}>
                    <View>
                        <Typography variant="h1" bold style={styles.headerTitle}>CHATS</Typography>
                        <Typography variant="caption" color={theme.colors.gray[400]}>DIRECT ACCESS TO PRODUCERS</Typography>
                    </View>
                    <TouchableOpacity style={styles.composeBtn}>
                        <Ionicons name="add" size={scale(24)} color={theme.colors.black} />
                    </TouchableOpacity>
                </View>

                {loading ? (
                    <View style={styles.loadingContainer}>
                        <ActivityIndicator size="large" color={theme.colors.brand.gold} />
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
                                    <Ionicons name="chatbubbles-outline" size={scale(48)} color={theme.colors.gray[200]} />
                                </View>
                                <Typography variant="h3" bold color={theme.colors.gray[400]} style={{ marginTop: 20 }}>NO MESSAGES YET</Typography>
                                <Typography variant="body" align='center' color={theme.colors.gray[400]} style={{ marginTop: 10, paddingHorizontal: 40 }}>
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
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: scale(25),
        paddingVertical: verticalScale(20),
    },
    headerTitle: {
        letterSpacing: 2,
    },
    composeBtn: {
        width: scale(48),
        height: scale(48),
        borderRadius: scale(15),
        backgroundColor: theme.colors.gray[50],
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: theme.colors.gray[100],
    },
    listContainer: {
        paddingBottom: verticalScale(100),
    },
    item: {
        flexDirection: 'row',
        paddingHorizontal: scale(25),
        paddingVertical: verticalScale(20),
        alignItems: 'center',
    },
    avatarWrap: {
        position: 'relative',
    },
    avatar: {
        width: scale(60),
        height: scale(60),
        borderRadius: scale(25),
        backgroundColor: theme.colors.gray[50],
    },
    onlineDot: {
        position: 'absolute',
        top: -scale(2),
        right: -scale(2),
        width: scale(18),
        height: scale(18),
        borderRadius: scale(9),
        backgroundColor: theme.colors.brand.gold,
        borderWidth: 3,
        borderColor: theme.colors.white,
    },
    content: {
        flex: 1,
        marginLeft: scale(15),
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
    },
    unreadBadge: {
        backgroundColor: theme.colors.brand.gold,
        minWidth: scale(20),
        height: scale(20),
        borderRadius: scale(10),
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: scale(4),
    },
    separator: {
        height: 1,
        backgroundColor: theme.colors.gray[50],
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
        backgroundColor: theme.colors.gray[50],
        justifyContent: 'center',
        alignItems: 'center',
    }
});
