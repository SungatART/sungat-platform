import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, ActivityIndicator, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { theme } from '../theme';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList, Contract } from '../types';
import { scale, verticalScale } from '../utils/responsive';
import { Typography, Button } from '../components';
import { contractService } from '../services/contractService';
import { supabase } from '../config/supabase';

type Props = NativeStackScreenProps<RootStackParamList, 'ContractDetail'>;

export default function ContractDetailScreen({ route, navigation }: Props) {
    const { id } = route.params;
    const [contract, setContract] = useState<Contract | null>(null);
    const [loading, setLoading] = useState(true);
    const [isSigning, setIsSigning] = useState(false);
    const [currentUserId, setCurrentUserId] = useState<string | null>(null);

    useEffect(() => {
        const fetchDetails = async () => {
            const { data: { user } } = await supabase.auth.getUser();
            setCurrentUserId(user?.id || null);

            const data = await contractService.getContractById(id);
            setContract(data);
            setLoading(false);
        };
        fetchDetails();
    }, [id]);

    const handleSign = async () => {
        Alert.alert(
            "Confirm Signature",
            "By clicking 'Sign', you agree to the terms and conditions outlined in this contract.",
            [
                { text: "Cancel", style: "cancel" },
                {
                    text: "Sign",
                    onPress: async () => {
                        setIsSigning(true);
                        const success = await contractService.signContract(id);
                        if (success) {
                            Alert.alert("Success", "Contract signed successfully!");
                            // Re-fetch to update UI
                            const updatedData = await contractService.getContractById(id);
                            setContract(updatedData);
                        } else {
                            Alert.alert("Error", "Failed to sign contract. Please try again.");
                        }
                        setIsSigning(false);
                    }
                }
            ]
        );
    };

    if (loading) {
        return (
            <View style={styles.centered}>
                <ActivityIndicator size="large" color={theme.colors.primary} />
            </View>
        );
    }

    if (!contract) {
        return (
            <View style={styles.centered}>
                <Typography variant="body">Contract not found.</Typography>
            </View>
        );
    }

    const isTalent = contract.talent_id === currentUserId;
    const isProducer = contract.producer_id === currentUserId;
    const userSigned = (isTalent && contract.talent_signed_at) || (isProducer && contract.producer_signed_at);

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <View style={styles.header}>
                <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
                    <Ionicons name="close" size={scale(24)} color={theme.colors.black} />
                </TouchableOpacity>
                <Typography variant="h3">Contract View</Typography>
                <View style={{ width: scale(40) }} />
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                <View style={styles.contentCard}>
                    <Typography variant="h3" style={styles.title}>{contract.title}</Typography>

                    <View style={styles.metaBox}>
                        <View style={styles.metaRow}>
                            <Typography variant="caption" color={theme.colors.gray[500]}>ID:</Typography>
                            <Typography variant="caption" bold>{contract.id.slice(0, 8).toUpperCase()}</Typography>
                        </View>
                        <View style={styles.metaRow}>
                            <Typography variant="caption" color={theme.colors.gray[500]}>Status:</Typography>
                            <Typography variant="caption" bold color={theme.colors.primary}>{contract.status.toUpperCase()}</Typography>
                        </View>
                    </View>

                    <View style={styles.bodyWrap}>
                        <Typography variant="body" style={styles.contractText}>
                            {contract.content}
                        </Typography>
                    </View>

                    <View style={styles.signatureSection}>
                        <Typography variant="label" bold style={styles.sectionTitle}>SIGNATURE STATUS</Typography>

                        <View style={styles.sigRow}>
                            <View>
                                <Typography variant="caption" color={theme.colors.gray[500]}>PRODUCER</Typography>
                                <Typography variant="body" bold>{contract.producer_name}</Typography>
                            </View>
                            {contract.producer_signed_at ? (
                                <View style={styles.signedBadge}>
                                    <Ionicons name="checkmark-circle" size={16} color={theme.colors.accent.greenText} />
                                    <Typography variant="caption" style={{ color: theme.colors.accent.greenText, marginLeft: 4 }}>SIGNED</Typography>
                                </View>
                            ) : (
                                <Typography variant="caption" color={theme.colors.gray[400]}>PENDING</Typography>
                            )}
                        </View>

                        <View style={styles.sigRow}>
                            <View>
                                <Typography variant="caption" color={theme.colors.gray[500]}>TALENT</Typography>
                                <Typography variant="body" bold>{contract.talent_name}</Typography>
                            </View>
                            {contract.talent_signed_at ? (
                                <View style={styles.signedBadge}>
                                    <Ionicons name="checkmark-circle" size={16} color={theme.colors.accent.greenText} />
                                    <Typography variant="caption" style={{ color: theme.colors.accent.greenText, marginLeft: 4 }}>SIGNED</Typography>
                                </View>
                            ) : (
                                <Typography variant="caption" color={theme.colors.gray[400]}>PENDING</Typography>
                            )}
                        </View>
                    </View>
                </View>
            </ScrollView>

            <View style={styles.footer}>
                {!userSigned && contract.status !== 'cancelled' ? (
                    <Button
                        title={isSigning ? "SIGNING..." : "SIGN CONTRACT"}
                        onPress={handleSign}
                        loading={isSigning}
                    />
                ) : (
                    <View style={styles.signedConfirmed}>
                        <Ionicons name="checkmark-done-circle" size={scale(24)} color={theme.colors.accent.greenText} />
                        <Typography variant="body" bold color={theme.colors.accent.greenText} style={{ marginLeft: scale(10) }}>
                            {userSigned ? "YOU HAVE SIGNED THIS AGREEMENT" : "AGREEMENT FINALIZED"}
                        </Typography>
                    </View>
                )}
            </View>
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
    scrollContent: {
        padding: scale(20),
        paddingBottom: verticalScale(120),
    },
    contentCard: {
        backgroundColor: theme.colors.white,
    },
    title: {
        marginBottom: verticalScale(15),
    },
    metaBox: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        backgroundColor: theme.colors.gray[50],
        padding: scale(15),
        borderRadius: theme.roundness.none,
        borderWidth: 2,
        borderColor: 'rgba(0,0,0,0.1)',
        marginBottom: verticalScale(25),
    },
    metaRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    bodyWrap: {
        marginTop: verticalScale(10),
    },
    contractText: {
        lineHeight: scale(24),
        color: theme.colors.gray[800],
    },
    signatureSection: {
        marginTop: verticalScale(40),
        paddingTop: verticalScale(30),
        borderTopWidth: 1,
        borderTopColor: theme.colors.gray[100],
    },
    sectionTitle: {
        marginBottom: verticalScale(20),
        letterSpacing: 1,
    },
    sigRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: verticalScale(20),
        padding: scale(15),
        backgroundColor: theme.colors.gray[50],
        borderRadius: theme.roundness.none,
        borderWidth: 2,
        borderColor: 'rgba(0,0,0,0.05)',
    },
    signedBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: theme.colors.accent.greenText + '15',
        paddingHorizontal: scale(10),
        paddingVertical: verticalScale(4),
        borderRadius: theme.roundness.none,
        borderWidth: 1,
        borderColor: theme.colors.accent.greenText + '30',
    },
    footer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: theme.colors.white,
        padding: scale(25),
        borderTopWidth: 1,
        borderTopColor: theme.colors.gray[100],
    },
    signedConfirmed: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: verticalScale(10),
    },
    centered: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    }
});
