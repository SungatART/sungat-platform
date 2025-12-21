import React from 'react';
import { StyleSheet, View, ViewStyle, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const { width, height } = Dimensions.get('window');

interface SpotlightProps {
    children: React.ReactNode;
    style?: ViewStyle;
}

export const Spotlight: React.FC<SpotlightProps> = ({ children, style }) => {
    return (
        <View style={[styles.container, style]}>
            <LinearGradient
                colors={['rgba(255, 255, 255, 0.08)', 'transparent']}
                style={styles.glowTop}
                start={{ x: 0.5, y: 0 }}
                end={{ x: 0.5, y: 1 }}
            />
            <LinearGradient
                colors={['rgba(255, 255, 255, 0.05)', 'transparent']}
                style={styles.glowBottom}
                start={{ x: 0.5, y: 1 }}
                end={{ x: 0.5, y: 0 }}
            />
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
