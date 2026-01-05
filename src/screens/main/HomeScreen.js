import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    FlatList,
    RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../../hooks/useAuth';
import { useDeezer } from '../../hooks/useDeezer';
import { usePlayer } from '../../hooks/usePlayer';
import Loading from '../../components/common/Loading';
import ErrorMessage from '../../components/common/ErrorMessage';
import AlbumCard from '../../components/common/AlbumCard';
import TrackItem from '../../components/common/TrackItem';
import { COLORS, SPACING } from '../../utils/constants';

const HomeScreen = ({ navigation }) => {
    const { user } = useAuth();
    const { getChartTracks, getChartAlbums, loading, error } = useDeezer();
    const { playTrack, currentTrack } = usePlayer();

    const [topTracks, setTopTracks] = useState([]);
    const [topAlbums, setTopAlbums] = useState([]);
    const [refreshing, setRefreshing] = useState(false);

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            const [tracksResponse, albumsResponse] = await Promise.all([
                getChartTracks(20),
                getChartAlbums(10),
            ]);

            if (tracksResponse?.data) {
                setTopTracks(tracksResponse.data);
            }

            if (albumsResponse?.data) {
                setTopAlbums(albumsResponse.data);
            }
        } catch (err) {
            console.error('Error loading home data:', err);
        }
    };

    const onRefresh = async () => {
        setRefreshing(true);
        await loadData();
        setRefreshing(false);
    };

    const handleTrackPress = (track) => {
        playTrack(track, topTracks, topTracks.indexOf(track));
    };

    const handleAlbumPress = (album) => {
        navigation.navigate('AlbumDetail', { albumId: album.id });
    };

    if (loading && !refreshing && topTracks.length === 0) {
        return <Loading text="Cargando música..." />;
    }

    if (error && topTracks.length === 0) {
        return <ErrorMessage message={error} onRetry={loadData} />;
    }

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <ScrollView
                style={styles.scrollView}
                showsVerticalScrollIndicator={false}
                refreshControl={
                    <RefreshControl
                        refreshing={refreshing}
                        onRefresh={onRefresh}
                        tintColor={COLORS.primary}
                    />
                }
            >
                {/* Header */}
                <View style={styles.header}>
                    <Text style={styles.greeting}>
                        Hola, {user?.name?.split(' ')[0] || 'Usuario'}
                    </Text>
                    <Text style={styles.subtitle}>¿Qué quieres escuchar hoy?</Text>
                </View>

                {/* Top Albums */}
                {topAlbums.length > 0 && (
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Álbumes Populares</Text>
                        <FlatList
                            data={topAlbums}
                            horizontal
                            showsHorizontalScrollIndicator={false}
                            keyExtractor={(item) => item.id.toString()}
                            renderItem={({ item }) => (
                                <AlbumCard album={item} onPress={() => handleAlbumPress(item)} />
                            )}
                            contentContainerStyle={styles.albumList}
                        />
                    </View>
                )}

                {/* Top Tracks */}
                {topTracks.length > 0 && (
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Canciones Populares</Text>
                        {topTracks.slice(0, 10).map((track, index) => (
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
    scrollView: {
        flex: 1,
    },
    header: {
        paddingHorizontal: SPACING.md,
        paddingTop: SPACING.lg,
        paddingBottom: SPACING.md,
    },
    greeting: {
        fontSize: 28,
        fontWeight: 'bold',
        color: COLORS.text,
        marginBottom: SPACING.xs,
    },
    subtitle: {
        fontSize: 16,
        color: COLORS.textSecondary,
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
    albumList: {
        paddingHorizontal: SPACING.md,
    },
});

export default HomeScreen;