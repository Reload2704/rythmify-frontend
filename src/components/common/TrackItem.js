import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useFavorites } from '../../hooks/useFavorites';
import AddToPlaylistModal from './AddToPlaylistModal';
import { COLORS, SPACING, BORDER_RADIUS, DEFAULTS } from '../../utils/constants';
import { formatDuration } from '../../utils/helpers';

const TrackItem = ({
    track,
    onPress,
    onMorePress = null,
    isPlaying = false,
    showCover = true,
    showArtist = true,
    showDuration = true,
    showNumber = false,
    number = null,
    showActions = true, // Nueva prop
}) => {
    const { isFavorite, toggleFavorite } = useFavorites();
    const [showPlaylistModal, setShowPlaylistModal] = useState(false);
    const [loadingFavorite, setLoadingFavorite] = useState(false);

    const trackId = track.id || track.deezerTrackId;
    const isTrackFavorite = isFavorite(trackId);

    const handleFavoritePress = async (e) => {
        e.stopPropagation();
        try {
            setLoadingFavorite(true);
            await toggleFavorite(track);
        } catch (error) {
            Alert.alert('Error', 'No se pudo actualizar favoritos');
        } finally {
            setLoadingFavorite(false);
        }
    };

    const handleAddToPlaylist = (e) => {
        e.stopPropagation();
        setShowPlaylistModal(true);
    };

    return (
        <>
            <TouchableOpacity
                style={styles.container}
                onPress={onPress}
                activeOpacity={0.7}
            >
                {/* Número o Cover */}
                {showNumber && number ? (
                    <View style={styles.numberContainer}>
                        <Text style={styles.number}>{number}</Text>
                    </View>
                ) : showCover ? (
                    <Image
                        source={{ uri: track.cover || track.album?.cover_medium || DEFAULTS.ALBUM_COVER }}
                        style={styles.cover}
                    />
                ) : null}

                {/* Indicador de reproducción */}
                {isPlaying && (
                    <View style={styles.playingIndicator}>
                        <Ionicons name="volume-high" size={16} color={COLORS.primary} />
                    </View>
                )}

                {/* Información de la canción */}
                <View style={styles.info}>
                    <Text
                        style={[styles.title, isPlaying && styles.titlePlaying]}
                        numberOfLines={1}
                    >
                        {track.title}
                    </Text>
                    {showArtist && (
                        <Text style={styles.artist} numberOfLines={1}>
                            {track.artist?.name || track.artist || 'Artista Desconocido'}
                        </Text>
                    )}
                </View>

                {/* Duración */}
                {showDuration && track.duration && (
                    <Text style={styles.duration}>
                        {formatDuration(track.duration * 1000)}
                    </Text>
                )}

                {/* Botones de acción */}
                {showActions && (
                    <View style={styles.actions}>
                        {/* Botón de favorito */}
                        <TouchableOpacity
                            style={styles.actionButton}
                            onPress={handleFavoritePress}
                            disabled={loadingFavorite}
                        >
                            <Ionicons
                                name={isTrackFavorite ? 'heart' : 'heart-outline'}
                                size={22}
                                color={isTrackFavorite ? COLORS.primary : COLORS.textSecondary}
                            />
                        </TouchableOpacity>

                        {/* Botón de agregar a playlist */}
                        <TouchableOpacity
                            style={styles.actionButton}
                            onPress={handleAddToPlaylist}
                        >
                            <Ionicons name="add-circle-outline" size={22} color={COLORS.textSecondary} />
                        </TouchableOpacity>
                    </View>
                )}

                {/* Botón de más opciones (legacy) */}
                {onMorePress && (
                    <TouchableOpacity
                        style={styles.moreButton}
                        onPress={(e) => {
                            e.stopPropagation();
                            onMorePress(track);
                        }}
                    >
                        <Ionicons name="ellipsis-horizontal" size={20} color={COLORS.textSecondary} />
                    </TouchableOpacity>
                )}
            </TouchableOpacity>

            {/* Modal de agregar a playlist */}
            <AddToPlaylistModal
                visible={showPlaylistModal}
                onClose={() => setShowPlaylistModal(false)}
                track={track}
            />
        </>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: SPACING.sm,
        paddingHorizontal: SPACING.md,
    },
    numberContainer: {
        width: 40,
        alignItems: 'center',
        marginRight: SPACING.sm,
    },
    number: {
        color: COLORS.textSecondary,
        fontSize: 14,
        fontWeight: '600',
    },
    cover: {
        width: 48,
        height: 48,
        borderRadius: BORDER_RADIUS.sm,
        marginRight: SPACING.sm,
    },
    playingIndicator: {
        position: 'absolute',
        left: SPACING.md + 16,
        top: '50%',
        marginTop: -8,
        zIndex: 1,
    },
    info: {
        flex: 1,
        marginRight: SPACING.sm,
    },
    title: {
        color: COLORS.text,
        fontSize: 16,
        fontWeight: '500',
        marginBottom: 2,
    },
    titlePlaying: {
        color: COLORS.primary,
    },
    artist: {
        color: COLORS.textSecondary,
        fontSize: 14,
    },
    duration: {
        color: COLORS.textSecondary,
        fontSize: 14,
        marginRight: SPACING.sm,
    },
    actions: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    actionButton: {
        padding: SPACING.xs,
        marginLeft: SPACING.xs,
    },
    moreButton: {
        padding: SPACING.sm,
    },
});

export default TrackItem;