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
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CompositeScreenProps } from '@react-navigation/native';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { MainTabParamList, RootStackParamList, TalentProfile, LocationProfile } from '../types';
import { theme } from '../theme';
import { normalizeFont, scale, verticalScale } from '../utils/responsive';
import { Typography, Layout, Card } from '../components';
import { talentService } from '../services/talentService';
import { locationService } from '../services/locationService';
import { productionService } from '../services/productionService';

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
            console.error(error);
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
            variant="brutal"
            style={styles.itemCard}
            onPress={() => navigation.navigate('TalentDetail', { id: item.id })}
        >
            <View style={styles.cardRow}>
                <Image source={{ uri: item.avatar }} style={styles.avatar} />
                <View style={styles.cardContent}>
                    <Typography variant="h3" bold style={styles.cardTitle}>{item.name.toUpperCase()}</Typography>
                    <Typography variant="caption" color={theme.colors.gray[500]} style={styles.cardSubtitle}>
                        {item.category.toUpperCase()} • {item.location.toUpperCase()}
                    </Typography>
                    <View style={styles.cardMeta}>
                        <View style={styles.badge}>
                            <Ionicons name="star" size={scale(10)} color={theme.colors.brand.gold} />
                            <Typography variant="caption" bold style={styles.ratingText}>{item.rating}</Typography>
                        </View>
                        <View style={styles.dot} />
                        <Typography variant="caption" color={theme.colors.gray[400]}>12 PROJECTS</Typography>
                    </View>
                </View>
                <Ionicons name="arrow-forward" size={scale(18)} color={theme.colors.black} />
            </View>
        </Card>
    );

    const renderLocationItem = (item: LocationProfile) => (
        <Card
            variant="brutal"
            style={styles.itemCard}
            onPress={() => navigation.navigate('LocationDetail', { id: item.id })}
        >
            <View style={styles.cardRow}>
                <Image source={{ uri: item.images[0] }} style={styles.locationImage} />
                <View style={styles.cardContent}>
                    <Typography variant="h3" bold style={styles.cardTitle}>{item.name.toUpperCase()}</Typography>
                    <Typography variant="caption" color={theme.colors.gray[500]} style={styles.cardSubtitle}>
                        {item.type.toUpperCase()} • {item.location.toUpperCase()}
                    </Typography>
                    <View style={styles.cardMeta}>
                        <View style={styles.badge}>
                            <Ionicons name="star" size={scale(10)} color={theme.colors.brand.gold} />
                            <Typography variant="caption" bold style={styles.ratingText}>{item.rating}</Typography>
                        </View>
                        <View style={styles.dot} />
                        <Typography variant="caption" color={theme.colors.brand.gold} bold>{item.priceRange.split(' ')[0]}</Typography>
                    </View>
                </View>
                <Ionicons name="arrow-forward" size={scale(18)} color={theme.colors.black} />
            </View>
        </Card>
    );

    const renderProductionItem = (item: Extract<ExploreItem, { logo: string }>) => (
        <Card
            variant="brutal"
            style={styles.itemCard}
            onPress={() => navigation.navigate('ProductionDetail', { id: item.id })}
        >
            <View style={styles.cardRow}>
                <Image source={{ uri: item.logo }} style={styles.avatar} />
                <View style={styles.cardContent}>
                    <Typography variant="h3" bold style={styles.cardTitle}>{item.name.toUpperCase()}</Typography>
                    <Typography variant="caption" color={theme.colors.gray[500]} style={styles.cardSubtitle}>
                        {item.type.toUpperCase()} • {item.location.toUpperCase()}
                    </Typography>
                    <View style={styles.cardMeta}>
                        <View style={styles.badge}>
                            <Ionicons name="star" size={scale(10)} color={theme.colors.brand.gold} />
                            <Typography variant="caption" bold style={styles.ratingText}>{item.rating}</Typography>
                        </View>
                        <View style={styles.dot} />
                        <Typography variant="caption" color={theme.colors.gray[400]}>85 FILMS</Typography>
                    </View>
                </View>
                <Ionicons name="arrow-forward" size={scale(18)} color={theme.colors.black} />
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
            <SafeAreaView style={{ flex: 1 }} edges={['top']}>
                <View style={styles.header}>
                    <View>
                        <Typography variant="h1" bold style={styles.headerTitle}>STUDIO</Typography>
                        <Typography variant="caption" color={theme.colors.gray[400]}>DISCOVER ELITE CREATIVE TALENT</Typography>
                    </View>
                    <TouchableOpacity style={styles.filterBtn}>
                        <Ionicons name="options-outline" size={scale(22)} color={theme.colors.black} />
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
                                color={activeTab === tab.key ? theme.colors.black : theme.colors.gray[400]}
                                style={[styles.tabText, activeTab === tab.key && styles.activeTabText]}
                            >
                                {tab.label.toUpperCase()}
                            </Typography>
                            {activeTab === tab.key && <View style={styles.activeIndicator} />}
                        </TouchableOpacity>
                    ))}
                </View>

                {/* Search Input */}
                <View style={styles.searchSection}>
                    <View style={styles.searchInputWrap}>
                        <Ionicons name="search" size={scale(18)} color={theme.colors.black} />
                        <TextInput
                            style={styles.searchInput}
                            placeholder={`Search ${activeTab}...`}
                            value={searchQuery}
                            onChangeText={setSearchQuery}
                            placeholderTextColor={theme.colors.gray[400]}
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
                                    color={activeSubFilter === filter ? theme.colors.white : theme.colors.gray[500]}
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
                        <ActivityIndicator size="large" color={theme.colors.brand.gold} />
                    </View>
                ) : (
                    <FlatList
                        data={filteredData}
                        renderItem={renderItem}
                        keyExtractor={(item) => item.id}
                        contentContainerStyle={styles.listContainer}
                        showsVerticalScrollIndicator={false}
                        refreshControl={
                            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={theme.colors.brand.gold} />
                        }
                        ListEmptyComponent={
                            <View style={styles.emptyContainer}>
                                <Ionicons name="search-outline" size={scale(60)} color={theme.colors.gray[100]} />
                                <Typography variant="h3" color={theme.colors.gray[400]} style={{ marginTop: 20 }}>
                                    {searchQuery || activeSubFilter !== 'All' ? "NO RESULTS FOUND" : "START DISCOVERING"}
                                </Typography>
                                <Typography variant="body" color={theme.colors.gray[300]} style={{ marginTop: 8 }} align="center">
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
        backgroundColor: theme.colors.white,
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
    filterBtn: {
        width: scale(48),
        height: scale(48),
        borderRadius: scale(15),
        backgroundColor: theme.colors.gray[50],
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: theme.colors.gray[100],
    },
    tabsContainer: {
        flexDirection: 'row',
        paddingHorizontal: scale(25),
        marginBottom: verticalScale(10),
    },
    tab: {
        marginRight: scale(25),
        paddingBottom: verticalScale(8),
        alignItems: 'center',
    },
    tabText: {
        letterSpacing: 1.5,
    },
    activeTabText: {
        color: theme.colors.black,
    },
    activeTab: {},
    activeIndicator: {
        position: 'absolute',
        bottom: 0,
        width: '40%',
        height: 3,
        backgroundColor: theme.colors.brand.gold,
        borderRadius: 2,
    },
    searchSection: {
        paddingHorizontal: scale(25),
        marginTop: verticalScale(10),
    },
    searchInputWrap: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: theme.colors.gray[50],
        paddingHorizontal: scale(18),
        paddingVertical: verticalScale(14),
        borderRadius: scale(15),
        borderWidth: 1.5,
        borderColor: theme.colors.gray[100],
    },
    searchInput: {
        flex: 1,
        marginLeft: scale(12),
        fontSize: normalizeFont(15),
        fontFamily: theme.fonts.semibold,
        color: theme.colors.black,
    },
    subFilterSection: {
        marginTop: verticalScale(15),
        marginBottom: verticalScale(10),
    },
    subFilterList: {
        paddingHorizontal: scale(25),
    },
    subFilterChip: {
        paddingHorizontal: scale(16),
        paddingVertical: verticalScale(8),
        borderRadius: scale(10),
        backgroundColor: theme.colors.gray[50],
        marginRight: scale(10),
        borderWidth: 1,
        borderColor: theme.colors.gray[100],
    },
    activeSubFilterChip: {
        backgroundColor: theme.colors.black,
        borderColor: theme.colors.black,
    },
    listContainer: {
        paddingHorizontal: scale(25),
        paddingTop: verticalScale(10),
        paddingBottom: verticalScale(100),
        gap: verticalScale(15),
    },
    itemCard: {
        padding: scale(15),
        borderRadius: scale(20),
    },
    cardRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    avatar: {
        width: scale(65),
        height: scale(65),
        borderRadius: scale(15),
        backgroundColor: theme.colors.gray[100],
    },
    locationImage: {
        width: scale(65),
        height: scale(65),
        borderRadius: scale(15),
        backgroundColor: theme.colors.gray[100],
    },
    cardContent: {
        flex: 1,
        marginLeft: scale(15),
    },
    cardTitle: {
        letterSpacing: 0.5,
        fontSize: normalizeFont(15),
    },
    cardSubtitle: {
        marginTop: verticalScale(4),
        letterSpacing: 1,
    },
    cardMeta: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: verticalScale(8),
    },
    badge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(0,0,0,0.05)',
        paddingHorizontal: scale(6),
        paddingVertical: verticalScale(2),
        borderRadius: scale(4),
        gap: scale(4),
    },
    ratingText: {
        fontSize: normalizeFont(11),
    },
    dot: {
        width: 3,
        height: 3,
        borderRadius: 1.5,
        backgroundColor: theme.colors.gray[300],
        marginHorizontal: scale(8),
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

