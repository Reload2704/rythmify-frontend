import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    Image,
    TouchableOpacity,
    Modal,
    Animated,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { usePlayer } from '../../hooks/usePlayer';
import PlayerControls from './PlayerControls';
import { COLORS, SPACING, BORDER_RADIUS, DEFAULTS } from '../../utils/constants';
import { formatDuration } from '../../utils/helpers';
import { useFavorites } from '../../hooks/useFavorites';
import { Alert } from 'react-native';

const FullScreenPlayer = ({ visible, onClose }) => {
    const {
        currentTrack,
        isPlaying,
        position,
        duration,
        togglePlayPause,
        playNext,
        playPrevious,
        seekTo,
        repeatMode,
        toggleRepeat,
        isShuffled,
        toggleShuffle,
    } = usePlayer();

    const { isFavorite, toggleFavorite } = useFavorites();
    const [loadingFavorite, setLoadingFavorite] = useState(false);

    const trackId = currentTrack?.id || currentTrack?.deezerTrackId;
    const isTrackFavorite = isFavorite(trackId);

    const handleToggleFavorite = async () => {
        try {
            setLoadingFavorite(true);
            await toggleFavorite(currentTrack);
        } catch (error) {
            Alert.alert('Error', 'No se pudo actualizar favoritos');
        } finally {
            setLoadingFavorite(false);
        }
    };

    if (!currentTrack) return null;

    const progress = duration > 0 ? position / duration : 0;

    const handleSeek = (value) => {
        const newPosition = value * duration;
        seekTo(newPosition);
    };

    return (
        <Modal
            visible={visible}
            animationType="slide"
            presentationStyle="fullScreen"
            onRequestClose={onClose}
        >
            <View style={styles.container}>
                {/* Header */}
                <View style={styles.header}>
                    <TouchableOpacity onPress={onClose} style={styles.closeButton}>
                        <Ionicons name="chevron-down" size={28} color={COLORS.text} />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>Reproduciendo</Text>
                    <TouchableOpacity style={styles.moreButton}>
                        <Ionicons name="ellipsis-vertical" size={24} color={COLORS.text} />
                    </TouchableOpacity>
                </View>

                {/* Album Art */}
                <View style={styles.albumArtContainer}>
                    <Image
                        source={{
                            uri:
                                currentTrack.cover ||
                                currentTrack.album?.cover_big ||
                                currentTrack.album?.cover_xl ||
                                DEFAULTS.ALBUM_COVER,
                        }}
                        style={styles.albumArt}
                    />
                </View>

                {/* Track Info */}
                <View style={styles.trackInfo}>
                    <Text style={styles.trackTitle} numberOfLines={1}>
                        {currentTrack.title}
                    </Text>
                    <Text style={styles.trackArtist} numberOfLines={1}>
                        {currentTrack.artist?.name || currentTrack.artist || 'Artista Desconocido'}
                    </Text>
                </View>

                {/* Progress Bar */}
                <View style={styles.progressContainer}>
                    <View style={styles.progressBar}>
                        <View style={[styles.progressFill, { width: `${progress * 100}%` }]} />
                        <View
                            style={[
                                styles.progressThumb,
                                { left: `${Math.max(0, Math.min(100, progress * 100))}%` },
                            ]}
                        />
                    </View>
                    <View style={styles.timeContainer}>
                        <Text style={styles.timeText}>{formatDuration(position)}</Text>
                        <Text style={styles.timeText}>{formatDuration(duration)}</Text>
                    </View>
                </View>

                {/* Player Controls */}
                <View style={styles.controlsContainer}>
                    <PlayerControls
                        isPlaying={isPlaying}
                        onPlayPause={togglePlayPause}
                        onNext={playNext}
                        onPrevious={playPrevious}
                        repeatMode={repeatMode}
                        onRepeat={toggleRepeat}
                        isShuffled={isShuffled}
                        onShuffle={toggleShuffle}
                        size="large"
                    />
                </View>

                {/* Action Buttons */}
                <View style={styles.actionButtons}>
                    <TouchableOpacity
                        style={styles.actionButton}
                        onPress={handleToggleFavorite}
                        disabled={loadingFavorite}
                    >
                        <Ionicons
                            name={isTrackFavorite ? 'heart' : 'heart-outline'}
                            size={28}
                            color={isTrackFavorite ? COLORS.primary : COLORS.text}
                        />
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.actionButton}>
                        <Ionicons name="share-outline" size={28} color={COLORS.text} />
                    </TouchableOpacity>
                </View>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
        paddingTop: SPACING.xl,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: SPACING.md,
        paddingVertical: SPACING.sm,
    },
    closeButton: {
        padding: SPACING.xs,
    },
    headerTitle: {
        fontSize: 14,
        color: COLORS.textSecondary,
        fontWeight: '600',
    },
    moreButton: {
        padding: SPACING.xs,
    },
    albumArtContainer: {
        alignItems: 'center',
        marginTop: SPACING.xl,
        marginBottom: SPACING.xl,
    },
    albumArt: {
        width: 320,
        height: 320,
        borderRadius: BORDER_RADIUS.lg,
    },
    trackInfo: {
        paddingHorizontal: SPACING.xl,
        marginBottom: SPACING.xl,
    },
    trackTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: COLORS.text,
        marginBottom: SPACING.xs,
        textAlign: 'center',
    },
    trackArtist: {
        fontSize: 18,
        color: COLORS.textSecondary,
        textAlign: 'center',
    },
    progressContainer: {
        paddingHorizontal: SPACING.xl,
        marginBottom: SPACING.lg,
    },
    progressBar: {
        height: 4,
        backgroundColor: COLORS.surface,
        borderRadius: 2,
        position: 'relative',
        marginBottom: SPACING.sm,
    },
    progressFill: {
        height: '100%',
        backgroundColor: COLORS.primary,
        borderRadius: 2,
    },
    progressThumb: {
        position: 'absolute',
        top: -6,
        width: 16,
        height: 16,
        borderRadius: 8,
        backgroundColor: COLORS.primary,
        marginLeft: -8,
    },
    timeContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    timeText: {
        fontSize: 12,
        color: COLORS.textSecondary,
    },
    controlsContainer: {
        marginBottom: SPACING.xl,
    },
    actionButtons: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: SPACING.xl,
    },
    actionButton: {
        padding: SPACING.sm,
    },
});

export default FullScreenPlayer;