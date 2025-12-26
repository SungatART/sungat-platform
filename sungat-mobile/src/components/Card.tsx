import React from 'react';
import { View, StyleSheet, ViewStyle, TouchableOpacity } from 'react-native';
import { theme } from '../theme';

interface CardProps {
    children: React.ReactNode;
    style?: ViewStyle;
    onPress?: () => void;
    variant?: 'elevated' | 'flat' | 'outline' | 'glass' | 'brutal';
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
        backgroundColor: theme.colors.white,
        ...theme.elevation.sm,
    },
    flat: {
        backgroundColor: theme.colors.gray[50],
    },
    outline: {
        backgroundColor: 'transparent',
        borderWidth: 1.5,
        borderColor: theme.colors.gray[100],
    },
    glass: {
        backgroundColor: 'rgba(255, 255, 255, 0.7)',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.3)',
    },
    brutal: {
        backgroundColor: theme.colors.white,
        borderWidth: 2,
        borderColor: theme.colors.black,
        ...theme.elevation.brutal,
    }
});
