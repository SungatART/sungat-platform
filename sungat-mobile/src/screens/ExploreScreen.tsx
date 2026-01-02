import React, { useState, useEffect, useCallback } from 'react';
import {
    View,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    FlatList,
    Image,
    ListRenderItem,
    ActivityIndicator,
    RefreshControl,
    ScrollView,
    StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CompositeScreenProps } from '@react-navigation/native';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { MainTabParamList, RootStackParamList, TalentProfile, LocationProfile } from '../types';
import { theme } from '../theme';
import { scale, verticalScale } from '../utils/responsive';
import { Typography, Layout, Card } from '../components';
import { talentService } from '../services/talentService';
import { locationService } from '../services/locationService';
import { productionService } from '../services/productionService';
import { logger } from '../utils/logger';

type Props = CompositeScreenProps<
    BottomTabScreenProps<MainTabParamList, 'Explore'>,
    NativeStackScreenProps<RootStackParamList>
>;

type ExploreItem = TalentProfile | LocationProfile | { id: string; name: string; type: string; location: string; logo: string; rating: number; services: string[] };

export default function ExploreScreen({ navigation, route }: Props) {
    const initialTab = route.params?.tab || 'talent';
    const [searchQuery, setSearchQuery] = useState('');
    const [activeTab, setActiveTab] = useState<'talent' | 'locations' | 'productions'>(initialTab);
    const [data, setData] = useState<ExploreItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);

    const [activeSubFilter, setActiveSubFilter] = useState('All');

    const subFilters = {
        talent: ['All', 'Actors', 'Models', 'Stylists', 'Dancers', 'Voices'],
        locations: ['All', 'Studios', 'Houses', 'Outdoor', 'Cafes', 'Modern'],
        productions: ['All', 'Rental', 'Catering', 'Post-Prod', 'Agency']
    };

    const fetchData = useCallback(async () => {
        setLoading(true);
        setData([]);
        try {
            if (activeTab === 'talent') {
                const results = await talentService.getAll();
                setData(results);
            } else if (activeTab === 'locations') {
                const results = await locationService.getAll();
                setData(results);
            } else {
                const results = await productionService.getAll();
                setData(results);
            }
        } catch (error) {
            logger.error("Error fetching explore data", error, "ExploreScreen");
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    }, [activeTab]);

    useEffect(() => {
        fetchData();
        setActiveSubFilter('All');
    }, [fetchData]);

    useEffect(() => {
        if (route.params?.tab) {
            setActiveTab(route.params.tab);
        }
    }, [route.params?.tab]);

    const onRefresh = () => {
        setRefreshing(true);
        fetchData();
    };

    const tabs: Array<{ key: 'talent' | 'locations' | 'productions'; label: string; icon: keyof typeof Ionicons.glyphMap }> = [
        { key: 'talent', label: 'Artistes', icon: 'people' },
        { key: 'locations', label: 'Venues', icon: 'location' },
        { key: 'productions', label: 'Services', icon: 'film' },
    ];

    const renderTalentItem = (item: TalentProfile) => (
        <Card
            variant="elevated"
            style={styles.itemCard}
            onPress={() => navigation.navigate('TalentDetail', { id: item.id })}
        >
            <View style={styles.cardRow}>
                <View style={styles.imageContainer}>
                    <Image source={{ uri: item.avatar }} style={styles.avatar} />
                    {item.verified && (
                        <View style={styles.verifiedBadge}>
                            <Ionicons name="checkmark-circle" size={scale(14)} color={theme.colors.tvGreen} />
                        </View>
                    )}
                </View>
                <View style={styles.cardContent}>
                    <Typography variant="h3" bold style={styles.cardTitle} color={theme.colors.white}>{item.name}</Typography>
                    <Typography variant="caption" color={theme.colors.gray[400]} style={styles.cardSubtitle}>
                        {item.category.toUpperCase()} • {item.location.toUpperCase()}
                    </Typography>
                    <View style={styles.cardMeta}>
                        <View style={styles.ratingBadge}>
                            <Ionicons name="star" size={scale(10)} color={theme.colors.tvGreen} />
                            <Typography variant="caption" bold color={theme.colors.white} style={styles.ratingText}>{item.rating}</Typography>
                        </View>
                        <View style={styles.dot} />
                        <Typography variant="caption" color={theme.colors.gray[500]}>12 PROJECTS</Typography>
                    </View>
                </View>
                <Ionicons name="chevron-forward" size={scale(20)} color={theme.colors.gray[600]} />
            </View>
        </Card>
    );

    const renderLocationItem = (item: LocationProfile) => (
        <Card
            variant="elevated"
            style={styles.itemCard}
            onPress={() => navigation.navigate('LocationDetail', { id: item.id })}
        >
            <View style={styles.cardRow}>
                <Image source={{ uri: item.images[0] }} style={styles.locationImage} />
                <View style={styles.cardContent}>
                    <Typography variant="h3" bold style={styles.cardTitle} color={theme.colors.white}>{item.name}</Typography>
                    <Typography variant="caption" color={theme.colors.gray[400]} style={styles.cardSubtitle}>
                        {item.type.toUpperCase()} • {item.location.toUpperCase()}
                    </Typography>
                    <View style={styles.cardMeta}>
                        <View style={styles.ratingBadge}>
                            <Ionicons name="star" size={scale(10)} color={theme.colors.tvGreen} />
                            <Typography variant="caption" bold color={theme.colors.white} style={styles.ratingText}>{item.rating}</Typography>
                        </View>
                        <View style={styles.dot} />
                        <Typography variant="caption" color={theme.colors.tvGreen} bold>{item.priceRange.split(' ')[0]}</Typography>
                    </View>
                </View>
                <Ionicons name="chevron-forward" size={scale(20)} color={theme.colors.gray[600]} />
            </View>
        </Card>
    );

    const renderProductionItem = (item: Extract<ExploreItem, { logo: string }>) => (
        <Card
            variant="elevated"
            style={styles.itemCard}
            onPress={() => navigation.navigate('ProductionDetail', { id: item.id })}
        >
            <View style={styles.cardRow}>
                <Image source={{ uri: item.logo }} style={styles.avatar} />
                <View style={styles.cardContent}>
                    <Typography variant="h3" bold style={styles.cardTitle} color={theme.colors.white}>{item.name}</Typography>
                    <Typography variant="caption" color={theme.colors.gray[400]} style={styles.cardSubtitle}>
                        {item.type.toUpperCase()} • {item.location.toUpperCase()}
                    </Typography>
                    <View style={styles.cardMeta}>
                        <View style={styles.ratingBadge}>
                            <Ionicons name="star" size={scale(10)} color={theme.colors.tvGreen} />
                            <Typography variant="caption" bold color={theme.colors.white} style={styles.ratingText}>{item.rating}</Typography>
                        </View>
                        <View style={styles.dot} />
                        <Typography variant="caption" color={theme.colors.gray[500]}>85 FILMS</Typography>
                    </View>
                </View>
                <Ionicons name="chevron-forward" size={scale(20)} color={theme.colors.gray[600]} />
            </View>
        </Card>
    );

    const renderItem: ListRenderItem<ExploreItem> = ({ item }) => {
        if (activeTab === 'talent' && 'avatar' in item && 'category' in item) {
            return renderTalentItem(item as TalentProfile);
        }
        if (activeTab === 'locations' && 'images' in item) {
            return renderLocationItem(item as LocationProfile);
        }
        if (activeTab === 'productions' && 'logo' in item) {
            return renderProductionItem(item as Extract<ExploreItem, { logo: string }>);
        }
        return null;
    };

    const filteredData = data.filter(item => {
        let matchesQuery = true;
        if (searchQuery) {
            const query = searchQuery.toLowerCase();
            const fields: string[] = [item.name, item.location];
            if ('category' in item) fields.push(item.category as string);
            if ('type' in item) fields.push(item.type as string);
            matchesQuery = fields.some(f => f && f.toLowerCase().includes(query));
        }

        let matchesFilter = true;
        if (activeSubFilter !== 'All') {
            const filter = activeSubFilter.toLowerCase();
            if ('category' in item) matchesFilter = item.category.toLowerCase().includes(filter);
            if ('type' in item) matchesFilter = item.type.toLowerCase().includes(filter);
        }

        return matchesQuery && matchesFilter;
    });

    return (
        <Layout style={styles.container}>
            <StatusBar barStyle="light-content" />
            <SafeAreaView style={{ flex: 1 }} edges={['top']}>
                <View style={styles.header}>
                    <View>
                        <Typography variant="h1" bold style={styles.headerTitle} color={theme.colors.white}>STUDIO</Typography>
                        <Typography variant="caption" color={theme.colors.gray[500]} style={styles.headerSubtitle}>DISCOVER ELITE CREATIVE ASSETS</Typography>
                    </View>
                    <TouchableOpacity style={styles.filterBtn}>
                        <Ionicons name="options-outline" size={scale(22)} color={theme.colors.white} />
                    </TouchableOpacity>
                </View>

                {/* Main Tabs */}
                <View style={styles.tabsContainer}>
                    {tabs.map((tab) => (
                        <TouchableOpacity
                            key={tab.key}
                            style={[styles.tab, activeTab === tab.key && styles.activeTab]}
                            onPress={() => setActiveTab(tab.key)}
                        >
                            <Typography
                                variant="caption"
                                bold
                                color={activeTab === tab.key ? theme.colors.white : theme.colors.gray[600]}
                                style={[styles.tabText, activeTab === tab.key && styles.activeTabText]}
                            >
                                {tab.label.toUpperCase()}
                            </Typography>
                            {activeTab === tab.key && (
                                <View style={styles.activeIndicator} />
                            )}
                        </TouchableOpacity>
                    ))}
                </View>

                {/* Search Input */}
                <View style={styles.searchSection}>
                    <View style={styles.searchInputWrap}>
                        <Ionicons name="search" size={scale(18)} color={theme.colors.gray[500]} />
                        <TextInput
                            style={styles.searchInput}
                            placeholder={`Search ${activeTab}...`}
                            value={searchQuery}
                            onChangeText={setSearchQuery}
                            placeholderTextColor={theme.colors.gray[600]}
                            selectionColor={theme.colors.tvGreen}
                        />
                    </View>
                </View>

                {/* Sub Filters */}
                <View style={styles.subFilterSection}>
                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={styles.subFilterList}
                    >
                        {subFilters[activeTab].map((filter) => (
                            <TouchableOpacity
                                key={filter}
                                style={[styles.subFilterChip, activeSubFilter === filter && styles.activeSubFilterChip]}
                                onPress={() => setActiveSubFilter(filter)}
                            >
                                <Typography
                                    variant="label"
                                    bold
                                    color={activeSubFilter === filter ? theme.colors.void : theme.colors.gray[500]}
                                    style={styles.subFilterText}
                                >
                                    {filter.toUpperCase()}
                                </Typography>
                            </TouchableOpacity>
                        ))}
                    </ScrollView>
                </View>

                {/* Results */}
                {loading && !refreshing ? (
                    <View style={styles.loadingContainer}>
                        <ActivityIndicator size="large" color={theme.colors.tvGreen} />
                    </View>
                ) : (
                    <FlatList
                        data={filteredData}
                        renderItem={renderItem}
                        keyExtractor={(item) => item.id}
                        contentContainerStyle={styles.listContainer}
                        initialNumToRender={8}
                        maxToRenderPerBatch={10}
                        windowSize={5}
                        removeClippedSubviews={true}
                        showsVerticalScrollIndicator={false}
                        refreshControl={
                            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={theme.colors.tvGreen} />
                        }
                        ListEmptyComponent={
                            <View style={styles.emptyContainer}>
                                <Ionicons name="search-outline" size={scale(60)} color={theme.colors.gray[800]} />
                                <Typography variant="h3" color={theme.colors.gray[600]} style={{ marginTop: 20 }}>
                                    {searchQuery || activeSubFilter !== 'All' ? "NO RESULTS FOUND" : "START DISCOVERING"}
                                </Typography>
                                <Typography variant="body" color={theme.colors.gray[700]} style={{ marginTop: 8 }} align="center">
                                    {searchQuery || activeSubFilter !== 'All'
                                        ? "Try broadening your search or using different filters."
                                        : "Elite talent and locations are waiting to be found."}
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
    filterBtn: {
        width: scale(48),
        height: scale(48),
        borderRadius: theme.roundness.none,
        backgroundColor: 'rgba(255,255,255,0.05)',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: 'rgba(255,255,255,0.2)',
    },
    tabsContainer: {
        flexDirection: 'row',
        paddingHorizontal: scale(25),
        marginBottom: verticalScale(15),
    },
    tab: {
        marginRight: scale(30),
        paddingBottom: verticalScale(10),
        alignItems: 'center',
    },
    tabText: {
        letterSpacing: 1.5,
        fontSize: scale(11),
    },
    activeTabText: {
        color: theme.colors.white,
    },
    activeTab: {},
    activeIndicator: {
        position: 'absolute',
        bottom: 0,
        width: '100%',
        height: 2,
        backgroundColor: theme.colors.tvGreen,
        borderRadius: 0,
    },
    searchSection: {
        paddingHorizontal: scale(25),
        marginTop: verticalScale(5),
    },
    searchInputWrap: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.03)',
        paddingHorizontal: scale(18),
        paddingVertical: verticalScale(12),
        borderRadius: theme.roundness.none,
        borderWidth: 2,
        borderColor: 'rgba(255,255,255,0.2)',
        ...theme.elevation.sm,
    },
    searchInput: {
        flex: 1,
        marginLeft: scale(12),
        fontSize: scale(14),
        fontFamily: theme.fonts.medium,
        color: theme.colors.white,
    },
    subFilterSection: {
        marginTop: verticalScale(20),
        marginBottom: verticalScale(10),
    },
    subFilterList: {
        paddingHorizontal: scale(25),
    },
    subFilterChip: {
        paddingHorizontal: scale(20),
        paddingVertical: verticalScale(10),
        borderRadius: theme.roundness.none,
        backgroundColor: 'rgba(255,255,255,0.03)',
        marginRight: scale(10),
        borderWidth: 2,
        borderColor: 'rgba(255,255,255,0.2)',
    },
    activeSubFilterChip: {
        backgroundColor: theme.colors.tvGreen,
        borderColor: theme.colors.tvGreen,
    },
    subFilterText: {
        fontSize: scale(10),
        letterSpacing: 1,
    },
    listContainer: {
        paddingHorizontal: scale(25),
        paddingTop: verticalScale(10),
        paddingBottom: verticalScale(100),
        gap: verticalScale(12),
    },
    itemCard: {
        padding: scale(12),
    },
    cardRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    imageContainer: {
        position: 'relative',
    },
    avatar: {
        width: scale(60),
        height: scale(60),
        borderRadius: theme.roundness.none,
        backgroundColor: 'rgba(255,255,255,0.05)',
        borderWidth: 2,
        borderColor: 'rgba(255,255,255,0.1)',
    },
    verifiedBadge: {
        position: 'absolute',
        bottom: -scale(2),
        right: -scale(2),
        backgroundColor: '#020202',
        borderRadius: scale(10),
        padding: scale(1),
    },
    locationImage: {
        width: scale(60),
        height: scale(60),
        borderRadius: theme.roundness.none,
        backgroundColor: 'rgba(255,255,255,0.05)',
        borderWidth: 2,
        borderColor: 'rgba(255,255,255,0.1)',
    },
    cardContent: {
        flex: 1,
        marginLeft: scale(15),
    },
    cardTitle: {
        fontSize: scale(15),
        letterSpacing: -0.2,
    },
    cardSubtitle: {
        marginTop: verticalScale(2),
        letterSpacing: 1,
        fontSize: scale(10),
    },
    cardMeta: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: verticalScale(6),
    },
    ratingBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(34, 197, 94, 0.08)',
        paddingHorizontal: scale(6),
        paddingVertical: verticalScale(2),
        borderRadius: theme.roundness.none,
        borderWidth: 1,
        borderColor: 'rgba(34, 197, 94, 0.2)',
        gap: scale(4),
    },
    ratingText: {
        fontSize: scale(11),
    },
    dot: {
        width: 3,
        height: 3,
        borderRadius: 1.5,
        backgroundColor: theme.colors.gray[700],
        marginHorizontal: scale(10),
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    emptyContainer: {
        alignItems: 'center',
        marginTop: verticalScale(60),
        paddingHorizontal: scale(40),
    },
});

