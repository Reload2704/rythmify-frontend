import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    Image,
    TouchableOpacity,
    FlatList,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useDeezer } from '../../hooks/useDeezer';
import { usePlayer } from '../../hooks/usePlayer';
import Loading from '../../components/common/Loading';
import ErrorMessage from '../../components/common/ErrorMessage';
import TrackItem from '../../components/common/TrackItem';
import AlbumCard from '../../components/common/AlbumCard';
import { COLORS, SPACING, BORDER_RADIUS } from '../../utils/constants';
import { formatCompactNumber } from '../../utils/helpers';

const ArtistDetailScreen = ({ route, navigation }) => {
    const { artistId } = route.params;
    const { getArtist, getArtistTopTracks, loading, error } = useDeezer();
    const { playTrack, currentTrack } = usePlayer();

    const [artist, setArtist] = useState(null);
    const [topTracks, setTopTracks] = useState([]);

    useEffect(() => {
        loadArtist();
    }, [artistId]);

    const loadArtist = async () => {
        try {
            const [artistData, topTracksData] = await Promise.all([
                getArtist(artistId),
                getArtistTopTracks(artistId, 10),
            ]);

            setArtist(artistData);
            setTopTracks(topTracksData?.data || []);

            // Actualizar título de navegación
            if (artistData?.name) {
                navigation.setOptions({ title: artistData.name });
            }
        } catch (err) {
            console.error('Error loading artist:', err);
        }
    };

    const handlePlayAll = () => {
        if (topTracks.length > 0) {
            playTrack(topTracks[0], topTracks, 0);
        }
    };

    const handleTrackPress = (track) => {
        const trackIndex = topTracks.findIndex(t => t.id === track.id);
        playTrack(track, topTracks, trackIndex);
    };

    if (loading && !artist) {
        return <Loading text="Cargando artista..." />;
    }

    if (error && !artist) {
        return <ErrorMessage message={error} onRetry={loadArtist} />;
    }

    if (!artist) {
        return <ErrorMessage message="Artista no encontrado" />;
    }

    return (
        <SafeAreaView style={styles.container} edges={['bottom']}>
            <ScrollView showsVerticalScrollIndicator={false}>
                {/* Artist Header */}
                <View style={styles.header}>
                    <Image
                        source={{ uri: artist.picture_big || artist.picture_xl }}
                        style={styles.picture}
                    />

                    <Text style={styles.name}>{artist.name}</Text>

                    {artist.nb_fan && (
                        <Text style={styles.fans}>
                            {formatCompactNumber(artist.nb_fan)} seguidores
                        </Text>
                    )}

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

                {/* Top Tracks */}
                {topTracks.length > 0 && (
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Canciones Populares</Text>
                        {topTracks.map((track, index) => (
                            <TrackItem
                                key={track.id}
                                track={track}
                                onPress={() => handleTrackPress(track)}
                                isPlaying={currentTrack?.id === track.id}
                                showNumber
                                number={index + 1}
                            />
                        ))}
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
    picture: {
        width: 200,
        height: 200,
        borderRadius: 100,
        marginBottom: SPACING.lg,
    },
    name: {
        fontSize: 32,
        fontWeight: 'bold',
        color: COLORS.text,
        textAlign: 'center',
        marginBottom: SPACING.xs,
    },
    fans: {
        fontSize: 16,
        color: COLORS.textSecondary,
        textAlign: 'center',
        marginBottom: SPACING.lg,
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
    section: {
        marginTop: SPACING.lg,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: COLORS.text,
        marginBottom: SPACING.md,
        paddingHorizontal: SPACING.md,
    },
});

export default ArtistDetailScreen;