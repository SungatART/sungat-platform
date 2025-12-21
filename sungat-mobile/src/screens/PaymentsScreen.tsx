import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, FlatList, ActivityIndicator, RefreshControl } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { theme } from '../theme';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList, Wallet, Transaction } from '../types';
import { scale, verticalScale } from '../utils/responsive';
import { Typography, Card } from '../components';
import { paymentService } from '../services/paymentService';

type Props = NativeStackScreenProps<RootStackParamList, 'Payments'>;

export default function PaymentsScreen({ navigation }: Props) {
    const [wallet, setWallet] = useState<Wallet | null>(null);
    const [transactions, setTransactions] = useState<Transaction[]>([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);

    const fetchData = async () => {
        const w = await paymentService.getWallet();
        const t = await paymentService.getTransactions();
        setWallet(w);
        setTransactions(t);
        setLoading(false);
        setRefreshing(false);
    };

    useEffect(() => {
        fetchData();
    }, []);

    const onRefresh = () => {
        setRefreshing(true);
        fetchData();
    };

    const renderTransaction = ({ item }: { item: Transaction }) => (
        <View style={styles.transactionItem}>
            <View style={styles.transIconWrap}>
                <Ionicons
                    name={item.type === 'payout' || item.type === 'deposit' ? 'arrow-down-circle' : 'arrow-up-circle'}
                    size={scale(24)}
                    color={item.type === 'payout' || item.type === 'deposit' ? theme.colors.accent.greenText : theme.colors.accent.redText}
                />
            </View>
            <View style={styles.transDetails}>
                <Typography variant="body" bold>{item.description}</Typography>
                <Typography variant="caption" color={theme.colors.gray[400]}>
                    {new Date(item.created_at).toLocaleDateString()} • {item.method.toUpperCase()}
                </Typography>
            </View>
            <View style={styles.transAmount}>
                <Typography
                    variant="body"
                    bold
                    color={item.type === 'payout' || item.type === 'deposit' ? theme.colors.accent.greenText : theme.colors.black}
                >
                    {item.type === 'payout' || item.type === 'deposit' ? '+' : '-'} PKR {item.amount.toLocaleString()}
                </Typography>
                <Typography variant="caption" style={[styles.statusTag, { color: item.status === 'completed' ? theme.colors.accent.greenText : theme.colors.primary }]}>
                    {item.status.toUpperCase()}
                </Typography>
            </View>
        </View>
    );

    if (loading) {
        return (
            <View style={styles.centered}>
                <ActivityIndicator size="large" color={theme.colors.primary} />
            </View>
        );
    }

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <View style={styles.header}>
                <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
                    <Ionicons name="chevron-back" size={scale(24)} color={theme.colors.black} />
                </TouchableOpacity>
                <Typography variant="h3">My Wallet</Typography>
                <View style={{ width: scale(40) }} />
            </View>

            <ScrollView
                contentContainerStyle={styles.scrollContent}
                refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={theme.colors.primary} />}
            >
                <Card style={styles.balanceCard}>
                    <Typography variant="caption" color={theme.colors.gray[400]} style={{ letterSpacing: 1 }}>TOTAL BALANCE</Typography>
                    <Typography variant="h1" style={styles.balanceAmount}>
                        PKR {wallet?.balance.toLocaleString() || '0'}
                    </Typography>
                    <View style={styles.walletMeta}>
                        <View style={styles.metaBadge}>
                            <Ionicons name="shield-checkmark" size={14} color={theme.colors.accent.greenText} />
                            <Typography variant="caption" style={{ color: theme.colors.accent.greenText, marginLeft: 4 }}>SECURED BY SUNGAT</Typography>
                        </View>
                    </View>
                </Card>

                <View style={styles.actionGrid}>
                    <TouchableOpacity style={styles.actionBtn} onPress={() => navigation.navigate('Withdraw', { method: 'easypaisa' })}>
                        <View style={[styles.actionIcon, { backgroundColor: '#3bb54a20' }]}>
                            <Ionicons name="wallet-outline" size={24} color="#3bb54a" />
                        </View>
                        <Typography variant="caption" bold>EasyPaisa</Typography>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.actionBtn} onPress={() => navigation.navigate('Withdraw', { method: 'jazzcash' })}>
                        <View style={[styles.actionIcon, { backgroundColor: '#ed1c2420' }]}>
                            <Ionicons name="phone-portrait-outline" size={24} color="#ed1c24" />
                        </View>
                        <Typography variant="caption" bold>JazzCash</Typography>
                    </TouchableOpacity>
                </View>

                <View style={styles.historySection}>
                    <Typography variant="label" bold style={styles.sectionTitle}>TRANSACTION HISTORY</Typography>
                    <FlatList
                        data={transactions}
                        renderItem={renderTransaction}
                        keyExtractor={item => item.id}
                        scrollEnabled={false}
                        ListEmptyComponent={<Typography variant="caption" style={{ textAlign: 'center', marginTop: 20 }}>No transactions yet.</Typography>}
                    />
                </View>
            </ScrollView>
        </SafeAreaView>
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
    },
    backBtn: {
        padding: scale(5),
    },
    scrollContent: {
        padding: scale(20),
    },
    balanceCard: {
        padding: scale(25),
        backgroundColor: theme.colors.black,
        alignItems: 'center',
        borderRadius: scale(25),
    },
    balanceAmount: {
        color: theme.colors.white,
        fontSize: scale(32),
        marginVertical: verticalScale(10),
    },
    walletMeta: {
        flexDirection: 'row',
        marginTop: verticalScale(5),
    },
    metaBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#3bb54a20',
        paddingHorizontal: scale(10),
        paddingVertical: verticalScale(4),
        borderRadius: scale(20),
    },
    actionGrid: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginTop: verticalScale(25),
    },
    actionBtn: {
        alignItems: 'center',
        width: '40%',
    },
    actionIcon: {
        width: scale(50),
        height: scale(50),
        borderRadius: scale(25),
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: verticalScale(10),
    },
    historySection: {
        marginTop: verticalScale(40),
    },
    sectionTitle: {
        marginBottom: verticalScale(20),
        letterSpacing: 1,
        color: theme.colors.gray[400],
    },
    transactionItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: verticalScale(15),
        borderBottomWidth: 1,
        borderBottomColor: theme.colors.gray[50],
    },
    transIconWrap: {
        width: scale(44),
        height: scale(44),
        borderRadius: scale(22),
        backgroundColor: theme.colors.gray[50],
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: scale(15),
    },
    transDetails: {
        flex: 1,
    },
    transAmount: {
        alignItems: 'flex-end',
    },
    statusTag: {
        fontSize: scale(10),
        marginTop: 2,
    },
    centered: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    }
});
