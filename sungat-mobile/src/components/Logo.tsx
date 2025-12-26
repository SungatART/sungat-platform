import React from 'react';
import { View, Image, StyleSheet, ViewStyle, ImageStyle } from 'react-native';
import { theme } from '../theme';
import { scale } from '../utils/responsive';
import { LinearGradient } from 'expo-linear-gradient';

interface LogoProps {
    variant?: 'dark' | 'light' | 'gold';
    size?: number;
    showText?: boolean;
    style?: ViewStyle;
}

export const Logo: React.FC<LogoProps> = ({
    variant = 'dark',
    size = scale(160),
    showText = true,
    style
}) => {
    const tintColor = variant === 'light' ? theme.colors.white : variant === 'gold' ? theme.colors.brand.gold : theme.colors.black;

    return (
        <View style={[styles.container, style]}>
            {variant === 'gold' && (
                <View style={[styles.glow, { width: size, height: (size * 45) / 160 }]} />
            )}
            <Image
                source={{ uri: 'https://soorajchhabria16-coder.github.io/sungat-platform/sungat-logo.png' }}
                style={[
                    styles.logo,
                    { width: size, height: (size * 45) / 160 },
                    { tintColor }
                ] as ImageStyle}
                resizeMode="contain"
            />
            {showText && (
                <View style={[styles.decorationContainer, { width: size }]}>
                    <LinearGradient
                        colors={['transparent', tintColor, 'transparent']}
                        start={{ x: 0, y: 0.5 }}
                        end={{ x: 1, y: 0.5 }}
                        style={styles.line}
                    />
                </View>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        position: 'relative',
    },
    logo: {
        zIndex: 2,
    },
    glow: {
        position: 'absolute',
        backgroundColor: theme.colors.brand.gold,
        opacity: 0.15,
        borderRadius: scale(20),
        transform: [{ scale: 1.2 }],
        zIndex: 1,
    },
    decorationContainer: {
        alignItems: 'center',
        marginTop: scale(4),
    },
    line: {
        width: '40%',
        height: 1.5,
        opacity: 0.6,
    }
});
