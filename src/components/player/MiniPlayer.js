import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { usePlayer } from '../../hooks/usePlayer';
import FullScreenPlayer from './FullScreenPlayer';
import { COLORS, SPACING, BORDER_RADIUS, DEFAULTS } from '../../utils/constants';

const MiniPlayer = () => {
    const {
        currentTrack,
        isPlaying,
        togglePlayPause,
        playNext,
        position,
        duration,
    } = usePlayer();

    const [showFullScreen, setShowFullScreen] = useState(false);

    // No mostrar si no hay canción
    if (!currentTrack) return null;

    const progress = duration > 0 ? (position / duration) * 100 : 0;

    return (
        <>
            <TouchableOpacity
                style={styles.container}
                onPress={() => setShowFullScreen(true)}
                activeOpacity={0.9}
            >
                {/* Barra de progreso */}
                <View style={styles.progressBar}>
                    <View style={[styles.progressFill, { width: `${progress}%` }]} />
                </View>

                <View style={styles.content}>
                    {/* Cover e Info */}
                    <View style={styles.leftSection}>
                        <Image
                            source={{
                                uri: currentTrack.cover ||
                                    currentTrack.album?.cover_small ||
                                    DEFAULTS.ALBUM_COVER
                            }}
                            style={styles.cover}
                        />
                        <View style={styles.info}>
                            <Text style={styles.title} numberOfLines={1}>
                                {currentTrack.title}
                            </Text>
                            <Text style={styles.artist} numberOfLines={1}>
                                {currentTrack.artist?.name || currentTrack.artist || 'Artista Desconocido'}
                            </Text>
                        </View>
                    </View>

                    {/* Controles */}
                    <View style={styles.controls}>
                        <TouchableOpacity
                            style={styles.controlButton}
                            onPress={(e) => {
                                e.stopPropagation();
                                togglePlayPause();
                            }}
                        >
                            <Ionicons
                                name={isPlaying ? 'pause' : 'play'}
                                size={28}
                                color={COLORS.text}
                            />
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={styles.controlButton}
                            onPress={(e) => {
                                e.stopPropagation();
                                playNext();
                            }}
                        >
                            <Ionicons
                                name="play-skip-forward"
                                size={24}
                                color={COLORS.text}
                            />
                        </TouchableOpacity>
                    </View>
                </View>
            </TouchableOpacity>

            {/* Full Screen Player */}
            <FullScreenPlayer
                visible={showFullScreen}
                onClose={() => setShowFullScreen(false)}
            />
        </>
    );
};

const styles = StyleSheet.create({
    container: {
        position: 'absolute',
        bottom: 60,
        left: 0,
        right: 0,
        backgroundColor: COLORS.surface,
        borderTopWidth: 1,
        borderTopColor: COLORS.border,
    },
    progressBar: {
        height: 2,
        backgroundColor: COLORS.border,
    },
    progressFill: {
        height: '100%',
        backgroundColor: COLORS.primary,
    },
    content: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: SPACING.md,
        paddingVertical: SPACING.sm,
    },
    leftSection: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        marginRight: SPACING.md,
    },
    cover: {
        width: 48,
        height: 48,
        borderRadius: BORDER_RADIUS.sm,
        marginRight: SPACING.sm,
    },
    info: {
        flex: 1,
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
    controls: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    controlButton: {
        padding: SPACING.xs,
        marginLeft: SPACING.sm,
    },
});

export default MiniPlayer;