import React from 'react';
import { View, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../theme';
import { Typography } from './Typography';
import { Card } from './Card';
import { scale, verticalScale, SCREEN_WIDTH } from '../utils/responsive';
import { TalentProfile } from '../types';
import { LinearGradient } from 'expo-linear-gradient';

interface AgencyRosterProps {
    roster: TalentProfile[];
    onViewProfile: (id: string) => void;
    onAddTalent: () => void;
}

export const AgencyRoster: React.FC<AgencyRosterProps> = ({ roster, onViewProfile, onAddTalent }) => {
    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <View>
                    <Typography variant="h3" bold>Agency Roster</Typography>
                    <Typography variant="caption" color={theme.colors.gray[400]}>MANAGING {roster.length} ELITE ARTISTS</Typography>
                </View>
                <TouchableOpacity style={styles.addBtn} activeOpacity={0.8} onPress={onAddTalent}>
                    <LinearGradient colors={[theme.colors.brand.gold, '#D4AF37']} style={styles.addGradient}>
                        <Ionicons name="add" size={scale(22)} color={theme.colors.white} />
                    </LinearGradient>
                </TouchableOpacity>
            </View>

            <View style={styles.grid}>
                {roster.map((talent) => (
                    <Card
                        key={talent.id}
                        variant="glass"
                        style={styles.rosterCard}
                        onPress={() => onViewProfile(talent.id)}
                    >
                        <View style={styles.imageWrap}>
                            <Image source={{ uri: talent.avatar }} style={styles.avatar} />
                            <View style={styles.statusBadge}>
                                <View style={styles.statusDot} />
                                <Typography variant="label" style={{ fontSize: scale(9) }} color={theme.colors.white} bold>ON SET</Typography>
                            </View>
                        </View>

                        <View style={styles.cardInfo}>
                            <Typography variant="body" bold numberOfLines={1}>{talent.name}</Typography>
                            <Typography variant="caption" color={theme.colors.gray[500]} numberOfLines={1}>{talent.category}</Typography>

                            <View style={styles.metaRow}>
                                <View style={styles.ratingBox}>
                                    <Ionicons name="star" size={scale(10)} color={theme.colors.brand.gold} />
                                    <Typography variant="caption" bold style={{ marginLeft: 3 }}>{talent.rating}</Typography>
                                </View>
                                <View style={styles.projectsBox}>
                                    <Ionicons name="film-outline" size={scale(12)} color={theme.colors.gray[400]} />
                                    <Typography variant="caption" color={theme.colors.gray[500]} style={{ marginLeft: 4 }}>12</Typography>
                                </View>
                            </View>
                        </View>
                    </Card>
                ))}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        paddingBottom: verticalScale(30),
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: scale(25),
        marginBottom: verticalScale(20),
    },
    addBtn: {
        shadowColor: theme.colors.brand.gold,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 5,
    },
    addGradient: {
        width: scale(44),
        height: scale(44),
        borderRadius: scale(15),
        justifyContent: 'center',
        alignItems: 'center',
    },
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        paddingHorizontal: scale(18),
    },
    rosterCard: {
        width: (SCREEN_WIDTH - scale(70)) / 2,
        margin: scale(8),
        borderRadius: scale(20),
        overflow: 'hidden',
        padding: 0,
    },
    imageWrap: {
        height: verticalScale(150),
        position: 'relative',
    },
    avatar: {
        width: '100%',
        height: '100%',
        resizeMode: 'cover',
    },
    statusBadge: {
        position: 'absolute',
        top: scale(8),
        right: scale(8),
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(0,0,0,0.6)',
        paddingHorizontal: scale(8),
        paddingVertical: verticalScale(4),
        borderRadius: scale(10),
        gap: scale(4),
    },
    statusDot: {
        width: scale(6),
        height: scale(6),
        borderRadius: scale(3),
        backgroundColor: '#4CD964',
    },
    cardInfo: {
        padding: scale(15),
    },
    metaRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: verticalScale(10),
    },
    ratingBox: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    projectsBox: {
        flexDirection: 'row',
        alignItems: 'center',
    },
});
