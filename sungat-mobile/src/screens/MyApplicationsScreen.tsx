import React, { useState, useEffect, useCallback } from 'react';
import { View, StyleSheet, FlatList, TouchableOpacity, RefreshControl, ActivityIndicator, StatusBar } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { theme } from '../theme';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList, Application } from '../types';
import { scale, verticalScale } from '../utils/responsive';
import { Typography, Card, Layout, Badge, Button } from '../components';
import { opportunityService } from '../services/opportunityService';

type Props = NativeStackScreenProps<RootStackParamList, 'MyApplications'>;

export default function MyApplicationsScreen({ navigation }: Props) {
    const [applications, setApplications] = useState<Application[]>([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);

    const fetchApplications = useCallback(async () => {
        try {
            const data = await opportunityService.getMyApplications();
            setApplications(data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    }, []);

    useEffect(() => {
        fetchApplications();
    }, [fetchApplications]);

    const onRefresh = () => {
        setRefreshing(true);
        fetchApplications();
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'pending': return theme.colors.accent.blue;
            case 'reviewed': return theme.colors.accent.purple;
            case 'shortlisted': return theme.colors.brand.gold;
            case 'rejected': return theme.colors.accent.red;
            case 'hired': return theme.colors.accent.green;
            default: return theme.colors.gray[400];
        }
    };

    const renderItem = ({ item }: { item: Application }) => (
        <Card
            variant="glass"
            style={styles.card}
            onPress={() => navigation.navigate('CastingCallDetail', { id: item.casting_call_id })}
        >
            <View style={styles.cardHeader}>
                <View style={styles.titleSection}>
                    <Typography variant="h3" bold style={styles.cardTitle}>{item.casting_call_title?.toUpperCase() || 'UNTITLED PROJECT'}</Typography>
                    <Typography variant="caption" color={theme.colors.gray[500]} style={styles.productionLabel}>{item.production_company?.toUpperCase() || 'UNKNOWN PRODUCTION'}</Typography>
                </View>
                <Badge
                    label={item.status.toUpperCase()}
                    color={getStatusColor(item.status)}
                    variant="soft"
                />
            </View>
            <View style={styles.cardFooter}>
                <View style={styles.footerItem}>
                    <Ionicons name="calendar-outline" size={scale(14)} color={theme.colors.brand.gold} />
                    <Typography variant="caption" bold style={{ marginLeft: scale(5) }}>
                        APPLIED {new Date(item.created_at).toLocaleDateString().toUpperCase()}
                    </Typography>
                </View>
                <TouchableOpacity style={styles.detailLink}>
                    <Typography variant="label" bold color={theme.colors.gray[400]}>DETAILS</Typography>
                    <Ionicons name="chevron-forward" size={scale(14)} color={theme.colors.gray[300]} />
                </TouchableOpacity>
            </View>
        </Card>
    );

    return (
        <Layout>
            <StatusBar barStyle="dark-content" />
            <SafeAreaView style={styles.container} edges={['top']}>
                <View style={styles.header}>
                    <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
                        <Ionicons name="close" size={scale(24)} color={theme.colors.black} />
                    </TouchableOpacity>
                    <View>
                        <Typography variant="h1" bold style={styles.headerTitle}>APPLICATIONS</Typography>
                        <Typography variant="caption" color={theme.colors.gray[400]}>TRACK YOUR PROJECT JOURNEY</Typography>
                    </View>
                    <View style={{ width: scale(40) }} />
                </View>

                {loading ? (
                    <View style={styles.loadingContainer}>
                        <ActivityIndicator size="large" color={theme.colors.brand.gold} />
                    </View>
                ) : (
                    <FlatList
                        data={applications}
                        renderItem={renderItem}
                        keyExtractor={(item) => item.id}
                        contentContainerStyle={styles.listContainer}
                        showsVerticalScrollIndicator={false}
                        refreshControl={
                            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={theme.colors.brand.gold} />
                        }
                        ListEmptyComponent={
                            <View style={styles.emptyContainer}>
                                <Ionicons name="documents-outline" size={scale(60)} color={theme.colors.gray[100]} />
                                <Typography variant="h3" bold color={theme.colors.gray[400]} style={{ marginTop: 20 }}>NO APPLICATIONS YET</Typography>
                                <Typography variant="body" color={theme.colors.gray[400]} align="center" style={{ marginTop: 10 }}>
                                    Your professional journey starts with your first application.
                                </Typography>
                                <Button
                                    title="BROWSE OPPORTUNITIES"
                                    onPress={() => navigation.navigate('MainTabs', { screen: 'Opportunities' })}
                                    style={{ marginTop: 30, width: '100%' }}
                                    variant="secondary"
                                />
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
        alignItems: 'center',
        paddingHorizontal: scale(25),
        paddingVertical: verticalScale(20),
        gap: scale(15),
    },
    backBtn: {
        width: scale(44),
        height: scale(44),
        borderRadius: theme.roundness.none,
        backgroundColor: theme.colors.gray[50],
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: theme.colors.black,
    },
    headerTitle: {
        letterSpacing: 2,
    },
    listContainer: {
        paddingHorizontal: scale(25),
        paddingTop: verticalScale(10),
        paddingBottom: verticalScale(100),
    },
    card: {
        marginBottom: verticalScale(15),
        padding: scale(20),
        borderRadius: theme.roundness.none,
        borderWidth: 2,
        borderColor: 'rgba(255,255,255,0.15)',
        ...theme.elevation.sm,
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: verticalScale(15),
    },
    titleSection: {
        flex: 1,
        paddingRight: scale(10),
    },
    cardTitle: {
        letterSpacing: 0.5,
    },
    productionLabel: {
        marginTop: verticalScale(4),
        letterSpacing: 1,
    },
    cardFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingTop: verticalScale(15),
        borderTopWidth: 1,
        borderTopColor: theme.colors.gray[50],
    },
    footerItem: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    detailLink: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: scale(4),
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
        paddingHorizontal: scale(25),
        marginTop: verticalScale(80),
    },
});
