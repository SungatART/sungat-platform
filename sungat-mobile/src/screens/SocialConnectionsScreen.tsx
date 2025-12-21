import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, ScrollView, Alert, StatusBar } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { theme } from '../theme';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { scale, verticalScale } from '../utils/responsive';
import { Typography, Button, Layout, Card } from '../components';
import { LinearGradient } from 'expo-linear-gradient';

type Props = NativeStackScreenProps<RootStackParamList, 'SocialConnections'>;

interface SocialPlatform {
    id: string;
    name: string;
    icon: keyof typeof Ionicons.glyphMap;
    color: string;
    description: string;
    connected: boolean;
    username?: string;
}

export default function SocialConnectionsScreen({ navigation }: Props) {
    const [connectingId, setConnectingId] = useState<string | null>(null);
    const [platforms, setPlatforms] = useState<SocialPlatform[]>([
        {
            id: 'instagram',
            name: 'Instagram',
            icon: 'logo-instagram',
            color: '#E1306C',
            description: 'Import photos & reels directly to your professional portfolio.',
            connected: false
        },
        {
            id: 'facebook',
            name: 'Facebook',
            icon: 'logo-facebook',
            color: '#1877F2',
            description: 'Sycn production credits and media from your official page.',
            connected: false
        },
        {
            id: 'youtube',
            name: 'YouTube',
            icon: 'logo-youtube',
            color: '#FF0000',
            description: 'Link your showreels and acting clips directly.',
            connected: false
        },
        {
            id: 'tiktok',
            name: 'TikTok',
            icon: 'logo-tiktok',
            color: '#000000',
            description: 'Import viral talent clips and trending media.',
            connected: false
        },
    ]);

    const handleConnect = (id: string) => {
        setConnectingId(id);

        // Mocking the OAuth Flow
        setTimeout(() => {
            setPlatforms(prev => prev.map(p =>
                p.id === id ? { ...p, connected: true, username: `@ayesha_khan_studio` } : p
            ));
            setConnectingId(null);
            Alert.alert(
                "Connection Successful",
                `Your ${id.charAt(0).toUpperCase() + id.slice(1)} account has been linked to Sungat Studio.`
            );
        }, 2000);
    };

    const handleDisconnect = (id: string) => {
        Alert.alert(
            "Disconnect Account",
            "Are you sure you want to remove this connection? Your imported media will remain but sync will stop.",
            [
                { text: "Cancel", style: "cancel" },
                {
                    text: "Disconnect",
                    style: "destructive",
                    onPress: () => {
                        setPlatforms(prev => prev.map(p =>
                            p.id === id ? { ...p, connected: false, username: undefined } : p
                        ));
                    }
                }
            ]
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
                    <View>
                        <Typography variant="h3" bold>CONNECTIONS</Typography>
                        <Typography variant="caption" color={theme.colors.gray[400]}>SYNC YOUR EXTERNAL CHANNELS</Typography>
                    </View>
                    <View style={{ width: scale(40) }} />
                </View>

                <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                    <View style={styles.heroSection}>
                        <LinearGradient colors={['#F5A62315', 'transparent']} style={styles.heroGradient}>
                            <Ionicons name="share-social" size={scale(48)} color={theme.colors.brand.gold} />
                        </LinearGradient>
                        <Typography variant="h2" bold style={styles.heroTitle}>PORTFOLIO SYNC</Typography>
                        <Typography variant="body" color={theme.colors.gray[500]} style={styles.heroSub}>
                            Connect your social channels to automatically import your latest work and build your professional presence faster.
                        </Typography>
                    </View>

                    <View style={styles.platformGrid}>
                        {platforms.map((platform) => (
                            <Card key={platform.id} variant="glass" style={styles.platformCard}>
                                <View style={styles.cardHeader}>
                                    <View style={[styles.platformIcon, { backgroundColor: platform.color + '10' }]}>
                                        <Ionicons name={platform.icon} size={scale(28)} color={platform.color} />
                                    </View>
                                    <View style={styles.platformInfo}>
                                        <Typography variant="h3" bold>{platform.name}</Typography>
                                        {platform.connected && (
                                            <Typography variant="caption" color={theme.colors.accent.greenText} bold>
                                                CONNECTED AS {platform.username}
                                            </Typography>
                                        )}
                                    </View>
                                </View>

                                <Typography variant="body" color={theme.colors.gray[500]} style={styles.description}>
                                    {platform.description}
                                </Typography>

                                <Button
                                    title={platform.connected ? "MANAGE CONNECTION" : "CONNECT ACCOUNT"}
                                    variant={platform.connected ? "outline" : "secondary"}
                                    onPress={() => platform.connected ? handleDisconnect(platform.id) : handleConnect(platform.id)}
                                    loading={connectingId === platform.id}
                                    style={styles.actionBtn}
                                />
                            </Card>
                        ))}
                    </View>

                    <View style={styles.privacyBox}>
                        <Ionicons name="lock-closed-outline" size={scale(20)} color={theme.colors.gray[400]} />
                        <Typography variant="caption" color={theme.colors.gray[500]} style={{ flex: 1 }}>
                            We only request read access to your media. We never post on your behalf without explicit permission.
                        </Typography>
                    </View>
                </ScrollView>

                <View style={styles.footer}>
                    <Button
                        title="DONE"
                        onPress={() => navigation.goBack()}
                        style={styles.doneBtn}
                    />
                </View>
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
        alignItems: 'center',
        paddingHorizontal: scale(25),
        paddingVertical: verticalScale(20),
        gap: scale(15),
    },
    backBtn: {
        width: scale(44),
        height: scale(44),
        borderRadius: scale(22),
        backgroundColor: theme.colors.gray[50],
        justifyContent: 'center',
        alignItems: 'center',
    },
    scrollContent: {
        paddingBottom: verticalScale(120),
    },
    heroSection: {
        alignItems: 'center',
        paddingHorizontal: scale(40),
        paddingVertical: verticalScale(30),
    },
    heroGradient: {
        width: scale(100),
        height: scale(100),
        borderRadius: scale(50),
        justifyContent: 'center',
        alignItems: 'center',
    },
    heroTitle: {
        marginTop: verticalScale(20),
        letterSpacing: 2,
    },
    heroSub: {
        textAlign: 'center',
        marginTop: verticalScale(10),
        lineHeight: verticalScale(20),
    },
    platformGrid: {
        paddingHorizontal: scale(25),
        gap: verticalScale(20),
    },
    platformCard: {
        padding: scale(20),
        borderRadius: scale(25),
    },
    cardHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: scale(15),
        marginBottom: verticalScale(15),
    },
    platformIcon: {
        width: scale(56),
        height: scale(56),
        borderRadius: scale(16),
        justifyContent: 'center',
        alignItems: 'center',
    },
    platformInfo: {
        flex: 1,
    },
    description: {
        marginBottom: verticalScale(20),
        lineHeight: verticalScale(18),
    },
    actionBtn: {
        height: verticalScale(48),
        borderRadius: scale(12),
    },
    privacyBox: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: scale(12),
        padding: scale(25),
        marginTop: verticalScale(20),
    },
    footer: {
        position: 'absolute',
        bottom: 0,
        width: '100%',
        padding: scale(25),
        paddingBottom: verticalScale(40),
    },
    doneBtn: {
        height: verticalScale(60),
        borderRadius: scale(15),
    },
});
