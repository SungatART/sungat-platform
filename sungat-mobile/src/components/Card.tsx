import React from 'react';
import { View, StyleSheet, ViewStyle, TouchableOpacity } from 'react-native';
import { theme } from '../theme';

interface CardProps {
    children: React.ReactNode;
    style?: ViewStyle;
    onPress?: () => void;
    variant?: 'elevated' | 'flat' | 'outline' | 'glass' | 'void';
}

export const Card: React.FC<CardProps> = ({
    children,
    style,
    onPress,
    variant = 'elevated'
}) => {
    const Container = onPress ? TouchableOpacity : View;

    return (
        <Container
            style={[
                styles.base,
                styles[variant],
                style
            ]}
            onPress={onPress}
            activeOpacity={0.85}
        >
            {children}
        </Container>
    );
};

const styles = StyleSheet.create({
    base: {
        borderRadius: theme.roundness.md,
        overflow: 'visible',
    },
    elevated: {
        backgroundColor: 'rgba(255,255,255,0.03)',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.05)',
        ...theme.elevation.sm,
    },
    flat: {
        backgroundColor: 'rgba(255,255,255,0.02)',
    },
    outline: {
        backgroundColor: 'transparent',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.08)',
    },
    glass: {
        backgroundColor: 'rgba(255, 255, 255, 0.04)',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.08)',
    },
    void: {
        backgroundColor: '#050505',
        borderWidth: 1,
        borderColor: 'rgba(22, 197, 94, 0.1)',
        ...theme.elevation.glow,
    }
});
