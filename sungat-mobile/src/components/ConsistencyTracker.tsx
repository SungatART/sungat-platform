import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../theme';
import { Typography } from './Typography';
import { scale, verticalScale } from '../utils/responsive';

interface ConsistencyTrackerProps {
    streak: number;
    isRisingStar?: boolean;
}

export const ConsistencyTracker: React.FC<ConsistencyTrackerProps> = ({
    streak = 0,
    isRisingStar = false,
}) => {
    const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
    const activeDayIndices = [0, 1, 2, 4];

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <View>
                    <Typography variant="h3" color={theme.colors.white} bold>CONSISTENCY SCORE</Typography>
                    <Typography variant="caption" color={theme.colors.gray[500]}>Vetted performance index</Typography>
                </View>
                <View style={styles.streakBadge}>
                    <Ionicons name="flame" size={scale(16)} color={theme.colors.tvGreen} />
                    <Typography variant="label" bold color={theme.colors.tvGreen} style={styles.streakText}>
                        {streak} DAY STREAK
                    </Typography>
                </View>
            </View>

            <View style={styles.calendarRow}>
                {days.map((day, index) => {
                    const isActive = activeDayIndices.includes(index);
                    const isToday = index === 4;
                    return (
                        <View key={index} style={styles.dayCol}>
                            <View style={[
                                styles.dayBubble,
                                isActive && styles.dayActive,
                                isToday && !isActive && styles.dayInactive
                            ]}>
                                {isActive && <Ionicons name="checkmark" size={scale(10)} color={theme.colors.void} />}
                            </View>
                            <Typography
                                variant="label"
                                color={isToday ? theme.colors.tvGreen : theme.colors.gray[600]}
                                style={{ marginTop: verticalScale(6), fontSize: scale(9), fontFamily: theme.fonts.bold }}
                            >
                                {day}
                            </Typography>
                        </View>
                    );
                })}
            </View>

            {isRisingStar && (
                <View style={styles.risingStarBanner}>
                    <Ionicons name="star" size={scale(14)} color={theme.colors.void} />
                    <Typography variant="label" bold color={theme.colors.void} style={{ marginLeft: scale(8), letterSpacing: 1 }}>
                        TOP 10% — RISING STAR
                    </Typography>
                </View>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: 'rgba(255,255,255,0.03)',
        borderRadius: theme.roundness.lg,
        padding: scale(20),
        marginHorizontal: scale(25),
        marginTop: verticalScale(20),
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.05)',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: verticalScale(20),
    },
    streakBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(34, 197, 94, 0.1)',
        paddingHorizontal: scale(10),
        paddingVertical: verticalScale(6),
        borderRadius: theme.roundness.md,
    },
    streakText: {
        marginLeft: scale(4),
        fontSize: scale(10),
    },
    calendarRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: scale(5),
    },
    dayCol: {
        alignItems: 'center',
    },
    dayBubble: {
        width: scale(28),
        height: scale(28),
        borderRadius: scale(14),
        backgroundColor: 'rgba(255,255,255,0.05)',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.05)',
    },
    dayActive: {
        backgroundColor: theme.colors.tvGreen,
        borderColor: theme.colors.tvGreen,
    },
    dayInactive: {
        borderWidth: 1,
        borderColor: theme.colors.tvGreen + '80',
        backgroundColor: 'transparent',
    },
    risingStarBanner: {
        marginTop: verticalScale(20),
        backgroundColor: theme.colors.tvGreen,
        borderRadius: theme.roundness.md,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: verticalScale(10)
    }
});
