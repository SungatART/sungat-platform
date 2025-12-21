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
    // Mock logic for active days based on streak for visual demo
    // In real implementation, this would come from an array of active dates
    const activeDayIndices = [0, 1, 2, 4]; // Mock: Mon, Tue, Wed, Fri were active

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <View>
                    <Typography variant="h3">Consistency Score</Typography>
                    <Typography variant="caption" color={theme.colors.gray[400]}>Based on daily activity</Typography>
                </View>
                <View style={styles.streakBadge}>
                    <Ionicons name="flame" size={scale(16)} color={theme.colors.accent.goldText} />
                    <Typography variant="label" bold color={theme.colors.accent.goldText} style={styles.streakText}>
                        {streak} Day Streak
                    </Typography>
                </View>
            </View>

            <View style={styles.calendarRow}>
                {days.map((day, index) => {
                    const isActive = activeDayIndices.includes(index);
                    const isToday = index === 4; // Mock today as Friday
                    return (
                        <View key={index} style={styles.dayCol}>
                            <View style={[
                                styles.dayBubble,
                                isActive && styles.dayActive,
                                isToday && !isActive && styles.dayInactive // Today but not done yet
                            ]}>
                                {isActive && <Ionicons name="checkmark" size={scale(10)} color={theme.colors.white} />}
                            </View>
                            <Typography
                                variant="label"
                                color={isToday ? theme.colors.black : theme.colors.gray[400]}
                                style={{ marginTop: verticalScale(4), fontSize: scale(10) }}
                            >
                                {day}
                            </Typography>
                        </View>
                    );
                })}
            </View>

            {isRisingStar && (
                <View style={styles.risingStarBanner}>
                    <Ionicons name="star" size={scale(14)} color={theme.colors.white} />
                    <Typography variant="label" bold color={theme.colors.white} style={{ marginLeft: scale(6) }}>
                        TOP 10% — RISING STAR
                    </Typography>
                </View>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: theme.colors.white,
        borderRadius: scale(16),
        padding: scale(20),
        marginHorizontal: scale(25),
        marginTop: verticalScale(20),
        borderWidth: 1,
        borderColor: theme.colors.gray[100],
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.05,
        shadowRadius: 3.84,
        elevation: 2,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: verticalScale(15),
    },
    streakBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255, 215, 0, 0.1)',
        paddingHorizontal: scale(10),
        paddingVertical: verticalScale(4),
        borderRadius: scale(12),
    },
    streakText: {
        marginLeft: scale(4),
    },
    calendarRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    dayCol: {
        alignItems: 'center',
    },
    dayBubble: {
        width: scale(24),
        height: scale(24),
        borderRadius: scale(12),
        backgroundColor: theme.colors.gray[100],
        justifyContent: 'center',
        alignItems: 'center',
    },
    dayActive: {
        backgroundColor: theme.colors.accent.greenText,
    },
    dayInactive: {
        borderWidth: 1,
        borderColor: theme.colors.gray[300],
        backgroundColor: 'transparent',
    },
    risingStarBanner: {
        marginTop: verticalScale(15),
        backgroundColor: theme.colors.black,
        borderRadius: scale(8),
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: verticalScale(8)
    }
});
