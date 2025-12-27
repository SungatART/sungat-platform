import React from 'react';
import { View, ViewStyle, TextStyle } from 'react-native';
import { theme } from '../theme';
import { scale, verticalScale } from '../utils/responsive';
import { Typography } from './Typography';

interface BadgeProps {
    label: string;
    color?: string;
    variant?: 'solid' | 'soft' | 'outline' | 'glass';
    style?: ViewStyle;
}

export const Badge: React.FC<BadgeProps> = ({
    label,
    color = theme.colors.black,
    variant = 'soft',
    style,
}) => {
    const getBadgeStyles = () => {
        const base: ViewStyle = {
            paddingHorizontal: scale(10),
            paddingVertical: verticalScale(4),
            borderRadius: scale(8),
            alignSelf: 'flex-start',
            justifyContent: 'center',
            alignItems: 'center',
        };

        if (variant === 'soft') {
            return {
                ...base,
                backgroundColor: color + '20',
            };
        }

        if (variant === 'glass') {
            return {
                ...base,
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                borderWidth: 1,
                borderColor: color + '30',
            };
        }

        if (variant === 'outline') {
            return {
                ...base,
                borderWidth: 1.5,
                borderColor: color,
            };
        }

        return {
            ...base,
            backgroundColor: color,
        };
    };

    const getTextStyle = (): TextStyle => {
        return {
            fontSize: scale(10),
            fontWeight: '800',
            color: variant === 'solid' ? theme.colors.white : color,
            letterSpacing: 0.5,
        };
    };

    return (
        <View style={[getBadgeStyles(), style]}>
            <Typography style={getTextStyle()}>{label}</Typography>
        </View>
    );
};
