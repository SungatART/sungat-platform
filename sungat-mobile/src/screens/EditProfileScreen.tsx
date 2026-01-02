import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, Image, Alert, StatusBar } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { theme } from '../theme';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { scale, verticalScale } from '../utils/responsive';
import { Typography, Input, Button, Layout } from '../components';
import { useAuth } from '../context/AuthContext';
import { supabase } from '../config/supabase';
import * as ImagePicker from 'expo-image-picker';
import { uploadService } from '../services/uploadService';
import { LinearGradient } from 'expo-linear-gradient';

type Props = NativeStackScreenProps<RootStackParamList, 'EditProfile'>;

export default function EditProfileScreen({ navigation }: Props) {
    const { user } = useAuth();
    const [loading, setLoading] = useState(false);

    const [name, setName] = useState('');
    const [bio, setBio] = useState('');
    const [location, setLocation] = useState('');
    const [avatarUrl, setAvatarUrl] = useState('');
    const [newAvatarBase64, setNewAvatarBase64] = useState<string | null>(null);

    useEffect(() => {
        if (user?.user_metadata) {
            setName(user.user_metadata.full_name || '');
            setBio(user.user_metadata.bio || '');
            setLocation(user.user_metadata.city || '');
            setAvatarUrl(user.user_metadata.avatar_url || '');
        }
    }, [user]);

    const pickImage = async () => {
        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ['images'],
            allowsEditing: true,
            aspect: [1, 1],
            quality: 0.5,
            base64: true,
        });

        if (!result.canceled && result.assets && result.assets.length > 0) {
            const asset = result.assets[0];
            setAvatarUrl(asset.uri);
            setNewAvatarBase64(asset.base64 || null);
        }
    };

    const handleSave = async () => {
        setLoading(true);
        try {
            if (!user) throw new Error("Not authenticated");
            let finalAvatarUrl = avatarUrl;

            if (newAvatarBase64) {
                const filePath = uploadService.generateFilePath(user.id, 'avatars', 'profile.jpg');
                finalAvatarUrl = await uploadService.uploadImage('portfolio', filePath, newAvatarBase64);
            }

            // 1. Update Auth Metadata
            const { error: authError } = await supabase.auth.updateUser({
                data: {
                    full_name: name,
                    bio: bio,
                    city: location,
                    avatar_url: finalAvatarUrl
                }
            });

            if (authError) throw authError;

            // 2. Update Database Profile Table
            const { error: dbError } = await supabase
                .from('profiles')
                .update({
                    full_name: name,
                    bio: bio,
                    city: location,
                    avatar_url: finalAvatarUrl,
                    updated_at: new Date().toISOString()
                })
                .eq('id', user.id);

            if (dbError) throw dbError;

            Alert.alert('Success', 'Profile updated successfully');
            navigation.goBack();
        } catch (error) {
            console.error(error);
            const message = error instanceof Error ? error.message : 'Failed to update profile';
            Alert.alert('Error', message);
        } finally {
            setLoading(false);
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
                        <Typography variant="h3" bold>EDIT PROFILE</Typography>
                        <Typography variant="caption" color={theme.colors.gray[400]}>STUDIO SETTINGS</Typography>
                    </View>
                    <View style={{ width: scale(40) }} />
                </View>

                <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                    <View style={styles.avatarSection}>
                        <View style={styles.avatarWrap}>
                            <Image
                                source={{ uri: avatarUrl || 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400' }}
                                style={styles.avatar}
                            />
                            <TouchableOpacity style={styles.cameraBtn} activeOpacity={0.8} onPress={pickImage}>
                                <LinearGradient colors={[theme.colors.brand.gold, '#D4AF37']} style={styles.cameraGradient}>
                                    <Ionicons name="camera" size={scale(18)} color={theme.colors.white} />
                                </LinearGradient>
                            </TouchableOpacity>
                        </View>
                        <Typography variant="caption" bold color={theme.colors.gray[500]} style={{ marginTop: verticalScale(15) }}>
                            {avatarUrl ? "CHANGE PORTRAIT" : "UPLOAD PORTRAIT"}
                        </Typography>
                    </View>

                    <View style={styles.form}>
                        <View style={styles.inputGroup}>
                            <Typography variant="label" bold color={theme.colors.gray[400]}>PROFESSIONAL NAME</Typography>
                            <Input
                                value={name}
                                onChangeText={setName}
                                placeholder="e.g. Ayesha Khan"
                                style={styles.input}
                            />
                        </View>

                        <View style={[styles.inputGroup, { marginTop: 20 }]}>
                            <Typography variant="label" bold color={theme.colors.gray[400]}>BASE LOCATION</Typography>
                            <Input
                                value={location}
                                onChangeText={setLocation}
                                placeholder="e.g. Karachi, Pakistan"
                                style={styles.input}
                            />
                        </View>

                        <View style={[styles.inputGroup, { marginTop: 20 }]}>
                            <Typography variant="label" bold color={theme.colors.gray[400]}>STUDIO BIO</Typography>
                            <Input
                                value={bio}
                                onChangeText={setBio}
                                placeholder="Describe your professional journey..."
                                multiline
                                numberOfLines={4}
                                style={[styles.input, styles.bioInput]}
                            />
                        </View>
                    </View>

                    <View style={styles.dangerZone}>
                        <View style={styles.dangerHeader}>
                            <Ionicons name="warning-outline" size={scale(18)} color={theme.colors.accent.redText} />
                            <Typography variant="label" color={theme.colors.accent.redText} bold>DANGER ZONE</Typography>
                        </View>
                        <TouchableOpacity style={styles.deleteBtn}>
                            <Typography variant="body" color={theme.colors.accent.redText} bold>DEACTIVATE STUDIO ACCESS</Typography>
                        </TouchableOpacity>
                    </View>
                </ScrollView>

                <View style={styles.footer}>
                    <Button
                        title={loading ? "SAVING..." : "UPDATE PROFILE"}
                        onPress={handleSave}
                        loading={loading}
                        disabled={loading}
                        variant="secondary"
                        style={styles.saveBtn}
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
        paddingBottom: verticalScale(120),
    },
    avatarSection: {
        alignItems: 'center',
        paddingVertical: verticalScale(20),
    },
    avatarWrap: {
        position: 'relative',
    },
    avatar: {
        width: scale(120),
        height: scale(120),
        borderRadius: theme.roundness.none,
        backgroundColor: theme.colors.gray[50],
        borderWidth: 4,
        borderColor: theme.colors.black,
    },
    cameraBtn: {
        position: 'absolute',
        bottom: 0,
        right: 0,
    },
    cameraGradient: {
        width: scale(38),
        height: scale(38),
        borderRadius: theme.roundness.none,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 3,
        borderColor: theme.colors.white,
    },
    form: {
        paddingHorizontal: scale(25),
        marginTop: verticalScale(10),
    },
    inputGroup: {
        gap: verticalScale(8),
    },
    input: {
        height: verticalScale(55),
        backgroundColor: theme.colors.gray[50],
        borderColor: theme.colors.black,
        borderWidth: 2,
        borderRadius: theme.roundness.none,
    },
    bioInput: {
        height: verticalScale(120),
        paddingTop: verticalScale(15),
    },
    dangerZone: {
        marginTop: verticalScale(40),
        marginHorizontal: scale(25),
        padding: scale(20),
        backgroundColor: 'rgba(237, 28, 36, 0.05)',
        borderRadius: theme.roundness.none,
        borderWidth: 2,
        borderColor: 'rgba(237, 28, 36, 0.2)',
    },
    dangerHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: scale(8),
        marginBottom: verticalScale(15),
    },
    deleteBtn: {
        height: verticalScale(50),
        borderRadius: theme.roundness.none,
        borderWidth: 2,
        borderColor: theme.colors.accent.red,
        alignItems: 'center',
        justifyContent: 'center',
    },
    footer: {
        position: 'absolute',
        bottom: 0,
        width: '100%',
        padding: scale(25),
        paddingBottom: verticalScale(40),
    },
    saveBtn: {
        height: verticalScale(60),
        borderRadius: theme.roundness.none,
    },
});
