// src/components/common/AlbumCard.js
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { COLORS, SPACING, BORDER_RADIUS, DEFAULTS } from '../../utils/constants';

const AlbumCard = ({
    album,
    onPress,
    width = 150,
    showArtist = true,
}) => {
    return (
        <TouchableOpacity
            style={[styles.container, { width }]}
            onPress={onPress}
            activeOpacity={0.7}
        >
            <Image
                source={{ uri: album.cover_medium || album.cover || DEFAULTS.ALBUM_COVER }}
                style={[styles.cover, { width, height: width }]}
            />
            <View style={styles.info}>
                <Text style={styles.title} numberOfLines={2}>
                    {album.title}
                </Text>
                {showArtist && (
                    <Text style={styles.artist} numberOfLines={1}>
                        {album.artist?.name || 'Artista Desconocido'}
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
    cover: {
        borderRadius: BORDER_RADIUS.md,
        backgroundColor: COLORS.surface,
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
    artist: {
        color: COLORS.textSecondary,
        fontSize: 12,
    },
});

export default AlbumCard;