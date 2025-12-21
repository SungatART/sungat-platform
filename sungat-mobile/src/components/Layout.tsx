import React from 'react';
import { View, StyleSheet, ViewProps, Platform } from 'react-native';
import { isWideScreen, isTablet, isLargeTablet } from '../utils/responsive';
import { theme } from '../theme';

interface LayoutProps extends ViewProps {
    children: React.ReactNode;
    centered?: boolean;
}

/**
 * Layout component that provides a consistent max-width and centering for wide screens (Web/Tablet).
 * This mimics the responsive behavior of modern web applications.
 */
export const Layout: React.FC<LayoutProps> = ({ children, style, centered = true, ...props }) => {
    const containerStyle = [
        styles.container,
        isWideScreen && centered && styles.centered,
        style,
    ];

    return (
        <View style={containerStyle} {...props}>
            <View style={[styles.innerContent, isWideScreen && styles.innerWide]}>
                {children}
            </View>
        </View>
    );
};

const MAX_CONTENT_WIDTH_MOBILE = 600;
const MAX_CONTENT_WIDTH_TABLET = 768;
const MAX_CONTENT_WIDTH_LARGE = 1024;

const getMaxWidth = () => {
  if (isLargeTablet) return MAX_CONTENT_WIDTH_LARGE;
  if (isTablet) return MAX_CONTENT_WIDTH_TABLET;
  if (isWideScreen) return MAX_CONTENT_WIDTH_MOBILE;
  return '100%';
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.white,
    },
    centered: {
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: Platform.OS === 'web' ? theme.colors.gray[50] : theme.colors.white,
    },
    innerContent: {
        flex: 1,
        width: '100%',
    },
    innerWide: {
        maxWidth: getMaxWidth(),
        alignSelf: 'center',
        backgroundColor: theme.colors.white,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.1,
        shadowRadius: 20,
        elevation: 5,
    },
});
