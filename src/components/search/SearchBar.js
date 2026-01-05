// src/components/search/SearchBar.js
import React from 'react';
import { View, TextInput, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING, BORDER_RADIUS } from '../../utils/constants';

const SearchBar = ({
    value,
    onChangeText,
    onClear,
    placeholder = 'Buscar canciones, artistas, álbumes...',
    autoFocus = false,
}) => {
    return (
        <View style={styles.container}>
            <Ionicons name="search" size={20} color={COLORS.textSecondary} style={styles.icon} />

            <TextInput
                style={styles.input}
                value={value}
                onChangeText={onChangeText}
                placeholder={placeholder}
                placeholderTextColor={COLORS.textTertiary}
                autoCapitalize="none"
                autoCorrect={false}
                autoFocus={autoFocus}
            />

            {value.length > 0 && (
                <TouchableOpacity onPress={onClear} style={styles.clearButton}>
                    <Ionicons name="close-circle" size={20} color={COLORS.textSecondary} />
                </TouchableOpacity>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.surface,
        borderRadius: BORDER_RADIUS.md,
        paddingHorizontal: SPACING.md,
        marginHorizontal: SPACING.md,
        marginVertical: SPACING.sm,
    },
    icon: {
        marginRight: SPACING.sm,
    },
    input: {
        flex: 1,
        color: COLORS.text,
        fontSize: 16,
        paddingVertical: SPACING.md,
    },
    clearButton: {
        padding: SPACING.xs,
    },
});

export default SearchBar;