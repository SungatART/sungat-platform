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

    const fetchData = useCallback(async () => {
        setLoading(true);
        setData([]); // Clear old data to avoid type mismatches during transition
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
        { key: 'talent', label: 'Talent', icon: 'people' },
        { key: 'locations', label: 'Locations', icon: 'location' },
        { key: 'productions', label: 'Productions', icon: 'film' },
    ];

    const renderTalentItem = (item: TalentProfile) => (
        <Card
            variant="glass"
            style={styles.itemCard}
            onPress={() => navigation.navigate('TalentDetail', { id: item.id })}
        >
            <View style={styles.cardRow}>
                <Image source={{ uri: item.avatar }} style={styles.avatar} />
                <View style={styles.cardContent}>
                    <Typography variant="h3" bold style={styles.cardTitle}>{item.name}</Typography>
                    <Typography variant="caption" color={theme.colors.gray[500]} style={styles.cardSubtitle}>{item.category.toUpperCase()} • {item.location.toUpperCase()}</Typography>
                    <View style={styles.cardMeta}>
                        <Ionicons name="star" size={scale(14)} color={theme.colors.brand.gold} />
                        <Typography variant="caption" bold style={styles.ratingText}>{item.rating}</Typography>
                        <View style={styles.dot} />
                        <Typography variant="caption" color={theme.colors.gray[400]}>12 PROJECTS</Typography>
                    </View>
                </View>
                <Ionicons name="chevron-forward" size={scale(20)} color={theme.colors.gray[300]} />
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
                    <Typography variant="h3" bold style={styles.cardTitle}>{item.name}</Typography>
                    <Typography variant="caption" color={theme.colors.gray[500]} style={styles.cardSubtitle}>{item.type.toUpperCase()} • {item.location.toUpperCase()}</Typography>
                    <View style={styles.cardMeta}>
                        <Ionicons name="star" size={scale(14)} color={theme.colors.brand.gold} />
                        <Typography variant="caption" bold style={styles.ratingText}>{item.rating}</Typography>
                        <View style={styles.dot} />
                        <Typography variant="caption" color={theme.colors.brand.goldLight} bold>{item.priceRange.split(' ')[0]}</Typography>
                    </View>
                </View>
                <Ionicons name="chevron-forward" size={scale(20)} color={theme.colors.gray[300]} />
            </View>
        </Card>
    );

    const renderProductionItem = (item: Extract<ExploreItem, { logo: string }>) => (
        <Card
            variant="glass"
            style={styles.itemCard}
            onPress={() => navigation.navigate('ProductionDetail', { id: item.id })}
        >
            <View style={styles.cardRow}>
                <Image source={{ uri: item.logo }} style={styles.avatar} />
                <View style={styles.cardContent}>
                    <Typography variant="h3" bold style={styles.cardTitle}>{item.name}</Typography>
                    <Typography variant="caption" color={theme.colors.gray[500]} style={styles.cardSubtitle}>{item.type.toUpperCase()} • {item.location.toUpperCase()}</Typography>
                    <View style={styles.cardMeta}>
                        <Ionicons name="star" size={scale(14)} color={theme.colors.brand.gold} />
                        <Typography variant="caption" bold style={styles.ratingText}>{item.rating}</Typography>
                        <View style={styles.dot} />
                        <Typography variant="caption" color={theme.colors.gray[400]}>85 FILMS</Typography>
                    </View>
                </View>
                <Ionicons name="chevron-forward" size={scale(20)} color={theme.colors.gray[300]} />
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
        if (!searchQuery) return true;
        const query = searchQuery.toLowerCase();
        const fields: string[] = [item.name, item.location];

        if ('category' in item) fields.push(item.category as string);
        if ('type' in item) fields.push(item.type as string);

        return fields.some(f => f && f.toLowerCase().includes(query));
    });

    return (
        <Layout style={styles.container}>
            <SafeAreaView style={{ flex: 1 }} edges={['top']}>
                <View style={styles.header}>
                    <Typography variant="h1" bold style={styles.headerTitle}>EXPLORE</Typography>
                    <TouchableOpacity style={styles.filterBtn}>
                        <Ionicons name="options-outline" size={scale(22)} color={theme.colors.black} />
                    </TouchableOpacity>
                </View>

                {/* Search Input */}
                <View style={styles.searchSection}>
                    <View style={styles.searchInputWrap}>
                        <Ionicons name="search" size={scale(20)} color={theme.colors.gray[400]} />
                        <TextInput
                            style={styles.searchInput}
                            placeholder="Find artists, studios or gear..."
                            value={searchQuery}
                            onChangeText={setSearchQuery}
                            placeholderTextColor={theme.colors.gray[400]}
                        />
                    </View>
                </View>

                {/* Tabs */}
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
                                style={{ letterSpacing: 1 }}
                            >
                                {tab.label.toUpperCase()}
                            </Typography>
                            {activeTab === tab.key && <View style={styles.activeIndicator} />}
                        </TouchableOpacity>
                    ))}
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
                            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
                        }
                        ListEmptyComponent={
                            <View style={styles.emptyContainer}>
                                <Ionicons name="search-outline" size={scale(60)} color={theme.colors.gray[100]} />
                                <Typography variant="h3" color={theme.colors.gray[400]} style={{ marginTop: 20 }}>
                                    {searchQuery ? "No results match your search" : "Discover Sungat Talent"}
                                </Typography>
                                <Typography variant="body" color={theme.colors.gray[300]} style={{ marginTop: 8 }}>
                                    Try adjusting your filters or search terms.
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
        paddingTop: verticalScale(10),
    },
    headerTitle: {
        letterSpacing: 1.5,
    },
    filterBtn: {
        width: scale(44),
        height: scale(44),
        borderRadius: scale(12),
        backgroundColor: theme.colors.gray[50],
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: theme.colors.gray[100],
    },
    searchSection: {
        paddingHorizontal: scale(25),
        marginTop: verticalScale(20),
    },
    searchInputWrap: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: theme.colors.gray[50],
        paddingHorizontal: scale(18),
        paddingVertical: verticalScale(16),
        borderRadius: scale(20),
        borderWidth: 1.5,
        borderColor: theme.colors.gray[100],
    },
    searchInput: {
        flex: 1,
        marginLeft: scale(12),
        fontSize: normalizeFont(16),
        fontFamily: theme.fonts.semibold,
        color: theme.colors.black,
    },
    tabsContainer: {
        flexDirection: 'row',
        paddingHorizontal: scale(25),
        marginTop: verticalScale(25),
        marginBottom: verticalScale(10),
    },
    tab: {
        marginRight: scale(30),
        paddingBottom: verticalScale(12),
        alignItems: 'center',
    },
    tabText: {
        letterSpacing: 2,
    },
    activeTabText: {
        fontWeight: '900',
    },
    activeTab: {},
    activeIndicator: {
        position: 'absolute',
        bottom: 0,
        width: '40%',
        height: 4,
        backgroundColor: theme.colors.brand.gold,
        borderRadius: 2,
    },
    listContainer: {
        paddingHorizontal: scale(25),
        paddingTop: verticalScale(10),
        paddingBottom: verticalScale(40),
        gap: verticalScale(15),
    },
    itemCard: {
        padding: scale(12),
        borderWidth: 1,
        borderColor: theme.colors.gray[50],
    },
    cardRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    avatar: {
        width: scale(70),
        height: scale(70),
        borderRadius: scale(20),
        backgroundColor: theme.colors.gray[100],
    },
    locationImage: {
        width: scale(70),
        height: scale(70),
        borderRadius: scale(16),
        backgroundColor: theme.colors.gray[100],
    },
    cardContent: {
        flex: 1,
        marginLeft: scale(18),
    },
    cardTitle: {
        letterSpacing: 0.5,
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
    ratingText: {
        marginLeft: scale(4),
    },
    dot: {
        width: 4,
        height: 4,
        borderRadius: 2,
        backgroundColor: theme.colors.gray[200],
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
