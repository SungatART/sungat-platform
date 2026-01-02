import React from 'react';
import {
    TouchableOpacity,
    Text,
    StyleSheet,
    ActivityIndicator,
    ViewStyle,
    TextStyle,
    TouchableOpacityProps
} from 'react-native';
import { theme } from '../theme';
import { normalizeFont, scale, verticalScale } from '../utils/responsive';

interface ButtonProps extends TouchableOpacityProps {
    title: string;
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
    loading?: boolean;
    style?: ViewStyle;
    textStyle?: TextStyle;
}

export const Button: React.FC<ButtonProps> = ({
    title,
    variant = 'primary',
    loading = false,
    style,
    textStyle,
    disabled,
    ...props
}) => {
    const buttonStyles = [
        styles.base,
        styles[variant],
        disabled && styles.disabled,
        style,
    ];

    const labelStyles = [
        styles.textBase,
        styles[`${variant}Text` as keyof typeof styles],
        textStyle,
    ];

    return (
        <TouchableOpacity
            activeOpacity={0.7}
            disabled={disabled || loading}
            style={buttonStyles}
            {...props}
        >
            {loading ? (
                <ActivityIndicator color={variant === 'primary' ? theme.colors.white : theme.colors.black} />
            ) : (
                <Text style={labelStyles}>{title}</Text>
            )}
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    base: {
        height: verticalScale(52),
        borderRadius: theme.roundness.none,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: scale(24),
        flexDirection: 'row',
        borderWidth: 2,
        borderColor: 'transparent',
    },
    primary: {
        backgroundColor: theme.colors.black,
        borderColor: theme.colors.black,
        ...theme.elevation.sm,
    },
    secondary: {
        backgroundColor: theme.colors.white,
        borderColor: theme.colors.black,
        ...theme.elevation.sm,
    },
    outline: {
        backgroundColor: 'transparent',
        borderColor: theme.colors.white,
    },
    ghost: {
        backgroundColor: 'transparent',
        borderWidth: 0,
    },
    disabled: {
        opacity: 0.5,
        backgroundColor: theme.colors.gray[200],
        borderColor: theme.colors.gray[300],
    },
    textBase: {
        fontFamily: theme.fonts.bold,
        fontSize: normalizeFont(15),
        letterSpacing: 2,
        textTransform: 'uppercase' as const,
    },
    primaryText: {
        color: theme.colors.white,
    },
    secondaryText: {
        color: theme.colors.black,
    },
    outlineText: {
        color: theme.colors.white,
    },
    ghostText: {
        color: theme.colors.gray[500],
        fontFamily: theme.fonts.semibold,
    },
});
