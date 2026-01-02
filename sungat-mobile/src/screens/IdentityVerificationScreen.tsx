import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, Image, Alert, StatusBar } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { theme } from '../theme';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { scale, verticalScale } from '../utils/responsive';
import { Typography, Button, Input, Layout } from '../components';
import { supabase } from '../config/supabase';
import * as ImagePicker from 'expo-image-picker';
import { uploadService } from '../services/uploadService';
import { LinearGradient } from 'expo-linear-gradient';

type Props = NativeStackScreenProps<RootStackParamList, 'IdentityVerification'>;

export default function IdentityVerificationScreen({ navigation }: Props) {
    const [cnic, setCnic] = useState('');
    const [frontImage, setFrontImage] = useState<string | null>(null);
    const [frontBase64, setFrontBase64] = useState<string | null>(null);
    const [backImage, setBackImage] = useState<string | null>(null);
    const [backBase64, setBackBase64] = useState<string | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleCnicChange = (text: string) => {
        const cleaned = text.replace(/[^0-9]/g, '');
        let formatted = cleaned;
        if (cleaned.length > 5 && cleaned.length <= 12) {
            formatted = `${cleaned.slice(0, 5)}-${cleaned.slice(5)}`;
        } else if (cleaned.length > 12) {
            formatted = `${cleaned.slice(0, 5)}-${cleaned.slice(5, 12)}-${cleaned.slice(12, 13)}`;
        }

        if (formatted.length <= 15) {
            setCnic(formatted);
        }
    };

    const pickImage = async (type: 'front' | 'back') => {
        const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (permissionResult.granted === false) {
            Alert.alert("Permission Required", "You need to allow access to your photos to upload your ID.");
            return;
        }

        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            quality: 0.6,
            base64: true,
        });

        if (!result.canceled && result.assets && result.assets[0]) {
            const asset = result.assets[0];
            if (type === 'front') {
                setFrontImage(asset.uri);
                setFrontBase64(asset.base64 || null);
            } else {
                setBackImage(asset.uri);
                setBackBase64(asset.base64 || null);
            }
        }
    };

    const handleSubmit = async () => {
        if (cnic.length < 15) {
            Alert.alert("Invalid ID", "Please enter a complete 13-digit CNIC (XXXXX-XXXXXXX-X)");
            return;
        }

        if (!frontImage || !backImage) {
            Alert.alert("Missing Documents", "Please upload both the front and back of your CNIC.");
            return;
        }

        setIsSubmitting(true);
        try {
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) {
                Alert.alert("Error", "User not found. Please log in again.");
                return;
            }

            let frontUrl = '';
            let backUrl = '';

            if (frontBase64) {
                const frontPath = uploadService.generateFilePath(user.id, 'verifications', 'front.jpg');
                frontUrl = await uploadService.uploadImage('portfolio', frontPath, frontBase64);
            }

            if (backBase64) {
                const backPath = uploadService.generateFilePath(user.id, 'verifications', 'back.jpg');
                backUrl = await uploadService.uploadImage('portfolio', backPath, backBase64);
            }

            const { error } = await supabase.from('verifications').insert({
                user_id: user.id,
                cnic: cnic,
                front_image_url: frontUrl,
                back_image_url: backUrl,
                status: 'pending'
            });

            if (error) {
                Alert.alert("Error", "Failed to submit verification: " + error.message);
                return;
            }

            await supabase.from('talent_profiles')
                .update({ verification_status: 'pending' })
                .eq('user_id', user.id);

            Alert.alert(
                "Submission Successful",
                "Your identity verification request has been received. Our team will review it within 24-48 hours.",
                [{ text: "OK", onPress: () => navigation.goBack() }]
            );

        } catch (error) {
            console.error(error);
            Alert.alert("Error", "An unexpected error occurred. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <Layout>
            <StatusBar barStyle="dark-content" />
            <SafeAreaView style={styles.container} edges={['top']}>
                <View style={styles.header}>
                    <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
                        <Ionicons name="close" size={scale(24)} color={theme.colors.black} />
                    </TouchableOpacity>
                    <View>
                        <Typography variant="h3" bold>VERIFICATION</Typography>
                        <Typography variant="caption" color={theme.colors.gray[400]}>BUREAU OF TRUST</Typography>
                    </View>
                    <View style={{ width: scale(40) }} />
                </View>

                <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                    <View style={styles.infoSection}>
                        <LinearGradient colors={['#3bb54a15', 'transparent']} style={styles.shieldGradient}>
                            <Ionicons name="shield-checkmark" size={scale(48)} color={theme.colors.accent.greenText} />
                        </LinearGradient>
                        <Typography variant="h2" bold style={styles.sectionTitle}>
                            SECURE YOUR STUDIO
                        </Typography>
                        <Typography variant="body" color={theme.colors.gray[500]} style={styles.description}>
                            Identity verification is required for all professional talent. This builds trust with producers and protects your earnings.
                        </Typography>
                    </View>

                    <View style={styles.form}>
                        <View style={styles.inputGroup}>
                            <Typography variant="label" bold color={theme.colors.gray[400]}>GOVERNMENT ID (CNIC)</Typography>
                            <Input
                                value={cnic}
                                onChangeText={handleCnicChange}
                                placeholder="XXXXX-XXXXXXX-X"
                                keyboardType="numeric"
                                maxLength={15}
                                style={styles.input}
                            />
                        </View>

                        <Typography variant="label" bold color={theme.colors.gray[400]} style={{ marginTop: verticalScale(30), marginBottom: verticalScale(10) }}>DOCUMENT UPLOADS</Typography>

                        <View style={styles.uploadRow}>
                            <TouchableOpacity
                                style={[styles.uploadBox, frontImage && styles.uploadBoxActive]}
                                onPress={() => pickImage('front')}
                            >
                                {frontImage ? (
                                    <View style={{ width: '100%', height: '100%' }}>
                                        <Image source={{ uri: frontImage }} style={styles.previewImage} />
                                        <View style={styles.imageBadge}>
                                            <Typography variant="label" color={theme.colors.white} bold>FRONT</Typography>
                                        </View>
                                    </View>
                                ) : (
                                    <View style={styles.uploadPlaceholder}>
                                        <Ionicons name="camera-outline" size={scale(30)} color={theme.colors.gray[300]} />
                                        <Typography variant="label" color={theme.colors.gray[400]}>FRONT VIEW</Typography>
                                    </View>
                                )}
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={[styles.uploadBox, backImage && styles.uploadBoxActive]}
                                onPress={() => pickImage('back')}
                            >
                                {backImage ? (
                                    <View style={{ width: '100%', height: '100%' }}>
                                        <Image source={{ uri: backImage }} style={styles.previewImage} />
                                        <View style={styles.imageBadge}>
                                            <Typography variant="label" color={theme.colors.white} bold>BACK</Typography>
                                        </View>
                                    </View>
                                ) : (
                                    <View style={styles.uploadPlaceholder}>
                                        <Ionicons name="camera-outline" size={scale(30)} color={theme.colors.gray[300]} />
                                        <Typography variant="label" color={theme.colors.gray[400]}>BACK VIEW</Typography>
                                    </View>
                                )}
                            </TouchableOpacity>
                        </View>

                        <View style={styles.securityBox}>
                            <Ionicons name="lock-closed" size={scale(20)} color={theme.colors.accent.blue} />
                            <Typography variant="caption" color={theme.colors.gray[600]} style={{ flex: 1 }}>
                                Your data is encrypted using 256-bit SSL and stored in our secure Bureau of Trust vault.
                            </Typography>
                        </View>
                    </View>
                </ScrollView>

                <View style={styles.footer}>
                    <Button
                        title={isSubmitting ? "PROCESSING..." : "SUBMIT FOR REVIEW"}
                        onPress={handleSubmit}
                        loading={isSubmitting}
                        disabled={isSubmitting || !frontImage || !backImage || cnic.length < 15}
                        style={styles.submitBtn}
                    />
                </View>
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
    scrollContent: {
        paddingBottom: verticalScale(40),
    },
    infoSection: {
        alignItems: 'center',
        paddingHorizontal: scale(30),
        paddingVertical: verticalScale(20),
    },
    shieldGradient: {
        width: scale(120),
        height: scale(120),
        borderRadius: theme.roundness.none,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 4,
    },
    sectionTitle: {
        marginTop: verticalScale(20),
        letterSpacing: 1,
    },
    description: {
        textAlign: 'center',
        marginTop: verticalScale(10),
        lineHeight: verticalScale(20),
    },
    form: {
        paddingHorizontal: scale(25),
        marginTop: verticalScale(20),
    },
    inputGroup: {
        gap: verticalScale(10),
    },
    input: {
        height: verticalScale(55),
        backgroundColor: theme.colors.gray[50],
        borderColor: theme.colors.black,
        borderWidth: 2,
        borderRadius: theme.roundness.none,
    },
    uploadRow: {
        flexDirection: 'row',
        gap: scale(15),
    },
    uploadBox: {
        flex: 1,
        height: verticalScale(140),
        borderWidth: 2,
        borderStyle: 'solid',
        borderColor: theme.colors.black,
        borderRadius: theme.roundness.none,
        backgroundColor: theme.colors.gray[50],
        overflow: 'hidden',
    },
    uploadBoxActive: {
        borderStyle: 'solid',
        borderColor: theme.colors.brand.gold,
    },
    uploadPlaceholder: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        gap: scale(8),
    },
    previewImage: {
        width: '100%',
        height: '100%',
        resizeMode: 'cover',
    },
    imageBadge: {
        position: 'absolute',
        top: scale(10),
        left: scale(10),
        backgroundColor: 'rgba(0,0,0,0.8)',
        paddingHorizontal: scale(8),
        paddingVertical: verticalScale(4),
        borderRadius: theme.roundness.none,
    },
    securityBox: {
        flexDirection: 'row',
        backgroundColor: 'rgba(0, 112, 243, 0.05)',
        padding: scale(15),
        borderRadius: theme.roundness.none,
        borderWidth: 2,
        borderColor: 'rgba(0, 112, 243, 0.2)',
        marginTop: verticalScale(30),
        gap: scale(12),
        alignItems: 'center',
    },
    footer: {
        padding: scale(25),
        paddingBottom: verticalScale(40),
    },
    submitBtn: {
        height: verticalScale(60),
        borderRadius: theme.roundness.none,
    },
});
