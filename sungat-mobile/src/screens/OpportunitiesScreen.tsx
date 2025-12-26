import React, { useState, useEffect } from 'react';
import { View, StyleSheet, FlatList, TouchableOpacity, ActivityIndicator, RefreshControl, StatusBar, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CompositeScreenProps } from '@react-navigation/native';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { MainTabParamList, RootStackParamList, CastingCall } from '../types';
import { theme } from '../theme';
import { scale, verticalScale } from '../utils/responsive';
import { Typography, Card, Button, Layout, Badge } from '../components';
import { opportunityService } from '../services/opportunityService';

type Props = CompositeScreenProps<
    BottomTabScreenProps<MainTabParamList, 'Opportunities'>,
    NativeStackScreenProps<RootStackParamList>
>;

export default function OpportunitiesScreen({ navigation }: Props) {
    const [activeFilter, setActiveFilter] = useState('All');
    const [opportunities, setOpportunities] = useState<CastingCall[]>([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);

    const filters = ['All', 'TV Drama', 'Feature Film', 'Commercial', 'Web Series'];

    const fetchOpportunities = async () => {
        try {
            const data = await opportunityService.getAll();
            setOpportunities(data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    useEffect(() => {
        fetchOpportunities();
    }, []);

    const onRefresh = () => {
        setRefreshing(true);
        fetchOpportunities();
    };

    const filteredOpportunities = activeFilter === 'All'
        ? opportunities
        : opportunities.filter(o => o.type === activeFilter);

    const renderItem = ({ item }: { item: CastingCall }) => {
        const isUrgent = item.status === 'open' && new Date(item.deadline).getTime() - new Date().getTime() < 7 * 24 * 60 * 60 * 1000;

        return (
            <Card
                variant="brutal"
                style={styles.card}
                onPress={() => navigation.navigate('CastingCallDetail', { id: item.id })}
            >
                <View style={styles.cardHeader}>
                    <Badge
                        label={isUrgent ? "URGENT" : item.type.toUpperCase()}
                        variant={isUrgent ? "solid" : "outline"}
                        color={isUrgent ? theme.colors.accent.red : theme.colors.brand.gold}
                    />
                    <Typography variant="caption" color={theme.colors.gray[400]}>{item.deadline}</Typography>
                </View>

                <Typography variant="h2" bold style={styles.title}>{item.title.toUpperCase()}</Typography>
                <Typography variant="body" color={theme.colors.gray[500]} style={styles.company}>{item.productionCompany}</Typography>

                <View style={styles.infoRow}>
                    <View style={styles.infoItem}>
                        <Ionicons name="location-outline" size={scale(14)} color={theme.colors.brand.gold} />
                        <Typography variant="caption" bold style={styles.infoText}>{item.location.toUpperCase()}</Typography>
                    </View>
                    <View style={styles.infoItem}>
                        <Ionicons name="cash-outline" size={scale(14)} color={theme.colors.brand.gold} />
                        <Typography variant="caption" bold style={styles.infoText}>{item.compensation}</Typography>
                    </View>
                </View>

                <View style={styles.cardFooter}>
                    <Button
                        title="VIEW DETAILS"
                        variant="secondary"
                        onPress={() => navigation.navigate('CastingCallDetail', { id: item.id })}
                        style={styles.applyBtn}
                    />
                </View>
            </Card>
        );
    };

    return (
        <Layout>
            <StatusBar barStyle="dark-content" />
            <SafeAreaView style={{ flex: 1 }} edges={['top']}>
                <View style={styles.header}>
                    <View>
                        <Typography variant="h1" bold style={styles.headerTitle}>PROJECTS</Typography>
                        <Typography variant="caption" color={theme.colors.gray[400]}>FIND YOUR NEXT BIG ROLE</Typography>
                    </View>
                    <TouchableOpacity style={styles.filterBtn}>
                        <Ionicons name="search-outline" size={scale(22)} color={theme.colors.black} />
                    </TouchableOpacity>
                </View>

                <View style={styles.filterContainer}>
                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        style={styles.filterScroll}
                        contentContainerStyle={styles.filterList}
                        decelerationRate="fast"
                        snapToAlignment="start"
                    >
                        {filters.map((item) => (
                            <TouchableOpacity
                                key={item}
                                style={[styles.filterChip, activeFilter === item && styles.activeFilterChip]}
                                onPress={() => setActiveFilter(item)}
                            >
                                <Typography
                                    variant="label"
                                    bold
                                    color={activeFilter === item ? theme.colors.white : theme.colors.gray[600]}
                                >
                                    {item.toUpperCase()}
                                </Typography>
                            </TouchableOpacity>
                        ))}
                    </ScrollView>
                </View>

                {loading ? (
                    <View style={styles.loadingContainer}>
                        <ActivityIndicator size="large" color={theme.colors.brand.gold} />
                    </View>
                ) : (
                    <FlatList
                        data={filteredOpportunities}
                        renderItem={renderItem}
                        keyExtractor={(item) => item.id}
                        contentContainerStyle={styles.listContainer}
                        showsVerticalScrollIndicator={false}
                        refreshControl={
                            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={theme.colors.brand.gold} />
                        }
                        ListEmptyComponent={
                            <View style={styles.emptyContainer}>
                                <Ionicons name="briefcase-outline" size={scale(48)} color={theme.colors.gray[200]} />
                                <Typography variant="body" color={theme.colors.gray[400]} style={{ marginTop: 10 }}>No projects found matching your criteria.</Typography>
                            </View>
                        }
                    />
                )}
            </SafeAreaView>
        </Layout>
    );
}

const styles = StyleSheet.create({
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
    filterContainer: {
        marginBottom: verticalScale(20),
    },
    filterList: {
        paddingHorizontal: scale(25),
    },
    filterChip: {
        paddingHorizontal: scale(18),
        paddingVertical: verticalScale(10),
        borderRadius: scale(12),
        backgroundColor: theme.colors.gray[50],
        marginRight: scale(10),
        borderWidth: 1,
        borderColor: theme.colors.gray[100],
    },
    activeFilterChip: {
        backgroundColor: theme.colors.black,
        borderColor: theme.colors.black,
    },
    listContainer: {
        paddingHorizontal: scale(25),
        paddingBottom: verticalScale(100),
    },
    card: {
        marginBottom: verticalScale(20),
        padding: scale(20),
        borderRadius: scale(25),
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: verticalScale(15),
    },
    title: {
        letterSpacing: 1,
        fontSize: scale(18),
    },
    company: {
        marginTop: verticalScale(4),
        marginBottom: verticalScale(15),
    },
    infoRow: {
        flexDirection: 'row',
        gap: scale(15),
        marginBottom: verticalScale(20),
    },
    infoItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: scale(6),
        backgroundColor: 'rgba(0,0,0,0.03)',
        paddingHorizontal: scale(10),
        paddingVertical: verticalScale(6),
        borderRadius: scale(8),
    },
    infoText: {
        color: theme.colors.gray[700],
    },
    cardFooter: {
        borderTopWidth: 1,
        borderTopColor: theme.colors.gray[50],
        paddingTop: verticalScale(15),
    },
    applyBtn: {
        height: verticalScale(48),
        borderRadius: scale(12),
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    emptyContainer: {
        flex: 1,
        alignItems: 'center',
        marginTop: verticalScale(100),
    }
});
