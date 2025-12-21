import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { theme } from '../theme';
import { Typography, Input } from '../components';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { scale, verticalScale } from '../utils/responsive';
import { talentService } from '../services/talentService';

type Props = NativeStackScreenProps<RootStackParamList, 'AddTalent'>;

export default function AddTalentScreen({ navigation }: Props) {
    const [name, setName] = useState('');
    const [category, setCategory] = useState('');
    const [location, setLocation] = useState('');
    const [bio, setBio] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSave = async () => {
        if (!name || !category) {
            Alert.alert('Error', 'Name and Category are required');
            return;
        }

        setLoading(true);
        try {
            await talentService.create({
                full_name: name,
                category,
                location: location || 'Pakistan',
                bio
            });
            Alert.alert('Success', 'Talent added to your roster');
            navigation.goBack();
        } catch (error) {
            console.error(error);
            const message = error instanceof Error ? error.message : 'Unknown error';
            Alert.alert('Error', 'Failed to add talent. ' + message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <View style={styles.header}>
                <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
                    <Ionicons name="close" size={scale(24)} color={theme.colors.black} />
                </TouchableOpacity>
                <Typography variant="h3">Add Talent</Typography>
                <TouchableOpacity onPress={handleSave} disabled={loading}>
                    {loading ? (
                        <ActivityIndicator size="small" color={theme.colors.accent.greenText} />
                    ) : (
                        <Typography variant="body" bold color={theme.colors.accent.greenText}>SAVE</Typography>
                    )}
                </TouchableOpacity>
            </View>

            <ScrollView contentContainerStyle={styles.form}>
                <Typography variant="body" color={theme.colors.gray[600]} style={{ marginBottom: verticalScale(20) }}>
                    Add a new artist to your agency roster.
                </Typography>

                <Input
                    label="Full Name"
                    placeholder="e.g. Ali Zafar"
                    value={name}
                    onChangeText={setName}
                />

                <Input
                    label="Category"
                    placeholder="e.g. Actor, Model, Voiceover"
                    value={category}
                    onChangeText={setCategory}
                />

                <Input
                    label="Location"
                    placeholder="e.g. Lahore, Karachi"
                    value={location}
                    onChangeText={setLocation}
                />

                <Input
                    label="Bio / Notes"
                    placeholder="Short description or internal notes..."
                    value={bio}
                    onChangeText={setBio}
                    multiline
                    numberOfLines={4}
                />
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
        borderBottomWidth: 1,
        borderBottomColor: theme.colors.gray[100],
    },
    backBtn: {
        padding: scale(5),
    },
    form: {
        padding: scale(20),
        gap: verticalScale(20),
    },
});
