import React from 'react';
import { View, Image, StyleSheet, ViewStyle, ImageStyle } from 'react-native';
import { theme } from '../theme';
import { scale } from '../utils/responsive';
import { LinearGradient } from 'expo-linear-gradient';
import Svg, { Path, Circle } from 'react-native-svg';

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
            <View style={{ position: 'relative' }}>
                <Image
                    source={{ uri: 'https://soorajchhabria16-coder.github.io/sungat-platform/sungat-logo.png' }}
                    style={[
                        styles.logo,
                        { width: size, height: (size * 45) / 160 },
                        { tintColor }
                    ] as ImageStyle}
                    resizeMode="contain"
                />

                {/* Christmas Hat Overlay */}
                <View style={[styles.hatContainer, { width: size * 0.3, height: size * 0.3, right: -size * 0.05, top: -size * 0.1 }]}>
                    <Svg width="100%" height="100%" viewBox="0 0 100 100">
                        <Path
                            d="M30,15 L70,15 C75,15 80,20 80,25 L80,35 C80,40 75,45 70,45 L30,45 C25,45 20,40 20,35 L20,25 C20,20 25,15 30,15Z"
                            fill="#E53935"
                            stroke="#B71C1C"
                            strokeWidth="3"
                        />
                        <Path
                            d="M20,45 L80,45 L80,50 C80,52 78,55 75,55 L25,55 C23,55 20,52 20,50 L20,45Z"
                            fill="#C62828"
                            stroke="#B71C1C"
                            strokeWidth="3"
                        />
                        <Circle cx="70" cy="25" r="5" fill="white" />
                        <Circle cx="60" cy="25" r="5" fill="white" />
                        <Circle cx="50" cy="25" r="5" fill="white" />
                        <Circle cx="40" cy="25" r="5" fill="white" />
                        <Circle cx="30" cy="25" r="5" fill="white" />
                    </Svg>
                </View>
            </View>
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
    hatContainer: {
        position: 'absolute',
        zIndex: 3,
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
