import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    Image,
    TouchableOpacity,
    Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useDeezer } from '../../hooks/useDeezer';
import { usePlayer } from '../../hooks/usePlayer';
import Loading from '../../components/common/Loading';
import ErrorMessage from '../../components/common/ErrorMessage';
import TrackItem from '../../components/common/TrackItem';
import { COLORS, SPACING, BORDER_RADIUS } from '../../utils/constants';
import { formatDate } from '../../utils/helpers';

const AlbumDetailScreen = ({ route, navigation }) => {
    const { albumId } = route.params;
    const { getAlbum, loading, error } = useDeezer();
    const { playTrack, currentTrack } = usePlayer();

    const [album, setAlbum] = useState(null);

    useEffect(() => {
        loadAlbum();
    }, [albumId]);

    const loadAlbum = async () => {
        try {
            const data = await getAlbum(albumId);
            setAlbum(data);

            // Actualizar título de navegación
            if (data?.title) {
                navigation.setOptions({ title: data.title });
            }
        } catch (err) {
            console.error('Error loading album:', err);
        }
    };

    const handlePlayAll = () => {
        if (album?.tracks?.data && album.tracks.data.length > 0) {
            playTrack(album.tracks.data[0], album.tracks.data, 0);
        }
    };

    const handleTrackPress = (track) => {
        const trackIndex = album.tracks.data.findIndex(t => t.id === track.id);
        playTrack(track, album.tracks.data, trackIndex);
    };

    const handleArtistPress = () => {
        if (album?.artist?.id) {
            navigation.push('ArtistDetail', { artistId: album.artist.id });
        }
    };

    if (loading && !album) {
        return <Loading text="Cargando álbum..." />;
    }

    if (error && !album) {
        return <ErrorMessage message={error} onRetry={loadAlbum} />;
    }

    if (!album) {
        return <ErrorMessage message="Álbum no encontrado" />;
    }

    const totalDuration = album.tracks?.data?.reduce(
        (sum, track) => sum + track.duration,
        0
    ) || 0;
    const totalMinutes = Math.floor(totalDuration / 60);

    return (
        <SafeAreaView style={styles.container} edges={['bottom']}>
            <ScrollView showsVerticalScrollIndicator={false}>
                {/* Album Cover & Info */}
                <View style={styles.header}>
                    <Image
                        source={{ uri: album.cover_big || album.cover_xl }}
                        style={styles.cover}
                    />

                    <Text style={styles.title}>{album.title}</Text>

                    <TouchableOpacity onPress={handleArtistPress}>
                        <Text style={styles.artist}>{album.artist?.name}</Text>
                    </TouchableOpacity>

                    <View style={styles.metadata}>
                        <Text style={styles.metadataText}>
                            {album.release_date ? formatDate(album.release_date) : 'Año desconocido'}
                        </Text>
                        <Text style={styles.metadataText}> • </Text>
                        <Text style={styles.metadataText}>
                            {album.tracks?.data?.length || 0} canciones
                        </Text>
                        <Text style={styles.metadataText}> • </Text>
                        <Text style={styles.metadataText}>{totalMinutes} min</Text>
                    </View>

                    {/* Action Buttons */}
                    <View style={styles.actions}>
                        <TouchableOpacity style={styles.playButton} onPress={handlePlayAll}>
                            <Ionicons name="play" size={28} color={COLORS.text} />
                            <Text style={styles.playButtonText}>Reproducir</Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.iconButton}>
                            <Ionicons name="heart-outline" size={28} color={COLORS.text} />
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.iconButton}>
                            <Ionicons name="share-outline" size={28} color={COLORS.text} />
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Track List */}
                <View style={styles.trackList}>
                    {album.tracks?.data?.map((track, index) => (
                        <TrackItem
                            key={track.id}
                            track={track}
                            onPress={() => handleTrackPress(track)}
                            isPlaying={currentTrack?.id === track.id}
                            showNumber
                            number={index + 1}
                            showCover={false}
                        />
                    ))}
                </View>

                {/* Album Info */}
                {album.label && (
                    <View style={styles.infoSection}>
                        <Text style={styles.infoLabel}>Sello discográfico</Text>
                        <Text style={styles.infoValue}>{album.label}</Text>
                    </View>
                )}

                {/* Spacing for mini player */}
                <View style={{ height: 100 }} />
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    header: {
        alignItems: 'center',
        paddingTop: SPACING.lg,
        paddingHorizontal: SPACING.md,
    },
    cover: {
        width: 250,
        height: 250,
        borderRadius: BORDER_RADIUS.md,
        marginBottom: SPACING.lg,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: COLORS.text,
        textAlign: 'center',
        marginBottom: SPACING.xs,
    },
    artist: {
        fontSize: 18,
        color: COLORS.primary,
        textAlign: 'center',
        marginBottom: SPACING.sm,
    },
    metadata: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: SPACING.lg,
    },
    metadataText: {
        fontSize: 14,
        color: COLORS.textSecondary,
    },
    actions: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: SPACING.xl,
    },
    playButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.primary,
        paddingVertical: SPACING.sm,
        paddingHorizontal: SPACING.xl,
        borderRadius: BORDER_RADIUS.full,
        marginRight: SPACING.md,
    },
    playButtonText: {
        color: COLORS.text,
        fontSize: 16,
        fontWeight: '600',
        marginLeft: SPACING.sm,
    },
    iconButton: {
        padding: SPACING.sm,
        marginHorizontal: SPACING.xs,
    },
    trackList: {
        marginTop: SPACING.md,
    },
    infoSection: {
        paddingHorizontal: SPACING.md,
        paddingVertical: SPACING.lg,
    },
    infoLabel: {
        fontSize: 14,
        color: COLORS.textSecondary,
        marginBottom: SPACING.xs,
    },
    infoValue: {
        fontSize: 16,
        color: COLORS.text,
    },
});

export default AlbumDetailScreen;