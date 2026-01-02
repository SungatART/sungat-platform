import React, { useState, useEffect } from 'react';
import { View, StyleSheet, TouchableOpacity, Image, FlatList, ActivityIndicator, Alert, StatusBar } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { theme } from '../theme';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { scale, verticalScale, SCREEN_WIDTH } from '../utils/responsive';
import { Typography, Button, Layout } from '../components';
import * as ImagePicker from 'expo-image-picker';
import { supabase } from '../config/supabase';
import { uploadService } from '../services/uploadService';
import { LinearGradient } from 'expo-linear-gradient';

type Props = NativeStackScreenProps<RootStackParamList, 'PortfolioManagement'>;

export default function PortfolioManagementScreen({ navigation }: Props) {
    const [items, setItems] = useState<{ id: string; url: string }[]>([]);
    const [loading, setLoading] = useState(false);
    const [saving, setSaving] = useState(false);
    const [userId, setUserId] = useState<string | null>(null);

    useEffect(() => {
        fetchPortfolio();
    }, []);

    const fetchPortfolio = async () => {
        setLoading(true);
        try {
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) return;
            setUserId(user.id);

            const { data, error } = await supabase
                .from('talent_profiles')
                .select('portfolio_images')
                .eq('user_id', user.id)
                .single();

            if (error && error.code !== 'PGRST116') {
                console.error(error);
                return;
            }

            if (data?.portfolio_images) {
                setItems(data.portfolio_images.map((url: string, index: number) => ({
                    id: String(index),
                    url
                })));
            }
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    const handlePickImage = async () => {
        const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (permissionResult.granted === false) {
            Alert.alert("Permission Required", "You need to allow access to your photos to upload media.");
            return;
        }

        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            aspect: [4, 5],
            quality: 0.7,
            base64: true,
        });

        if (!result.canceled && result.assets && result.assets[0].base64 && userId) {
            setSaving(true);
            try {
                const asset = result.assets[0];
                const fileName = asset.uri.split('/').pop() || 'image.jpg';
                const filePath = uploadService.generateFilePath(userId, 'portfolio', fileName);

                const publicUrl = await uploadService.uploadImage(
                    'portfolio',
                    filePath,
                    asset.base64!,
                    'image/jpeg'
                );

                const newItem = { id: Date.now().toString(), url: publicUrl };
                const newItems = [...items, newItem];
                setItems(newItems);

                await updateProfile(newItems.map(i => i.url));

            } catch (error) {
                console.error("Upload error:", error);
                Alert.alert("Error", "Failed to upload image. Please try again.");
            } finally {
                setSaving(false);
            }
        }
    };

    const removeImage = async (id: string) => {
        const newItems = items.filter(item => item.id !== id);
        setItems(newItems);
        setSaving(true);
        try {
            await updateProfile(newItems.map(i => i.url));
        } catch (e) {
            console.error(e);
        } finally {
            setSaving(false);
        }
    };

    const updateProfile = async (urls: string[]) => {
        if (!userId) return;
        const { error } = await supabase
            .from('talent_profiles')
            .update({ portfolio_images: urls })
            .eq('user_id', userId);

        if (error) throw error;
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
                        <Typography variant="h3" bold>MEDIA & PORTFOLIO</Typography>
                        <Typography variant="caption" color={theme.colors.gray[400]}>SHOWCASE YOUR BEST WORK</Typography>
                    </View>
                    <TouchableOpacity style={styles.addBtn} onPress={handlePickImage} disabled={saving}>
                        <LinearGradient colors={[theme.colors.brand.gold, '#D4AF37']} style={styles.addGradient}>
                            {saving ? <ActivityIndicator size="small" color={theme.colors.white} /> : <Ionicons name="add" size={scale(24)} color={theme.colors.white} />}
                        </LinearGradient>
                    </TouchableOpacity>
                </View>

                <View style={styles.infoBox}>
                    <Ionicons name="sparkles" size={scale(16)} color={theme.colors.brand.gold} />
                    <Typography variant="caption" color={theme.colors.gray[600]} style={{ flex: 1, marginLeft: scale(10) }}>
                        Profiles with 5+ high-quality images receive 3x more casting invitations.
                    </Typography>
                </View>

                {loading ? (
                    <View style={styles.centerContainer}>
                        <ActivityIndicator size="large" color={theme.colors.brand.gold} />
                    </View>
                ) : (
                    <FlatList
                        data={items}
                        numColumns={3}
                        keyExtractor={item => item.id}
                        contentContainerStyle={styles.grid}
                        showsVerticalScrollIndicator={false}
                        renderItem={({ item }) => (
                            <View style={styles.itemContainer}>
                                <Image source={{ uri: item.url }} style={styles.image} />
                                <TouchableOpacity
                                    style={styles.removeBtn}
                                    onPress={() => removeImage(item.id)}
                                    disabled={saving}
                                >
                                    <Ionicons name="close-circle" size={scale(22)} color={theme.colors.accent.redText} />
                                </TouchableOpacity>
                            </View>
                        )}
                        ListEmptyComponent={
                            <View style={styles.emptyContainer}>
                                <Ionicons name="images-outline" size={scale(60)} color={theme.colors.gray[100]} />
                                <Typography variant="h3" bold color={theme.colors.gray[400]} style={{ marginTop: 20 }}>EMPTY GALLERY</Typography>
                                <Typography variant="body" color={theme.colors.gray[400]} align="center" style={{ marginTop: 10 }}>
                                    Upload your professional headshots and portfolio reels.
                                </Typography>
                            </View>
                        }
                    />
                )}

                <View style={styles.footer}>
                    <Button
                        title={saving ? "UPLOADING..." : "SAVE GALLERY"}
                        onPress={() => navigation.goBack()}
                        disabled={saving}
                        variant="secondary"
                        style={styles.doneBtn}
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
    addBtn: {
        marginLeft: 'auto',
    },
    addGradient: {
        width: scale(44),
        height: scale(44),
        borderRadius: theme.roundness.none,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: theme.colors.black,
    },
    infoBox: {
        flexDirection: 'row',
        alignItems: 'center',
        marginHorizontal: scale(25),
        padding: scale(15),
        backgroundColor: 'rgba(212, 175, 55, 0.05)',
        borderRadius: theme.roundness.none,
        borderWidth: 2,
        borderColor: 'rgba(212, 175, 55, 0.3)',
        marginBottom: verticalScale(20),
    },
    grid: {
        paddingHorizontal: scale(22),
        paddingBottom: verticalScale(120),
    },
    itemContainer: {
        width: (SCREEN_WIDTH - scale(60)) / 3,
        height: verticalScale(140),
        borderRadius: theme.roundness.none,
        overflow: 'hidden',
        margin: scale(4),
        position: 'relative',
        backgroundColor: theme.colors.gray[50],
        borderWidth: 2,
        borderColor: theme.colors.gray[200],
    },
    image: {
        width: '100%',
        height: '100%',
        resizeMode: 'cover',
    },
    removeBtn: {
        position: 'absolute',
        top: scale(5),
        right: scale(5),
        backgroundColor: 'rgba(255,255,255,0.9)',
        borderRadius: scale(11),
    },
    centerContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    emptyContainer: {
        flex: 1,
        alignItems: 'center',
        marginTop: verticalScale(100),
    },
    footer: {
        position: 'absolute',
        bottom: 0,
        width: '100%',
        padding: scale(25),
        paddingBottom: verticalScale(40),
        backgroundColor: 'transparent',
    },
    doneBtn: {
        height: verticalScale(60),
        borderRadius: theme.roundness.none,
    },
});
