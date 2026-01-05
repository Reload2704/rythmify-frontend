// src/components/playlist/PlaylistCard.js
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING, BORDER_RADIUS, DEFAULTS } from '../../utils/constants';

const PlaylistCard = ({
    playlist,
    onPress,
    width = 150,
    showTrackCount = true,
}) => {
    const trackCount = playlist.tracks?.length || playlist.trackCount || 0;

    return (
        <TouchableOpacity
            style={[styles.container, { width }]}
            onPress={onPress}
            activeOpacity={0.7}
        >
            <View style={[styles.coverContainer, { width, height: width }]}>
                {playlist.coverImage ? (
                    <Image
                        source={{ uri: playlist.coverImage }}
                        style={styles.cover}
                    />
                ) : (
                    <View style={[styles.coverPlaceholder, { width, height: width }]}>
                        <Ionicons name="musical-notes" size={48} color={COLORS.textSecondary} />
                    </View>
                )}
            </View>

            <View style={styles.info}>
                <Text style={styles.title} numberOfLines={2}>
                    {playlist.name}
                </Text>
                {showTrackCount && (
                    <Text style={styles.trackCount}>
                        {trackCount} {trackCount === 1 ? 'canción' : 'canciones'}
                    </Text>
                )}
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        marginRight: SPACING.md,
    },
    coverContainer: {
        borderRadius: BORDER_RADIUS.md,
        overflow: 'hidden',
    },
    cover: {
        width: '100%',
        height: '100%',
    },
    coverPlaceholder: {
        backgroundColor: COLORS.surface,
        justifyContent: 'center',
        alignItems: 'center',
    },
    info: {
        marginTop: SPACING.sm,
    },
    title: {
        color: COLORS.text,
        fontSize: 14,
        fontWeight: '600',
        marginBottom: 2,
    },
    trackCount: {
        color: COLORS.textSecondary,
        fontSize: 12,
    },
});

export default PlaylistCard;