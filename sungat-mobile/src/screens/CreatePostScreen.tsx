import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    Image,
    ScrollView,
    Alert,
    ActivityIndicator,
    KeyboardAvoidingView,
    Platform
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { useNavigation } from '@react-navigation/native';
import { theme } from '../theme';
import { supabase } from '../config/supabase';
import { useAuth } from '../context/AuthContext';

type PostType = 'update' | 'urgent' | 'workshop' | 'showcase';

const POST_TYPES: { id: PostType; label: string; color: string }[] = [
    { id: 'update', label: 'Update', color: theme.colors.tvGreen },
    { id: 'urgent', label: 'Urgent', color: '#ff4757' },
    { id: 'workshop', label: 'Workshop', color: '#2e86de' },
    { id: 'showcase', label: 'Showcase', color: '#f368e0' },
];

export default function CreatePostScreen() {
    const navigation = useNavigation();
    const { user } = useAuth();

    const [content, setContent] = useState('');
    const [type, setType] = useState<PostType>('update');
    const [location, setLocation] = useState('');
    const [image, setImage] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    const pickImage = async () => {
        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            aspect: [4, 3],
            quality: 0.8,
        });

        if (!result.canceled) {
            setImage(result.assets[0].uri);
        }
    };

    const uploadImage = async (uri: string): Promise<string | null> => {
        try {
            const fileExt = uri.split('.').pop();
            const fileName = `${Date.now()}.${fileExt}`;
            const filePath = `community/${fileName}`;

            // React Native specific file handling for Supabase Storage
            const response = await fetch(uri);
            const blob = await response.blob();

            const { error: uploadError } = await supabase.storage
                .from('community-images')
                .upload(filePath, blob as Blob); // Type assertion needed for RN Blob

            if (uploadError) throw uploadError;

            const { data } = supabase.storage
                .from('community-images')
                .getPublicUrl(filePath);

            return data.publicUrl;
        } catch (error) {
            console.error('Error uploading image:', error);
            return null;
        }
    };

    const handlePost = async () => {
        if (!content.trim()) {
            Alert.alert('Error', 'Please enter some content for your post.');
            return;
        }

        if (!user) {
            Alert.alert('Error', 'You must be logged in to post.');
            return;
        }

        setLoading(true);

        try {
            let imageUrl = null;
            if (image) {
                imageUrl = await uploadImage(image);
            }

            const { error } = await supabase
                .from('community_posts')
                .insert({
                    author_id: user.id,
                    content: content.trim(),
                    type,
                    location: location.trim() || null,
                    image_url: imageUrl,
                });

            if (error) throw error;

            Alert.alert('Success', 'Post created successfully!');
            navigation.goBack();
        } catch (error) {
            console.error('Error creating post:', error);
            Alert.alert('Error', 'Failed to create post. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={styles.container}
        >
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Ionicons name="close" size={24} color={theme.colors.white} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>New Post</Text>
                <TouchableOpacity
                    onPress={handlePost}
                    disabled={loading || !content.trim()}
                    style={[styles.postButton, (!content.trim() || loading) && styles.postButtonDisabled]}
                >
                    {loading ? (
                        <ActivityIndicator size="small" color="#000" />
                    ) : (
                        <Text style={styles.postButtonText}>Post</Text>
                    )}
                </TouchableOpacity>
            </View>

            <ScrollView contentContainerStyle={styles.content}>
                <View style={styles.section}>
                    <Text style={styles.label}>Post Type</Text>
                    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.typeScroll}>
                        {POST_TYPES.map((t) => (
                            <TouchableOpacity
                                key={t.id}
                                onPress={() => setType(t.id)}
                                style={[
                                    styles.typeChip,
                                    type === t.id && { backgroundColor: t.color, borderColor: t.color }
                                ]}
                            >
                                <Text style={[
                                    styles.typeText,
                                    type === t.id && styles.activeTypeText
                                ]}>
                                    {t.label}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </ScrollView>
                </View>

                <TextInput
                    style={styles.input}
                    placeholder="What's on your mind?"
                    placeholderTextColor={theme.colors.gray[500]}
                    multiline
                    value={content}
                    onChangeText={setContent}
                    textAlignVertical="top"
                />

                {image ? (
                    <View style={styles.imagePreviewContainer}>
                        <Image source={{ uri: image }} style={styles.imagePreview} />
                        <TouchableOpacity style={styles.removeImageButton} onPress={() => setImage(null)}>
                            <Ionicons name="close-circle" size={24} color="#fff" />
                        </TouchableOpacity>
                    </View>
                ) : (
                    <TouchableOpacity style={styles.addImageButton} onPress={pickImage}>
                        <Ionicons name="image-outline" size={24} color={theme.colors.tvGreen} />
                        <Text style={styles.addImageText}>Add Photo</Text>
                    </TouchableOpacity>
                )}

                <View style={styles.locationContainer}>
                    <Ionicons name="location-outline" size={20} color={theme.colors.gray[500]} />
                    <TextInput
                        style={styles.locationInput}
                        placeholder="Add location (optional)"
                        placeholderTextColor={theme.colors.gray[500]}
                        value={location}
                        onChangeText={setLocation}
                    />
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(255,255,255,0.1)',
        marginTop: 40,
    },
    backButton: {
        padding: 8,
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: theme.colors.white,
    },
    postButton: {
        backgroundColor: theme.colors.tvGreen,
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
    },
    postButtonDisabled: {
        opacity: 0.5,
    },
    postButtonText: {
        color: '#000',
        fontWeight: 'bold',
        fontSize: 14,
    },
    content: {
        padding: 16,
    },
    section: {
        marginBottom: 20,
    },
    label: {
        color: theme.colors.gray[400],
        fontSize: 12,
        fontWeight: 'bold',
        marginBottom: 8,
        textTransform: 'uppercase',
    },
    typeScroll: {
        flexDirection: 'row',
    },
    typeChip: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.2)',
        marginRight: 10,
        backgroundColor: 'rgba(255,255,255,0.05)',
    },
    typeText: {
        color: theme.colors.gray[400],
        fontSize: 12,
        fontWeight: '600',
    },
    activeTypeText: {
        color: '#fff',
    },
    input: {
        color: theme.colors.white,
        fontSize: 16,
        minHeight: 120,
        textAlignVertical: 'top',
        marginBottom: 20,
    },
    addImageButton: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 12,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: theme.colors.tvGreen,
        borderStyle: 'dashed',
        marginBottom: 20,
        justifyContent: 'center',
    },
    addImageText: {
        color: theme.colors.tvGreen,
        fontSize: 14,
        fontWeight: '600',
        marginLeft: 8,
    },
    imagePreviewContainer: {
        position: 'relative',
        marginBottom: 20,
    },
    imagePreview: {
        width: '100%',
        height: 200,
        borderRadius: 12,
    },
    removeImageButton: {
        position: 'absolute',
        top: 8,
        right: 8,
        backgroundColor: 'rgba(0,0,0,0.5)',
        borderRadius: 12,
    },
    locationContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 12,
        borderTopWidth: 1,
        borderTopColor: 'rgba(255,255,255,0.1)',
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(255,255,255,0.1)',
    },
    locationInput: {
        flex: 1,
        color: theme.colors.white,
        marginLeft: 10,
        fontSize: 14,
    },
});
