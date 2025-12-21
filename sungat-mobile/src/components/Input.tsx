import React from 'react';
import {
    View,
    TextInput,
    StyleSheet,
    Text,
    ViewStyle,
    TextInputProps
} from 'react-native';
import { theme } from '../theme';
import { normalizeFont, scale, verticalScale } from '../utils/responsive';

interface InputProps extends TextInputProps {
    label?: string;
    error?: string;
    containerStyle?: ViewStyle;
}

export const Input: React.FC<InputProps> = ({
    label,
    error,
    containerStyle,
    style,
    ...props
}) => {
    return (
        <View style={[styles.container, containerStyle]}>
            {label && <Text style={styles.label}>{label}</Text>}
            <TextInput
                style={[
                    styles.input,
                    error ? styles.inputError : {},
                    style
                ]}
                placeholderTextColor={theme.colors.gray[400]}
                {...props}
            />
            {error && <Text style={styles.errorText}>{error}</Text>}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        width: '100%',
        marginBottom: verticalScale(16),
    },
    label: {
        fontFamily: theme.fonts.bold,
        fontSize: normalizeFont(11),
        color: theme.colors.gray[600],
        marginBottom: verticalScale(6),
        letterSpacing: 1.5,
        textTransform: 'uppercase',
    },
    input: {
        backgroundColor: theme.colors.gray[50],
        borderWidth: 1.5,
        borderColor: theme.colors.gray[100],
        borderRadius: theme.roundness.md,
        paddingHorizontal: scale(18),
        height: verticalScale(52),
        fontSize: normalizeFont(15),
        color: theme.colors.black,
        fontFamily: theme.fonts.semibold,
    },
    inputError: {
        borderColor: theme.colors.accent.redText,
    },
    errorText: {
        fontFamily: theme.fonts.semibold,
        fontSize: normalizeFont(12),
        color: theme.colors.accent.redText,
        marginTop: verticalScale(4),
    },
});
