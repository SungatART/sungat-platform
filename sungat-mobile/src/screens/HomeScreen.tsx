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
        { id: '1', name: 'Actors', icon: 'people' as const, color: '#4A90E2' },
        { id: '2', name: 'Models', icon: 'camera' as const, color: '#50E3C2' },
        { id: '3', name: 'Directors', icon: 'film' as const, color: '#F5A623' },
        { id: '4', name: 'Locations', icon: 'location' as const, color: '#9013FE' },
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
            console.error(error);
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
            <Typography variant="label" style={styles.sectionLabel}>RISING STAR CHECKLIST</Typography>
            <Card variant="brutal" style={styles.checklistCard}>
                <View style={styles.checklistHeader}>
                    <View>
                        <Typography variant="h3" bold>Complete Your Studio</Typography>
                        <Typography variant="caption" color={theme.colors.gray[500]}>{completionStats.completed}/{completionStats.total} steps finished</Typography>
                    </View>
                    <View style={styles.progressCircle}>
                        <Typography variant="caption" bold color={theme.colors.brand.gold}>{completionStats.percentage}%</Typography>
                    </View>
                </View>

                <View style={styles.checklistItems}>
                    <TouchableOpacity style={styles.checkItem} onPress={() => navigation.navigate('EditProfile')}>
                        <Ionicons
                            name={(profile?.full_name && profile?.city) ? "checkmark-circle" : "ellipse-outline"}
                            size={scale(20)}
                            color={(profile?.full_name && profile?.city) ? theme.colors.accent.greenText : theme.colors.gray[300]}
                        />
                        <Typography variant="body" color={theme.colors.gray[700]} style={styles.checkText}>Basic Professional Info</Typography>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.checkItem} onPress={() => navigation.navigate('PortfolioManagement')}>
                        <Ionicons
                            name={talentProfile && talentProfile.portfolio.length > 0 ? "checkmark-circle" : "ellipse-outline"}
                            size={scale(20)}
                            color={talentProfile && talentProfile.portfolio.length > 0 ? theme.colors.accent.greenText : theme.colors.gray[300]}
                        />
                        <Typography variant="body" color={theme.colors.gray[700]} style={styles.checkText}>Upload Headshots</Typography>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.checkItem} onPress={() => navigation.navigate('EditProfile')}>
                        <Ionicons
                            name={talentProfile?.bio ? "checkmark-circle" : "ellipse-outline"}
                            size={scale(20)}
                            color={talentProfile?.bio ? theme.colors.accent.greenText : theme.colors.gray[300]}
                        />
                        <Typography variant="body" color={theme.colors.gray[700]} style={styles.checkText}>Tell Your Story (Bio)</Typography>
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
                    <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={theme.colors.white} />
                }
            >
                {/* Cinematic Hero */}
                <View style={[styles.heroSection, agencyMode && styles.agencyHero]}>
                    <Image
                        source={{
                            uri: agencyMode
                                ? 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=1200'
                                : 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=1200'
                        }}
                        style={StyleSheet.absoluteFill}
                        resizeMode="cover"
                    />
                    <LinearGradient
                        colors={['rgba(0,0,0,0.95)', 'rgba(0,0,0,0.5)', 'rgba(0,0,0,0.95)']}
                        style={StyleSheet.absoluteFill}
                    />
                    <SafeAreaView edges={['top']}>
                        <View style={styles.header}>
                            <View>
                                <Logo variant="gold" size={scale(120)} style={styles.studioLogo} showText={false} />
                                <Typography variant="h1" color={theme.colors.white} bold style={styles.welcomeText}>
                                    Welcome, {profile?.full_name?.split(' ')[0] || user?.user_metadata?.full_name?.split(' ')[0] || 'Artist'}
                                </Typography>
                                <View style={styles.heroTaglineContainer}>
                                    <Typography variant="body" color="rgba(255,255,255,0.9)" style={styles.heroTaglineText}>
                                        "The stories we tell define us.{"\n"}
                                        The lessons we learn inspire us.{"\n"}
                                        The ideas that we share ignite us."
                                    </Typography>
                                </View>
                            </View>

                            <View style={styles.headerActions}>
                                <TouchableOpacity
                                    style={[styles.modeToggle, agencyMode && styles.modeToggleActive]}
                                    onPress={() => setAgencyMode(!agencyMode)}
                                >
                                    <Ionicons name={agencyMode ? "grid" : "briefcase-outline"} size={scale(20)} color={agencyMode ? theme.colors.black : theme.colors.white} />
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
                            <Typography variant="body" color={theme.colors.gray[500]} style={styles.searchPlaceholder}>
                                {agencyMode ? 'Find artist in your roster...' : 'Search actors, models, locations...'}
                            </Typography>
                        </TouchableOpacity>
                    </SafeAreaView>
                </View>

                {agencyMode ? (
                    <View style={styles.agencyContent}>
                        <DailyTasks />

                        {loading ? (
                            <View style={styles.loaderContainer}>
                                <ActivityIndicator size="large" color={theme.colors.brand.gold} />
                            </View>
                        ) : (
                            <AgencyRoster
                                roster={featuredTalent}
                                onViewProfile={(id) => navigation.navigate('TalentDetail', { id })}
                                onAddTalent={handleAddTalent}
                            />
                        )}

                        <View style={styles.section}>
                            <Typography variant="label" style={styles.sectionLabel}>AGENCY TOOLS</Typography>
                            <View style={styles.toolGrid}>
                                <TouchableOpacity style={styles.toolItem} onPress={() => navigation.navigate('Contracts')}>
                                    <View style={[styles.toolIcon, { backgroundColor: '#4A90E220' }]}>
                                        <Ionicons name="document-text" size={scale(24)} color="#4A90E2" />
                                    </View>
                                    <Typography variant="caption" bold>Contracts</Typography>
                                </TouchableOpacity>
                                <TouchableOpacity style={styles.toolItem} onPress={() => navigation.navigate('Payments')}>
                                    <View style={[styles.toolIcon, { backgroundColor: '#50E3C220' }]}>
                                        <Ionicons name="wallet" size={scale(24)} color="#50E3C2" />
                                    </View>
                                    <Typography variant="caption" bold>Earnings</Typography>
                                </TouchableOpacity>
                                <TouchableOpacity style={styles.toolItem} onPress={() => navigation.navigate('Messages')}>
                                    <View style={[styles.toolIcon, { backgroundColor: '#F5A62320' }]}>
                                        <Ionicons name="chatbubbles" size={scale(24)} color="#F5A623" />
                                    </View>
                                    <Typography variant="caption" bold>Messenger</Typography>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </View>
                ) : (
                    <View style={styles.publicContent}>
                        {/* Onboarding */}
                        {renderOnboardingChecklist()}

                        {/* Studio Exploration */}
                        <View style={styles.section}>
                            <Typography variant="label" style={styles.sectionLabel}>STUDIO DEPARTMENTS</Typography>
                            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryScroll} contentContainerStyle={{ paddingRight: 40 }}>
                                {categories.map((category) => (
                                    <TouchableOpacity
                                        key={category.id}
                                        style={styles.categoryCard}
                                        onPress={() => {
                                            const tabMap: Record<string, string> = {
                                                'actors': 'talent',
                                                'models': 'talent',
                                                'directors': 'talent',
                                                'locations': 'locations'
                                            };
                                            { /* eslint-disable-next-line @typescript-eslint/no-explicit-any */ }
                                            navigation.navigate('Explore', { tab: (tabMap[category.name.toLowerCase()] || 'talent') as any });
                                        }}
                                    >
                                        <View style={[styles.categoryIcon, { backgroundColor: category.color + '15' }]}>
                                            <Ionicons name={category.icon} size={scale(20)} color={category.color} />
                                        </View>
                                        <Typography variant="body" bold style={styles.categoryName}>{category.name}</Typography>
                                    </TouchableOpacity>
                                ))}
                            </ScrollView>
                        </View>

                        {/* Marketplace Spotlight */}
                        <View style={styles.section}>
                            <View style={styles.sectionHeader}>
                                <View>
                                    <Typography variant="h3" bold>Rising Stars</Typography>
                                    <Typography variant="caption" color={theme.colors.gray[400]}>VETTED TALENT IN PAKISTAN</Typography>
                                </View>
                                <TouchableOpacity onPress={() => navigation.navigate('Explore', { tab: 'talent' })}>
                                    <Typography variant="caption" color={theme.colors.brand.gold} bold>BROWSE ALL</Typography>
                                </TouchableOpacity>
                            </View>

                            {loading && !refreshing ? (
                                <View style={styles.loaderContainer}>
                                    <ActivityIndicator size="small" color={theme.colors.brand.gold} />
                                </View>
                            ) : (
                                <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.talentScroll} contentContainerStyle={{ paddingRight: 40 }}>
                                    {featuredTalent.slice(0, 5).map((talent) => (
                                        <TouchableOpacity
                                            key={talent.id}
                                            style={styles.spotlightCard}
                                            activeOpacity={0.9}
                                            onPress={() => navigation.navigate('TalentDetail', { id: talent.id })}
                                        >
                                            <Image source={{ uri: talent.avatar }} style={styles.spotlightImage} />
                                            <LinearGradient
                                                colors={['transparent', 'rgba(0,0,0,0.9)']}
                                                style={styles.spotlightGradient}
                                            />
                                            <View style={styles.spotlightMeta}>
                                                <Typography variant="body" color={theme.colors.white} bold>{talent.name}</Typography>
                                                <View style={styles.metaRow}>
                                                    <Typography variant="caption" color={theme.colors.gray[400]} style={{ fontSize: scale(11) }}>{talent.category.toUpperCase()}</Typography>
                                                    <View style={styles.ratingBox}>
                                                        <Ionicons name="star" size={scale(10)} color={theme.colors.brand.gold} />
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

                        {/* Professional Castings */}
                        <View style={styles.section}>
                            <Card variant="brutal" style={styles.ctaCard} onPress={() => navigation.navigate('Opportunities')}>
                                <View style={styles.ctaInfo}>
                                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                                        <Typography variant="h3" bold color={theme.colors.white}>Upcoming Castings</Typography>
                                        <Badge label="HOT" variant="solid" color={theme.colors.accent.red} />
                                    </View>
                                    <Typography variant="body" color={theme.colors.gray[400]}>Browse 50+ new projects hiring this week across Karachi and Lahore.</Typography>
                                </View>
                                <View style={styles.ctaArrow}>
                                    <Ionicons name="arrow-forward" size={scale(20)} color={theme.colors.brand.gold} />
                                </View>
                            </Card>
                        </View>
                    </View>
                )}

                {/* Mobile Footer */}
                <View style={styles.footer}>
                    <Logo variant="gold" size={scale(100)} showText={false} style={styles.footerLogo} />
                    <View style={styles.footerTaglineBorder}>
                        <Typography variant="caption" color={theme.colors.gray[400]} style={styles.footerTagline}>
                            "The stories we tell define us.{"\n"}
                            The lessons we learn inspire us.{"\n"}
                            The ideas that we share ignite us."
                        </Typography>
                    </View>
                    <Typography variant="label" color={theme.colors.gray[500]} style={styles.copyright}>
                        © 2024 SUNGAT. ALL RIGHTS RESERVED.
                    </Typography>
                </View>
            </ScrollView>
        </Layout>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.white,
    },
    scrollContent: {
        paddingBottom: verticalScale(100),
    },
    heroSection: {
        backgroundColor: theme.colors.black,
        paddingBottom: verticalScale(40),
        borderBottomLeftRadius: scale(40),
        borderBottomRightRadius: scale(40),
        paddingHorizontal: scale(25),
        overflow: 'hidden',
    },
    agencyHero: {
        backgroundColor: '#1A1A1A',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginTop: verticalScale(10),
        marginBottom: verticalScale(25),
    },
    studioHeader: {
        letterSpacing: 3,
        fontSize: scale(11),
        marginBottom: verticalScale(4),
    },
    studioLogo: {
        marginBottom: verticalScale(10),
        alignItems: 'flex-start',
    },
    welcomeText: {
        fontSize: scale(24),
    },
    headerActions: {
        flexDirection: 'row',
        gap: scale(10),
    },
    modeToggle: {
        width: scale(44),
        height: scale(44),
        borderRadius: scale(15),
        backgroundColor: 'rgba(255,255,255,0.1)',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
    },
    modeToggleActive: {
        backgroundColor: theme.colors.brand.gold,
        borderColor: theme.colors.brand.gold,
    },
    notificationBtn: {
        width: scale(44),
        height: scale(44),
        borderRadius: scale(15),
        backgroundColor: 'rgba(255,255,255,0.1)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    unreadBadge: {
        position: 'absolute',
        top: scale(12),
        right: scale(12),
        width: scale(8),
        height: scale(8),
        borderRadius: scale(4),
        backgroundColor: theme.colors.accent.red,
        borderWidth: 1.5,
        borderColor: '#000',
    },
    searchBar: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.1)',
        paddingHorizontal: scale(18),
        paddingVertical: verticalScale(14),
        borderRadius: scale(16),
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.15)',
    },
    searchPlaceholder: {
        marginLeft: scale(12),
        fontSize: scale(14),
    },
    section: {
        marginTop: verticalScale(35),
        paddingHorizontal: scale(25),
    },
    sectionLabel: {
        letterSpacing: 2,
        color: theme.colors.gray[400],
        marginBottom: verticalScale(15),
        fontSize: scale(10),
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: verticalScale(20),
    },
    checklistCard: {
        padding: scale(20),
        borderRadius: scale(25),
    },
    checklistHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: verticalScale(20),
    },
    progressCircle: {
        width: scale(50),
        height: scale(50),
        borderRadius: scale(25),
        borderWidth: 3,
        borderColor: theme.colors.brand.gold + '20',
        justifyContent: 'center',
        alignItems: 'center',
    },
    checklistItems: {
        gap: verticalScale(12),
    },
    checkItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: scale(12),
    },
    checkText: {
        fontSize: scale(14),
    },
    categoryScroll: {
        marginHorizontal: scale(-25),
        paddingHorizontal: scale(25),
    },
    categoryCard: {
        width: scale(110),
        backgroundColor: theme.colors.gray[50],
        padding: scale(15),
        borderRadius: scale(20),
        marginRight: scale(12),
        alignItems: 'center',
        borderWidth: 1,
        borderColor: theme.colors.gray[100],
    },
    categoryIcon: {
        width: scale(44),
        height: scale(44),
        borderRadius: scale(14),
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: verticalScale(10),
    },
    categoryName: {
        fontSize: scale(13),
    },
    talentScroll: {
        marginHorizontal: scale(-25),
        paddingHorizontal: scale(25),
    },
    spotlightCard: {
        width: scale(180),
        height: verticalScale(240),
        borderRadius: scale(25),
        overflow: 'hidden',
        marginRight: scale(15),
        backgroundColor: theme.colors.gray[100],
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
        height: '60%',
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
        backgroundColor: 'rgba(255,255,255,0.15)',
        paddingHorizontal: scale(6),
        paddingVertical: 2,
        borderRadius: scale(8),
    },
    ctaCard: {
        backgroundColor: theme.colors.black,
        flexDirection: 'row',
        alignItems: 'center',
        padding: scale(22),
        borderRadius: scale(25),
    },
    ctaInfo: {
        flex: 1,
        gap: 4,
    },
    ctaArrow: {
        width: scale(44),
        height: scale(44),
        borderRadius: scale(15),
        backgroundColor: 'rgba(255,255,255,0.1)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    loaderContainer: {
        paddingVertical: verticalScale(40),
        alignItems: 'center',
    },
    agencyContent: {
        marginTop: verticalScale(30),
    },
    toolGrid: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        gap: scale(10),
    },
    toolItem: {
        flex: 1,
        alignItems: 'center',
        gap: scale(8),
    },
    toolIcon: {
        width: '100%',
        height: verticalScale(80),
        borderRadius: scale(20),
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: theme.colors.gray[100],
    },
    publicContent: {
        flex: 1,
    },
    heroTaglineContainer: {
        borderLeftWidth: 2,
        borderLeftColor: '#3B82F6',
        paddingLeft: scale(16),
        marginTop: verticalScale(12),
        maxWidth: '90%',
    },
    heroTaglineText: {
        fontSize: scale(14),
        fontStyle: 'italic',
        lineHeight: scale(22),
        fontWeight: '300',
        letterSpacing: 0.5,
    },
    footer: {
        marginTop: verticalScale(60),
        paddingHorizontal: scale(25),
        paddingBottom: verticalScale(40),
        alignItems: 'flex-start',
    },
    footerLogo: {
        opacity: 0.6,
        marginBottom: verticalScale(15),
    },
    footerTaglineBorder: {
        borderLeftWidth: 1,
        borderLeftColor: 'rgba(59, 130, 246, 0.3)',
        paddingLeft: scale(12),
        marginBottom: verticalScale(20),
    },
    footerTagline: {
        fontStyle: 'italic',
        lineHeight: scale(18),
        fontWeight: '300',
    },
    copyright: {
        fontSize: scale(9),
        opacity: 0.5,
    },
});
