// src/components/common/CustomButton.js
import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { COLORS, SPACING, BORDER_RADIUS } from '../../utils/constants';

const CustomButton = ({
    title,
    onPress,
    variant = 'primary', // 'primary', 'secondary', 'outline'
    disabled = false,
    loading = false,
    style = {},
    textStyle = {},
}) => {
    const getButtonStyle = () => {
        if (disabled) return styles.buttonDisabled;

        switch (variant) {
            case 'secondary':
                return styles.buttonSecondary;
            case 'outline':
                return styles.buttonOutline;
            default:
                return styles.buttonPrimary;
        }
    };

    const getTextStyle = () => {
        switch (variant) {
            case 'outline':
                return styles.textOutline;
            default:
                return styles.text;
        }
    };

    return (
        <TouchableOpacity
            style={[styles.button, getButtonStyle(), style]}
            onPress={onPress}
            disabled={disabled || loading}
            activeOpacity={0.8}
        >
            {loading ? (
                <ActivityIndicator color={variant === 'outline' ? COLORS.primary : COLORS.text} />
            ) : (
                <Text style={[getTextStyle(), textStyle]}>{title}</Text>
            )}
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    button: {
        paddingVertical: SPACING.md,
        paddingHorizontal: SPACING.xl,
        borderRadius: BORDER_RADIUS.full,
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: 48,
    },
    buttonPrimary: {
        backgroundColor: COLORS.primary,
    },
    buttonSecondary: {
        backgroundColor: COLORS.surface,
    },
    buttonOutline: {
        backgroundColor: 'transparent',
        borderWidth: 1,
        borderColor: COLORS.primary,
    },
    buttonDisabled: {
        backgroundColor: COLORS.surface,
        opacity: 0.5,
    },
    text: {
        color: COLORS.text,
        fontSize: 16,
        fontWeight: '600',
    },
    textOutline: {
        color: COLORS.primary,
        fontSize: 16,
        fontWeight: '600',
    },
});

export default CustomButton;