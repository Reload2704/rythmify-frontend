// src/components/common/ErrorMessage.js
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING } from '../../utils/constants';

const ErrorMessage = ({
    message = 'Ha ocurrido un error',
    onRetry = null,
    icon = 'alert-circle-outline'
}) => {
    return (
        <View style={styles.container}>
            <Ionicons name={icon} size={64} color={COLORS.error} />
            <Text style={styles.message}>{message}</Text>
            {onRetry && (
                <TouchableOpacity style={styles.retryButton} onPress={onRetry}>
                    <Text style={styles.retryText}>Reintentar</Text>
                </TouchableOpacity>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: COLORS.background,
        paddingHorizontal: SPACING.xl,
    },
    message: {
        marginTop: SPACING.lg,
        color: COLORS.text,
        fontSize: 16,
        textAlign: 'center',
    },
    retryButton: {
        marginTop: SPACING.lg,
        paddingVertical: SPACING.sm,
        paddingHorizontal: SPACING.xl,
        backgroundColor: COLORS.primary,
        borderRadius: 24,
    },
    retryText: {
        color: COLORS.text,
        fontSize: 16,
        fontWeight: '600',
    },
});

export default ErrorMessage;