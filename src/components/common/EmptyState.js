// src/components/common/EmptyState.js
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING } from '../../utils/constants';

const EmptyState = ({
    icon = 'musical-notes-outline',
    title = 'No hay contenido',
    message = 'Aún no tienes nada aquí',
}) => {
    return (
        <View style={styles.container}>
            <Ionicons name={icon} size={80} color={COLORS.textTertiary} />
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.message}>{message}</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: SPACING.xl,
    },
    title: {
        marginTop: SPACING.lg,
        color: COLORS.text,
        fontSize: 20,
        fontWeight: '600',
        textAlign: 'center',
    },
    message: {
        marginTop: SPACING.sm,
        color: COLORS.textSecondary,
        fontSize: 14,
        textAlign: 'center',
    },
});

export default EmptyState;