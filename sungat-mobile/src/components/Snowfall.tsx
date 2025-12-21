import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated, Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

const FLAKE_COUNT = 30;

export const Snowfall = () => {
    const flakes = useRef(
        Array.from({ length: FLAKE_COUNT }).map(() => ({
            x: Math.random() * width,
            y: new Animated.Value(-20),
            size: Math.random() * 4 + 2,
            speed: Math.random() * 3000 + 4000,
            delay: Math.random() * 5000,
            opacity: Math.random() * 0.5 + 0.3,
        }))
    ).current;

    useEffect(() => {
        flakes.forEach((flake) => {
            const animate = () => {
                flake.y.setValue(-20);
                Animated.sequence([
                    Animated.delay(flake.delay),
                    Animated.timing(flake.y, {
                        toValue: height + 20,
                        duration: flake.speed,
                        useNativeDriver: true,
                    }),
                ]).start(() => animate());
            };
            animate();
        });
    }, [flakes]);

    return (
        <View style={StyleSheet.absoluteFill} pointerEvents="none">
            {flakes.map((flake, index) => (
                <Animated.View
                    key={index}
                    style={[
                        styles.flake,
                        {
                            left: flake.x,
                            width: flake.size,
                            height: flake.size,
                            borderRadius: flake.size / 2,
                            opacity: flake.opacity,
                            transform: [{ translateY: flake.y }],
                        },
                    ]}
                />
            ))}
        </View>
    );
};

const styles = StyleSheet.create({
    flake: {
        position: 'absolute',
        backgroundColor: '#FFF',
        shadowColor: '#FFF',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.8,
        shadowRadius: 2,
    },
});
