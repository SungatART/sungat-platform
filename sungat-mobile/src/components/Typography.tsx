import React from 'react';
import { Text, StyleSheet, TextProps, TextStyle } from 'react-native';
import { theme } from '../theme';
import { normalizeFont } from '../utils/responsive';

interface TypographyProps extends TextProps {
    variant?: 'h1' | 'h2' | 'h3' | 'body' | 'caption' | 'label';
    color?: string;
    align?: 'left' | 'center' | 'right' | 'justify';
    bold?: boolean;
    weight?: 'regular' | 'medium' | 'semibold' | 'bold' | 'black';
}

export const Typography: React.FC<TypographyProps> = ({
    children,
    variant = 'body',
    color,
    align = 'left',
    bold,
    weight,
    style,
    ...props
}) => {
    const getFontFamily = () => {
        if (weight) {
            switch (weight) {
                case 'black': return theme.fonts.black;
                case 'bold': return theme.fonts.bold;
                case 'semibold': return theme.fonts.semibold;
                case 'medium': return theme.fonts.medium;
                default: return theme.fonts.regular;
            }
        }

        switch (variant) {
            case 'h1': return theme.fonts.black;
            case 'h2': return theme.fonts.bold;
            case 'h3': return theme.fonts.semibold;
            case 'label': return theme.fonts.bold;
            default: return bold ? theme.fonts.bold : theme.fonts.medium;
        }
    };

    const textStyle: TextStyle = {
        fontFamily: getFontFamily(),
        textAlign: align,
        color: color || (variant === 'body' ? theme.colors.gray[600] : theme.colors.black),
    };

    return (
        <Text
            style={[
                styles[variant],
                textStyle,
                style
            ]}
            {...props}
        >
            {children}
        </Text>
    );
};

const styles = StyleSheet.create({
    h1: {
        fontSize: normalizeFont(32),
        letterSpacing: -1,
    },
    h2: {
        fontSize: normalizeFont(24),
        letterSpacing: -0.5,
    },
    h3: {
        fontSize: normalizeFont(20),
    },
    body: {
        fontSize: normalizeFont(16),
        lineHeight: normalizeFont(24),
    },
    caption: {
        fontSize: normalizeFont(14),
    },
    label: {
        fontSize: normalizeFont(11),
        letterSpacing: 2,
        textTransform: 'uppercase',
    },
});
