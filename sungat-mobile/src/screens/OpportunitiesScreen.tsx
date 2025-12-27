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
                variant="elevated"
                style={styles.card}
                onPress={() => navigation.navigate('CastingCallDetail', { id: item.id })}
            >
                <View style={styles.cardHeader}>
                    <Badge
                        label={isUrgent ? "URGENT" : item.type.toUpperCase()}
                        variant={isUrgent ? "solid" : "glass"}
                        color={isUrgent ? theme.colors.recordRed : theme.colors.tvGreen}
                    />
                    <Typography variant="caption" color={theme.colors.gray[500]}>{item.deadline}</Typography>
                </View>

                <Typography variant="h2" bold style={styles.title} color={theme.colors.white}>{item.title}</Typography>
                <Typography variant="body" color={theme.colors.gray[400]} style={styles.company}>{item.productionCompany}</Typography>

                <View style={styles.infoRow}>
                    <View style={styles.infoItem}>
                        <Ionicons name="location-outline" size={scale(14)} color={theme.colors.tvGreen} />
                        <Typography variant="caption" bold style={styles.infoText} color={theme.colors.gray[300]}>{item.location.toUpperCase()}</Typography>
                    </View>
                    <View style={styles.infoItem}>
                        <Ionicons name="cash-outline" size={scale(14)} color={theme.colors.tvGreen} />
                        <Typography variant="caption" bold style={styles.infoText} color={theme.colors.gray[300]}>{item.compensation}</Typography>
                    </View>
                </View>

                <View style={styles.cardFooter}>
                    <Button
                        title="VIEW DETAILS"
                        variant="primary"
                        onPress={() => navigation.navigate('CastingCallDetail', { id: item.id })}
                        style={styles.applyBtn}
                        textStyle={{ fontWeight: 'bold', letterSpacing: 1 }}
                    />
                </View>
            </Card>
        );
    };

    return (
        <Layout style={styles.container}>
            <StatusBar barStyle="light-content" />
            <SafeAreaView style={{ flex: 1 }} edges={['top']}>
                <View style={styles.header}>
                    <View>
                        <Typography variant="h1" bold style={styles.headerTitle} color={theme.colors.white}>PROJECTS</Typography>
                        <Typography variant="caption" color={theme.colors.gray[500]} style={styles.headerSubtitle}>FIND YOUR NEXT BIG ROLE</Typography>
                    </View>
                    <TouchableOpacity style={styles.searchBtn}>
                        <Ionicons name="search-outline" size={scale(22)} color={theme.colors.white} />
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
                                    color={activeFilter === item ? theme.colors.void : theme.colors.gray[500]}
                                    style={styles.filterText}
                                >
                                    {item.toUpperCase()}
                                </Typography>
                            </TouchableOpacity>
                        ))}
                    </ScrollView>
                </View>

                {loading ? (
                    <View style={styles.loadingContainer}>
                        <ActivityIndicator size="large" color={theme.colors.tvGreen} />
                    </View>
                ) : (
                    <FlatList
                        data={filteredOpportunities}
                        renderItem={renderItem}
                        keyExtractor={(item) => item.id}
                        contentContainerStyle={styles.listContainer}
                        showsVerticalScrollIndicator={false}
                        refreshControl={
                            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={theme.colors.tvGreen} />
                        }
                        ListEmptyComponent={
                            <View style={styles.emptyContainer}>
                                <Ionicons name="briefcase-outline" size={scale(48)} color={theme.colors.gray[800]} />
                                <Typography variant="h3" color={theme.colors.gray[600]} style={{ marginTop: 20 }}>NO PROJECTS FOUND</Typography>
                                <Typography variant="body" color={theme.colors.gray[700]} style={{ marginTop: 8 }} align="center">
                                    Check back later for new casting calls.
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
    searchBtn: {
        width: scale(48),
        height: scale(48),
        borderRadius: theme.roundness.md,
        backgroundColor: 'rgba(255,255,255,0.05)',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.08)',
    },
    filterContainer: {
        marginBottom: verticalScale(20),
    },
    filterScroll: {
        flexGrow: 0,
    },
    filterList: {
        paddingHorizontal: scale(25),
    },
    filterChip: {
        paddingHorizontal: scale(20),
        paddingVertical: verticalScale(10),
        borderRadius: theme.roundness.md,
        backgroundColor: 'rgba(255,255,255,0.03)',
        marginRight: scale(10),
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.05)',
    },
    activeFilterChip: {
        backgroundColor: theme.colors.tvGreen,
        borderColor: theme.colors.tvGreen,
    },
    filterText: {
        fontSize: scale(10),
        letterSpacing: 1,
    },
    listContainer: {
        paddingHorizontal: scale(25),
        paddingBottom: verticalScale(100),
    },
    card: {
        marginBottom: verticalScale(15),
        padding: scale(20),
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: verticalScale(15),
    },
    title: {
        fontSize: scale(18),
        letterSpacing: -0.2,
    },
    company: {
        marginTop: verticalScale(4),
        marginBottom: verticalScale(15),
    },
    infoRow: {
        flexDirection: 'row',
        gap: scale(12),
        marginBottom: verticalScale(20),
    },
    infoItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: scale(6),
        backgroundColor: 'rgba(255,255,255,0.03)',
        paddingHorizontal: scale(10),
        paddingVertical: verticalScale(6),
        borderRadius: scale(8),
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.03)',
    },
    infoText: {
        fontSize: scale(11),
    },
    cardFooter: {
        borderTopWidth: 1,
        borderTopColor: 'rgba(255,255,255,0.05)',
        paddingTop: verticalScale(15),
    },
    applyBtn: {
        height: verticalScale(45),
        borderRadius: theme.roundness.md,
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
    }
});
