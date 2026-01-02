import React, { useState, useEffect, useCallback } from 'react';
import { View, StyleSheet, FlatList, TouchableOpacity, RefreshControl, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { theme } from '../theme';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList, Contract } from '../types';
import { scale, verticalScale } from '../utils/responsive';
import { Typography, Card, Layout } from '../components';
import { contractService } from '../services/contractService';

type Props = NativeStackScreenProps<RootStackParamList, 'Contracts'>;

export default function ContractsScreen({ navigation }: Props) {
    const [contracts, setContracts] = useState<Contract[]>([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);

    const loadContracts = useCallback(async () => {
        try {
            const data = await contractService.getMyContracts();
            setContracts(data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    }, []);

    useEffect(() => {
        loadContracts();
    }, [loadContracts]);

    const onRefresh = () => {
        setRefreshing(true);
        loadContracts();
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'signed': return theme.colors.accent.greenText;
            case 'sent': return theme.colors.primary;
            case 'cancelled': return theme.colors.accent.redText;
            default: return theme.colors.gray[500];
        }
    };

    const renderContractItem = ({ item }: { item: Contract }) => (
        <TouchableOpacity
            onPress={() => navigation.navigate('ContractDetail', { id: item.id })}
            activeOpacity={0.7}
        >
            <Card style={styles.contractCard}>
                <View style={styles.cardHeader}>
                    <View style={styles.iconCircle}>
                        <Ionicons name="document-text" size={scale(20)} color={theme.colors.primary} />
                    </View>
                    <View style={[styles.statusBadge, { backgroundColor: getStatusColor(item.status) + '15' }]}>
                        <Typography variant="caption" bold style={{ color: getStatusColor(item.status) }}>
                            {item.status.toUpperCase()}
                        </Typography>
                    </View>
                </View>

                <Typography variant="h3" style={styles.title}>{item.title}</Typography>

                <View style={styles.detailsRow}>
                    <Typography variant="caption" color={theme.colors.gray[500]}>
                        With: {item.producer_name || item.talent_name}
                    </Typography>
                    <Typography variant="caption" color={theme.colors.gray[400]}>
                        {new Date(item.updated_at).toLocaleDateString()}
                    </Typography>
                </View>

                {item.amount && (
                    <View style={styles.amountWrap}>
                        <Typography variant="body" bold color={theme.colors.black}>
                            {item.currency} {item.amount.toLocaleString()}
                        </Typography>
                    </View>
                )}
            </Card>
        </TouchableOpacity>
    );

    return (
        <Layout>
            <SafeAreaView style={styles.container} edges={['top']}>
                <View style={styles.header}>
                    <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
                        <Ionicons name="close" size={scale(24)} color={theme.colors.black} />
                    </TouchableOpacity>
                    <Typography variant="h3">My Contracts</Typography>
                    <View style={{ width: scale(40) }} />
                </View>

                {loading ? (
                    <View style={styles.centered}>
                        <ActivityIndicator size="large" color={theme.colors.primary} />
                    </View>
                ) : (
                    <FlatList
                        data={contracts}
                        renderItem={renderContractItem}
                        keyExtractor={item => item.id}
                        contentContainerStyle={styles.listContent}
                        refreshControl={
                            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={theme.colors.primary} />
                        }
                        ListEmptyComponent={
                            <View style={styles.emptyContainer}>
                                <Ionicons name="document-outline" size={scale(60)} color={theme.colors.gray[200]} />
                                <Typography variant="body" color={theme.colors.gray[400]} style={{ marginTop: verticalScale(20) }}>
                                    No contracts found.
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
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: scale(20),
        paddingVertical: verticalScale(15),
        borderBottomWidth: 1,
        borderBottomColor: theme.colors.gray[100],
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
    listContent: {
        padding: scale(20),
        paddingBottom: verticalScale(40),
    },
    contractCard: {
        padding: scale(20),
        marginBottom: verticalScale(15),
        borderRadius: theme.roundness.none,
        borderWidth: 2,
        borderColor: 'rgba(0,0,0,0.1)',
        ...theme.elevation.sm,
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: verticalScale(12),
    },
    iconCircle: {
        width: scale(36),
        height: scale(36),
        borderRadius: theme.roundness.none,
        backgroundColor: theme.colors.gray[50],
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: theme.colors.gray[200],
    },
    statusBadge: {
        paddingHorizontal: scale(10),
        paddingVertical: verticalScale(4),
        borderRadius: theme.roundness.none,
        borderWidth: 1,
        borderColor: 'rgba(0,0,0,0.1)',
    },
    title: {
        marginBottom: verticalScale(8),
    },
    detailsRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    amountWrap: {
        marginTop: verticalScale(15),
        paddingTop: verticalScale(15),
        borderTopWidth: 1,
        borderTopColor: theme.colors.gray[50],
    },
    centered: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    emptyContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: verticalScale(100),
    }
});
