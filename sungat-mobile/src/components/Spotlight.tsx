import React, { useEffect, useRef } from 'react';
import { StyleSheet, View, ViewStyle, Dimensions, Animated, Easing } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const { width, height } = Dimensions.get('window');

interface SpotlightProps {
    children: React.ReactNode;
    style?: ViewStyle;
}

export const Spotlight: React.FC<SpotlightProps> = ({ children, style }) => {
    const pulseAnim = useRef(new Animated.Value(0)).current;
    const moveAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        // Breathing animation for light intensity
        Animated.loop(
            Animated.sequence([
                Animated.timing(pulseAnim, {
                    toValue: 1,
                    duration: 4000,
                    easing: Easing.inOut(Easing.sin),
                    useNativeDriver: true,
                }),
                Animated.timing(pulseAnim, {
                    toValue: 0,
                    duration: 4000,
                    easing: Easing.inOut(Easing.sin),
                    useNativeDriver: true,
                }),
            ])
        ).start();

        // Subtle slow movement of light sources
        Animated.loop(
            Animated.sequence([
                Animated.timing(moveAnim, {
                    toValue: 1,
                    duration: 15000,
                    easing: Easing.inOut(Easing.sin),
                    useNativeDriver: true,
                }),
                Animated.timing(moveAnim, {
                    toValue: 0,
                    duration: 15000,
                    easing: Easing.inOut(Easing.sin),
                    useNativeDriver: true,
                }),
            ])
        ).start();
    }, [moveAnim, pulseAnim]);

    const opacityTop = pulseAnim.interpolate({
        inputRange: [0, 1],
        outputRange: [0.05, 0.12],
    });

    const translateYTop = moveAnim.interpolate({
        inputRange: [0, 1],
        outputRange: [-20, 20],
    });

    const translateXBottom = moveAnim.interpolate({
        inputRange: [0, 1],
        outputRange: [20, -20],
    });

    return (
        <View style={[styles.container, style]}>
            <Animated.View style={[
                styles.glowTop,
                { opacity: opacityTop, transform: [{ translateY: translateYTop }] }
            ]}>
                <LinearGradient
                    colors={['rgba(255, 255, 255, 1)', 'transparent']}
                    style={StyleSheet.absoluteFill}
                    start={{ x: 0.5, y: 0 }}
                    end={{ x: 0.5, y: 1 }}
                />
            </Animated.View>

            <Animated.View style={[
                styles.glowBottom,
                { opacity: opacityTop, transform: [{ translateX: translateXBottom }] }
            ]}>
                <LinearGradient
                    colors={['rgba(255, 255, 255, 0.8)', 'transparent']}
                    style={StyleSheet.absoluteFill}
                    start={{ x: 0.5, y: 1 }}
                    end={{ x: 0.5, y: 0 }}
                />
            </Animated.View>

            <View style={styles.content}>
                {children}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000',
    },
    glowTop: {
        position: 'absolute',
        top: -height * 0.2,
        left: -width * 0.2,
        width: width * 1.4,
        height: height * 0.6,
        borderRadius: width * 0.7,
    },
    glowBottom: {
        position: 'absolute',
        bottom: -height * 0.2,
        right: -width * 0.2,
        width: width * 1.4,
        height: height * 0.6,
        borderRadius: width * 0.7,
    },
    content: {
        flex: 1,
    },
});
