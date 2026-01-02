import React, { useState, useEffect } from 'react';
import {
    View,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Image,
    StatusBar,
    ActivityIndicator,
    RefreshControl,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CompositeScreenProps } from '@react-navigation/native';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { MainTabParamList, RootStackParamList, TalentProfile } from '../types';
import { theme } from '../theme';
import { LinearGradient } from 'expo-linear-gradient';
import { scale, verticalScale } from '../utils/responsive';
import { Typography, Layout, AgencyRoster, DailyTasks, Card, Logo, Badge } from '../components';
import { talentService } from '../services/talentService';
import { useAuth } from '../context/AuthContext';
import { logger } from '../utils/logger';

type Props = CompositeScreenProps<
    BottomTabScreenProps<MainTabParamList, 'Home'>,
    NativeStackScreenProps<RootStackParamList>
>;

export default function HomeScreen({ navigation }: Props) {
    const { user, profile } = useAuth();
    const [featuredTalent, setFeaturedTalent] = useState<TalentProfile[]>([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [talentProfile, setTalentProfile] = useState<TalentProfile | null>(null);
    const [completionStats, setCompletionStats] = useState({ completed: 0, total: 5, percentage: 0 });
    const [agencyMode, setAgencyMode] = useState(false);

    useEffect(() => {
        if (profile?.role === 'production_house') {
            setAgencyMode(true);
        }
        if (user && profile?.role === 'talent') {
            fetchTalentProfile(user.id);
        }
    }, [profile, user]);

    const fetchTalentProfile = async (userId: string) => {
        const data = await talentService.getByUserId(userId);
        setTalentProfile(data);
    };

    useEffect(() => {
        // Calculate completion
        let count = 0;
        const total = 5;

        if (profile?.full_name && profile?.city && profile?.phone) count++; // Basic Info
        if (talentProfile && talentProfile.portfolio.length > 0) count++; // Headshots
        if (talentProfile && talentProfile.bio) count++; // Bio
        if (profile?.avatar_url) count++; // Profile Picture
        if (talentProfile && talentProfile.skills.length > 0) count++; // Skills

        setCompletionStats({
            completed: count,
            total,
            percentage: Math.round((count / total) * 100)
        });
    }, [profile, talentProfile]);

    const categories = [
        { id: '1', name: 'Actors', icon: 'people' as const, color: theme.colors.tvGreen },
        { id: '2', name: 'Models', icon: 'camera' as const, color: theme.colors.electricBlue },
        { id: '3', name: 'Directors', icon: 'film' as const, color: theme.colors.talentPurple },
        { id: '4', name: 'Locations', icon: 'location' as const, color: theme.colors.recordRed },
    ];

    const fetchFeaturedTalent = React.useCallback(async () => {
        setLoading(true);
        try {
            let data;
            if (profile?.role === 'production_house') {
                data = await talentService.getMyRoster();
            } else {
                data = await talentService.getAll();
            }
            setFeaturedTalent(data);
        } catch (error) {
            logger.error("Error fetching featured talent", error, "HomeScreen");
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    }, [profile?.role]);

    useEffect(() => {
        fetchFeaturedTalent();
    }, [fetchFeaturedTalent]);

    const onRefresh = () => {
        setRefreshing(true);
        fetchFeaturedTalent();
        if (user && profile?.role === 'talent') {
            fetchTalentProfile(user.id);
        }
    };

    const handleAddTalent = () => {
        navigation.navigate('AddTalent');
    };

    const renderOnboardingChecklist = () => (
        <View style={styles.section}>
            <Typography variant="label" style={styles.sectionLabel}>STUDIO READINESS</Typography>
            <Card variant="elevated" style={styles.checklistCard}>
                <View style={styles.checklistHeader}>
                    <View>
                        <Typography variant="h3" bold color={theme.colors.white}>Build Your Legacy</Typography>
                        <Typography variant="caption" color={theme.colors.gray[400]}>{completionStats.completed}/{completionStats.total} steps completed</Typography>
                    </View>
                    <View style={styles.progressCircle}>
                        <Typography variant="caption" bold color={theme.colors.tvGreen}>{completionStats.percentage}%</Typography>
                    </View>
                </View>

                <View style={styles.checklistItems}>
                    <TouchableOpacity style={styles.checkItem} onPress={() => navigation.navigate('EditProfile')}>
                        <Ionicons
                            name={(profile?.full_name && profile?.city) ? "checkmark-circle" : "ellipse-outline"}
                            size={scale(18)}
                            color={(profile?.full_name && profile?.city) ? theme.colors.tvGreen : theme.colors.gray[600]}
                        />
                        <Typography variant="body" color={theme.colors.gray[300]} style={styles.checkText}>Basic Professional Identity</Typography>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.checkItem} onPress={() => navigation.navigate('PortfolioManagement')}>
                        <Ionicons
                            name={talentProfile && talentProfile.portfolio.length > 0 ? "checkmark-circle" : "ellipse-outline"}
                            size={scale(18)}
                            color={talentProfile && talentProfile.portfolio.length > 0 ? theme.colors.tvGreen : theme.colors.gray[600]}
                        />
                        <Typography variant="body" color={theme.colors.gray[300]} style={styles.checkText}>Set Gallery (Headshots)</Typography>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.checkItem} onPress={() => navigation.navigate('EditProfile')}>
                        <Ionicons
                            name={talentProfile?.bio ? "checkmark-circle" : "ellipse-outline"}
                            size={scale(18)}
                            color={talentProfile?.bio ? theme.colors.tvGreen : theme.colors.gray[600]}
                        />
                        <Typography variant="body" color={theme.colors.gray[300]} style={styles.checkText}>Director's Notes (Bio)</Typography>
                    </TouchableOpacity>
                </View>
            </Card>
        </View>
    );

    return (
        <Layout style={styles.container}>
            <StatusBar barStyle="light-content" />
            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
                refreshControl={
                    <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={theme.colors.tvGreen} />
                }
            >
                {/* Cinematic Hero */}
                <View style={styles.heroSection}>
                    <Image
                        source={{
                            uri: agencyMode
                                ? 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=1200'
                                : 'https://images.unsplash.com/photo-1485600149774-4aa52382f5fe?w=1200'
                        }}
                        style={StyleSheet.absoluteFill}
                        resizeMode="cover"
                    />
                    <LinearGradient
                        colors={['rgba(2,2,2,0.6)', 'rgba(2,2,2,0.9)', '#020202']}
                        style={StyleSheet.absoluteFill}
                    />
                    <SafeAreaView edges={['top']}>
                        <View style={styles.header}>
                            <View>
                                <Logo size={scale(100)} style={styles.studioLogo} showText={false} />
                                <Typography variant="h1" color={theme.colors.white} bold style={styles.welcomeText}>
                                    Peace, {profile?.full_name?.split(' ')[0] || user?.user_metadata?.full_name?.split(' ')[0] || 'Artist'}
                                </Typography>
                                <View style={styles.heroTaglineContainer}>
                                    <Typography variant="body" color={theme.colors.gray[400]} style={styles.heroTaglineText}>
                                        The spotlight is waiting for you.
                                    </Typography>
                                </View>
                            </View>

                            <View style={styles.headerActions}>
                                <TouchableOpacity
                                    style={[styles.modeToggle, agencyMode && styles.modeToggleActive]}
                                    onPress={() => setAgencyMode(!agencyMode)}
                                >
                                    <Ionicons name={agencyMode ? "film" : "briefcase-outline"} size={scale(20)} color={agencyMode ? theme.colors.void : theme.colors.white} />
                                </TouchableOpacity>
                                <TouchableOpacity style={styles.notificationBtn} onPress={() => navigation.navigate('Notifications')}>
                                    <Ionicons name="notifications-outline" size={scale(22)} color={theme.colors.white} />
                                    <View style={styles.unreadBadge} />
                                </TouchableOpacity>
                            </View>
                        </View>

                        {/* Modern Search */}
                        <TouchableOpacity
                            style={styles.searchBar}
                            onPress={() => navigation.navigate('Explore', { tab: 'talent' })}
                            activeOpacity={0.9}
                        >
                            <Ionicons name="search" size={scale(18)} color={theme.colors.gray[400]} />
                            <Typography variant="body" color={theme.colors.gray[400]} style={styles.searchPlaceholder}>
                                {agencyMode ? 'Find artist in your roster...' : 'Scout talent, roles, productions...'}
                            </Typography>
                        </TouchableOpacity>
                    </SafeAreaView>
                </View>

                {agencyMode ? (
                    <View style={styles.agencyContent}>
                        <DailyTasks />

                        {loading ? (
                            <View style={styles.loaderContainer}>
                                <ActivityIndicator size="large" color={theme.colors.tvGreen} />
                            </View>
                        ) : (
                            <AgencyRoster
                                roster={featuredTalent}
                                onViewProfile={(id) => navigation.navigate('TalentDetail', { id })}
                                onAddTalent={handleAddTalent}
                            />
                        )}

                        <View style={styles.section}>
                            <Typography variant="label" style={styles.sectionLabel}>OPERATIONS CENTER</Typography>
                            <View style={styles.toolGrid}>
                                <TouchableOpacity style={styles.toolItem} onPress={() => navigation.navigate('Contracts')}>
                                    <View style={[styles.toolIcon, { backgroundColor: 'rgba(59, 130, 246, 0.05)' }]}>
                                        <Ionicons name="document-text" size={scale(24)} color={theme.colors.electricBlue} />
                                    </View>
                                    <Typography variant="caption" bold color={theme.colors.gray[300]}>Vault</Typography>
                                </TouchableOpacity>
                                <TouchableOpacity style={styles.toolItem} onPress={() => navigation.navigate('Payments')}>
                                    <View style={[styles.toolIcon, { backgroundColor: 'rgba(34, 197, 94, 0.05)' }]}>
                                        <Ionicons name="wallet" size={scale(24)} color={theme.colors.tvGreen} />
                                    </View>
                                    <Typography variant="caption" bold color={theme.colors.gray[300]}>Earnings</Typography>
                                </TouchableOpacity>
                                <TouchableOpacity style={styles.toolItem} onPress={() => navigation.navigate('Messages')}>
                                    <View style={[styles.toolIcon, { backgroundColor: 'rgba(139, 92, 246, 0.05)' }]}>
                                        <Ionicons name="chatbubbles" size={scale(24)} color={theme.colors.talentPurple} />
                                    </View>
                                    <Typography variant="caption" bold color={theme.colors.gray[300]}>Comms</Typography>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </View>
                ) : (
                    <View style={styles.publicContent}>
                        {renderOnboardingChecklist()}

                        <View style={styles.section}>
                            <Typography variant="label" style={styles.sectionLabel}>THE PORTAL</Typography>
                            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryScroll} contentContainerStyle={{ paddingLeft: 25, paddingRight: 40 }}>
                                {categories.map((category) => (
                                    <TouchableOpacity
                                        key={category.id}
                                        style={styles.categoryCard}
                                        onPress={() => {
                                            const tabMap: Record<string, "talent" | "locations" | "productions"> = {
                                                'actors': 'talent',
                                                'models': 'talent',
                                                'directors': 'talent',
                                                'locations': 'locations'
                                            };
                                            navigation.navigate('Explore', { tab: tabMap[category.name.toLowerCase()] || 'talent' });
                                        }}
                                    >
                                        <View style={[styles.categoryIcon, { backgroundColor: category.color + '15' }]}>
                                            <Ionicons name={category.icon} size={scale(20)} color={category.color} />
                                        </View>
                                        <Typography variant="body" bold style={styles.categoryName} color={theme.colors.white}>{category.name}</Typography>
                                    </TouchableOpacity>
                                ))}
                            </ScrollView>
                        </View>

                        <View style={styles.section}>
                            <View style={styles.sectionHeader}>
                                <View>
                                    <Typography variant="h3" bold color={theme.colors.white}>Rising Stars</Typography>
                                    <Typography variant="caption" color={theme.colors.gray[400]}>VETTED TALENT IN PAKISTAN</Typography>
                                </View>
                                <TouchableOpacity onPress={() => navigation.navigate('Explore', { tab: 'talent' })}>
                                    <Typography variant="caption" color={theme.colors.tvGreen} bold>BROWSE ALL</Typography>
                                </TouchableOpacity>
                            </View>

                            {loading && !refreshing ? (
                                <View style={styles.loaderContainer}>
                                    <ActivityIndicator size="small" color={theme.colors.tvGreen} />
                                </View>
                            ) : (
                                <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.talentScroll} contentContainerStyle={{ paddingLeft: 25, paddingRight: 40 }}>
                                    {featuredTalent.slice(0, 5).map((talent) => (
                                        <TouchableOpacity
                                            key={talent.id}
                                            style={styles.spotlightCard}
                                            activeOpacity={0.9}
                                            onPress={() => navigation.navigate('TalentDetail', { id: talent.id })}
                                        >
                                            <Image source={{ uri: talent.avatar }} style={styles.spotlightImage} />
                                            <LinearGradient
                                                colors={['transparent', 'rgba(2,2,2,0.95)']}
                                                style={styles.spotlightGradient}
                                            />
                                            <View style={styles.spotlightMeta}>
                                                <Typography variant="body" color={theme.colors.white} bold>{talent.name}</Typography>
                                                <View style={styles.metaRow}>
                                                    <Typography variant="caption" color={theme.colors.tvGreen} style={{ fontSize: scale(10), fontFamily: theme.fonts.bold }}>{talent.category.toUpperCase()}</Typography>
                                                    <View style={styles.ratingBox}>
                                                        <Ionicons name="star" size={scale(8)} color={theme.colors.tvGreen} />
                                                        <Typography variant="caption" color={theme.colors.white} bold style={{ marginLeft: 3, fontSize: scale(10) }}>
                                                            {talent.rating}
                                                        </Typography>
                                                    </View>
                                                </View>
                                            </View>
                                        </TouchableOpacity>
                                    ))}
                                </ScrollView>
                            )}
                        </View>

                        <View style={styles.section}>
                            <Card variant="elevated" style={styles.ctaCard} onPress={() => navigation.navigate('Opportunities')}>
                                <View style={styles.ctaInfo}>
                                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                                        <Typography variant="h3" bold color={theme.colors.white}>Broadcast Calls</Typography>
                                        <Badge label="NEW" variant="solid" color={theme.colors.tvGreen} />
                                    </View>
                                    <Typography variant="body" color={theme.colors.gray[400]}>Browse new projects hiring in Karachi and Lahore.</Typography>
                                </View>
                                <View style={styles.ctaArrow}>
                                    <Ionicons name="arrow-forward" size={scale(20)} color={theme.colors.tvGreen} />
                                </View>
                            </Card>
                        </View>
                    </View>
                )}

                {/* Mobile Footer */}
                <View style={styles.footer}>
                    <Logo size={scale(80)} showText={false} style={styles.footerLogo} />
                    <View style={styles.footerTaglineBorder}>
                        <Typography variant="caption" color={theme.colors.gray[600]} style={styles.footerTagline}>
                            The stories we tell define us.{"\n"}
                            The lessons we learn inspire us.{"\n"}
                            The ideas that we share ignite us.{"\n\n"}
                            For us helping you achieve your goal is our goal.
                        </Typography>
                    </View>
                    <Typography variant="label" color={theme.colors.gray[700]} style={styles.copyright}>
                        © 2024 SUNGAT // LEGACY_BUILD_V2.0.4
                    </Typography>
                </View>
            </ScrollView>
        </Layout>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#020202',
    },
    scrollContent: {
        paddingBottom: verticalScale(60),
    },
    heroSection: {
        backgroundColor: '#020202',
        paddingBottom: verticalScale(30),
        borderBottomLeftRadius: 0,
        borderBottomRightRadius: 0,
        paddingHorizontal: scale(25),
        overflow: 'hidden',
        borderBottomWidth: 2,
        borderBottomColor: 'rgba(255,255,255,0.1)',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginTop: verticalScale(10),
        marginBottom: verticalScale(20),
    },
    studioLogo: {
        marginBottom: verticalScale(15),
        alignItems: 'flex-start',
    },
    welcomeText: {
        fontSize: scale(28),
        letterSpacing: -0.5,
    },
    headerActions: {
        flexDirection: 'row',
        gap: scale(10),
    },
    modeToggle: {
        width: scale(44),
        height: scale(44),
        borderRadius: 0,
        backgroundColor: 'rgba(255,255,255,0.05)',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: '#ffffff',
    },
    modeToggleActive: {
        backgroundColor: theme.colors.tvGreen,
        borderColor: theme.colors.tvGreen,
    },
    notificationBtn: {
        width: scale(44),
        height: scale(44),
        borderRadius: 0,
        backgroundColor: 'rgba(255,255,255,0.05)',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: 'rgba(255,255,255,0.2)',
    },
    unreadBadge: {
        position: 'absolute',
        top: scale(12),
        right: scale(12),
        width: scale(8),
        height: scale(8),
        borderRadius: scale(4),
        backgroundColor: theme.colors.recordRed,
        borderWidth: 1.5,
        borderColor: '#020202',
    },
    searchBar: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#000000',
        paddingHorizontal: scale(16),
        paddingVertical: verticalScale(12),
        borderRadius: 0,
        borderWidth: 2,
        borderColor: '#ffffff',
        ...theme.elevation.sm,
    },
    searchPlaceholder: {
        marginLeft: scale(10),
        fontSize: scale(14),
    },
    section: {
        marginTop: verticalScale(30),
    },
    sectionLabel: {
        letterSpacing: 2,
        color: theme.colors.gray[600],
        marginBottom: verticalScale(15),
        paddingHorizontal: scale(25),
        fontSize: scale(9),
        fontFamily: theme.fonts.display,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: verticalScale(15),
        paddingHorizontal: scale(25),
    },
    checklistCard: {
        marginHorizontal: scale(25),
        padding: scale(20),
        borderRadius: theme.roundness.none,
        backgroundColor: 'rgba(255,255,255,0.03)',
        borderWidth: 2,
        borderColor: 'rgba(255,255,255,0.15)',
        ...theme.elevation.sm,
    },
    checklistHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: verticalScale(18),
    },
    progressCircle: {
        width: scale(44),
        height: scale(44),
        borderRadius: scale(22),
        borderWidth: 3,
        borderColor: theme.colors.tvGreen,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(34,197,94,0.1)',
    },
    checklistItems: {
        gap: verticalScale(10),
    },
    checkItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: scale(10),
    },
    checkText: {
        fontSize: scale(13),
    },
    categoryScroll: {
        marginHorizontal: 0,
    },
    categoryCard: {
        width: scale(100),
        backgroundColor: 'rgba(255,255,255,0.02)',
        padding: scale(12),
        borderRadius: theme.roundness.none,
        marginRight: scale(10),
        alignItems: 'center',
        borderWidth: 2,
        borderColor: 'rgba(255,255,255,0.2)',
    },
    categoryIcon: {
        width: scale(40),
        height: scale(40),
        borderRadius: theme.roundness.none,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: verticalScale(8),
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
    },
    categoryName: {
        fontSize: scale(12),
    },
    talentScroll: {
        marginHorizontal: 0,
    },
    spotlightCard: {
        width: scale(160),
        height: verticalScale(220),
        borderRadius: theme.roundness.none,
        overflow: 'hidden',
        marginRight: scale(12),
        backgroundColor: 'rgba(255,255,255,0.05)',
        borderWidth: 2,
        borderColor: 'rgba(255,255,255,0.2)',
    },
    spotlightImage: {
        width: '100%',
        height: '100%',
        resizeMode: 'cover',
    },
    spotlightGradient: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: '70%',
    },
    spotlightMeta: {
        position: 'absolute',
        bottom: verticalScale(15),
        left: scale(15),
        right: scale(15),
    },
    metaRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 4,
    },
    ratingBox: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.08)',
        paddingHorizontal: scale(6),
        paddingVertical: 2,
        borderRadius: scale(6),
    },
    ctaCard: {
        marginHorizontal: scale(25),
        backgroundColor: 'rgba(255,255,255,0.03)',
        flexDirection: 'row',
        alignItems: 'center',
        padding: scale(20),
        borderRadius: theme.roundness.none,
        borderWidth: 2,
        borderColor: 'rgba(255,255,255,0.15)',
        ...theme.elevation.sm,
    },
    ctaInfo: {
        flex: 1,
        gap: 4,
    },
    ctaArrow: {
        width: scale(40),
        height: scale(40),
        borderRadius: theme.roundness.none,
        backgroundColor: 'rgba(34, 197, 94, 0.1)',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: theme.colors.tvGreen,
    },
    loaderContainer: {
        paddingVertical: verticalScale(40),
        alignItems: 'center',
    },
    agencyContent: {
        marginTop: verticalScale(20),
    },
    toolGrid: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        gap: scale(10),
        paddingHorizontal: scale(25),
    },
    toolItem: {
        flex: 1,
        alignItems: 'center',
        gap: scale(8),
    },
    toolIcon: {
        width: '100%',
        height: verticalScale(70),
        borderRadius: theme.roundness.none,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: 'rgba(255,255,255,0.15)',
    },
    publicContent: {
        flex: 1,
    },
    heroTaglineContainer: {
        marginTop: verticalScale(10),
        maxWidth: '90%',
    },
    heroTaglineText: {
        fontSize: scale(14),
        fontFamily: theme.fonts.medium,
        opacity: 0.6,
    },
    footer: {
        marginTop: verticalScale(60),
        paddingHorizontal: scale(25),
        paddingBottom: verticalScale(40),
        alignItems: 'center',
    },
    footerLogo: {
        opacity: 0.4,
        marginBottom: verticalScale(20),
    },
    footerTaglineBorder: {
        marginBottom: verticalScale(20),
    },
    footerTagline: {
        textAlign: 'center',
        lineHeight: scale(18),
        fontFamily: theme.fonts.medium,
    },
    copyright: {
        fontSize: scale(9),
        letterSpacing: 1,
    },
});
