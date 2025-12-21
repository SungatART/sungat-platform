import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, Alert, KeyboardAvoidingView, Platform, ScrollView, StatusBar } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { theme } from '../theme';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { scale, verticalScale } from '../utils/responsive';
import { Typography, Input, Button, Layout } from '../components';
import { paymentService } from '../services/paymentService';
import { LinearGradient } from 'expo-linear-gradient';

type Props = NativeStackScreenProps<RootStackParamList, 'Withdraw'>;

export default function WithdrawScreen({ route, navigation }: Props) {
    const { method } = route.params;
    const [amount, setAmount] = useState('');
    const [phone, setPhone] = useState('');
    const [loading, setLoading] = useState(false);

    const handleWithdraw = async () => {
        const numAmount = parseFloat(amount);
        if (!numAmount || numAmount <= 0) {
            Alert.alert("Invalid Amount", "Please enter a valid amount to withdraw.");
            return;
        }

        if (phone.length < 10) {
            Alert.alert("Invalid Phone", "Please enter a valid Pakistani mobile number.");
            return;
        }

        setLoading(true);
        const success = await paymentService.requestWithdrawal(numAmount, method, phone);
        setLoading(false);

        if (success) {
            Alert.alert(
                "Request Submitted",
                `Your withdrawal request of PKR ${numAmount.toLocaleString()} via ${method === 'easypaisa' ? 'EasyPaisa' : 'JazzCash'} has been received. Transfers usually take 2-4 hours.`,
                [{ text: "OK", onPress: () => navigation.goBack() }]
            );
        } else {
            Alert.alert("Error", "Failed to submit withdrawal request. Please try again.");
        }
    };

    return (
        <Layout>
            <StatusBar barStyle="dark-content" />
            <SafeAreaView style={styles.container} edges={['top']}>
                <KeyboardAvoidingView
                    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                    style={{ flex: 1 }}
                >
                    <View style={styles.header}>
                        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
                            <Ionicons name="close" size={scale(24)} color={theme.colors.black} />
                        </TouchableOpacity>
                        <View>
                            <Typography variant="h3" bold>TRANSFER FUNDS</Typography>
                            <Typography variant="caption" color={theme.colors.gray[400]}>TO {method.toUpperCase()}</Typography>
                        </View>
                        <View style={{ width: scale(40) }} />
                    </View>

                    <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                        <View style={styles.methodIconBox}>
                            <LinearGradient
                                colors={[method === 'easypaisa' ? '#3bb54a20' : '#ed1c2420', 'transparent']}
                                style={styles.methodGradient}
                            >
                                <Ionicons
                                    name={method === 'easypaisa' ? 'wallet' : 'phone-portrait'}
                                    size={scale(48)}
                                    color={method === 'easypaisa' ? '#3bb54a' : '#ed1c24'}
                                />
                            </LinearGradient>
                            <Typography variant="body" bold style={{ marginTop: 20 }}>
                                {method === 'easypaisa' ? 'EasyPaisa' : 'JazzCash'} Wallet
                            </Typography>
                            <Typography variant="caption" color={theme.colors.gray[400]}>Instant Verification Enabled</Typography>
                        </View>

                        <View style={styles.form}>
                            <View style={styles.inputGroup}>
                                <Typography variant="label" bold color={theme.colors.gray[400]}>AMOUNT (PKR)</Typography>
                                <Input
                                    value={amount}
                                    onChangeText={setAmount}
                                    placeholder="e.g. 5000"
                                    keyboardType="numeric"
                                    style={styles.input}
                                />
                            </View>

                            <View style={[styles.inputGroup, { marginTop: 25 }]}>
                                <Typography variant="label" bold color={theme.colors.gray[400]}>MOBILE NUMBER</Typography>
                                <Input
                                    value={phone}
                                    onChangeText={setPhone}
                                    placeholder="03XX-XXXXXXX"
                                    keyboardType="phone-pad"
                                    style={styles.input}
                                />
                                <Typography variant="caption" color={theme.colors.gray[400]} style={styles.infoText}>
                                    Double-check the digits. Payments sent to the wrong number cannot be reversed.
                                </Typography>
                            </View>

                            <View style={styles.warningBox}>
                                <Ionicons name="information-circle" size={scale(20)} color={theme.colors.brand.gold} />
                                <Typography variant="caption" color={theme.colors.gray[600]} style={{ flex: 1 }}>
                                    Standard processing time is 2-4 hours. Withdrawals are processed 24/7.
                                </Typography>
                            </View>
                        </View>
                    </ScrollView>

                    <View style={styles.footer}>
                        <Button
                            title={loading ? "SUBMITTING..." : "CONFIRM TRANSFER"}
                            onPress={handleWithdraw}
                            loading={loading}
                            disabled={loading || !amount || !phone}
                            style={styles.transferBtn}
                        />
                    </View>
                </KeyboardAvoidingView>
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
        borderRadius: scale(22),
        backgroundColor: theme.colors.gray[50],
        justifyContent: 'center',
        alignItems: 'center',
    },
    scrollContent: {
        padding: scale(25),
    },
    methodIconBox: {
        alignItems: 'center',
        marginBottom: verticalScale(40),
    },
    methodGradient: {
        width: scale(110),
        height: scale(110),
        borderRadius: scale(40),
        justifyContent: 'center',
        alignItems: 'center',
    },
    form: {
        width: '100%',
    },
    inputGroup: {
        gap: verticalScale(10),
    },
    input: {
        height: verticalScale(60),
        backgroundColor: theme.colors.gray[50],
        borderColor: theme.colors.gray[100],
        borderRadius: scale(15),
    },
    infoText: {
        marginTop: verticalScale(8),
    },
    warningBox: {
        flexDirection: 'row',
        backgroundColor: 'rgba(212, 175, 55, 0.05)',
        padding: scale(15),
        borderRadius: scale(15),
        marginTop: verticalScale(30),
        gap: scale(12),
        alignItems: 'center',
    },
    footer: {
        padding: scale(25),
        paddingBottom: verticalScale(40),
    },
    transferBtn: {
        height: verticalScale(60),
        borderRadius: scale(15),
    },
});
