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
        borderRadius: theme.roundness.md,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: scale(24),
        flexDirection: 'row',
    },
    primary: {
        backgroundColor: theme.colors.black,
        ...theme.elevation.sm,
    },
    secondary: {
        backgroundColor: theme.colors.white,
        borderWidth: 1.5,
        borderColor: theme.colors.gray[100],
    },
    outline: {
        backgroundColor: 'transparent',
        borderWidth: 2,
        borderColor: theme.colors.black,
    },
    ghost: {
        backgroundColor: 'transparent',
    },
    disabled: {
        opacity: 0.5,
        backgroundColor: theme.colors.gray[100],
    },
    textBase: {
        fontFamily: theme.fonts.bold,
        fontSize: normalizeFont(15),
        letterSpacing: 0.5,
    },
    primaryText: {
        color: theme.colors.white,
    },
    secondaryText: {
        color: theme.colors.black,
    },
    outlineText: {
        color: theme.colors.black,
    },
    ghostText: {
        color: theme.colors.gray[500],
        fontFamily: theme.fonts.semibold,
    },
});
