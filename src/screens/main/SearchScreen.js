// src/screens/main/SearchScreen.js
import React, { useState, useCallback } from 'react';
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDeezer } from '../../hooks/useDeezer';
import { usePlayer } from '../../hooks/usePlayer';
import SearchBar from '../../components/search/SearchBar';
import SearchResultTabs from '../../components/search/SearchResultTabs';
import TrackItem from '../../components/common/TrackItem';
import AlbumCard from '../../components/common/AlbumCard';
import Loading from '../../components/common/Loading';
import EmptyState from '../../components/common/EmptyState';
import { COLORS, SPACING } from '../../utils/constants';
import { debounce } from '../../utils/helpers';

const TABS = [
    { key: 'tracks', label: 'Canciones' },
    { key: 'albums', label: 'Álbumes' },
    { key: 'artists', label: 'Artistas' },
];

const SearchScreen = ({ navigation }) => {
    const { searchTracks, searchAlbums, searchArtists, loading } = useDeezer();
    const { playTrack, currentTrack } = usePlayer();

    const [query, setQuery] = useState('');
    const [activeTab, setActiveTab] = useState('tracks');
    const [results, setResults] = useState({
        tracks: [],
        albums: [],
        artists: [],
    });

    // Debounced search
    const performSearch = useCallback(
        debounce(async (searchQuery) => {
            if (!searchQuery.trim()) {
                setResults({ tracks: [], albums: [], artists: [] });
                return;
            }

            try {
                const [tracksRes, albumsRes, artistsRes] = await Promise.all([
                    searchTracks(searchQuery, 20),
                    searchAlbums(searchQuery, 20),
                    searchArtists(searchQuery, 20),
                ]);

                setResults({
                    tracks: tracksRes?.data || [],
                    albums: albumsRes?.data || [],
                    artists: artistsRes?.data || [],
                });
            } catch (err) {
                console.error('Search error:', err);
            }
        }, 500),
        []
    );

    const handleSearch = (text) => {
        setQuery(text);
        performSearch(text);
    };

    const handleClear = () => {
        setQuery('');
        setResults({ tracks: [], albums: [], artists: [] });
    };

    const handleTrackPress = (track) => {
        playTrack(track, results.tracks, results.tracks.indexOf(track));
    };

    const handleAlbumPress = (album) => {
        navigation.navigate('AlbumDetail', { albumId: album.id });
    };

    const handleArtistPress = (artist) => {
        navigation.navigate('ArtistDetail', { artistId: artist.id });
    };

    const renderContent = () => {
        if (loading) {
            return <Loading text="Buscando..." />;
        }

        if (!query.trim()) {
            return (
                <EmptyState
                    icon="search-outline"
                    title="Busca tu música"
                    message="Encuentra canciones, álbumes y artistas"
                />
            );
        }

        const currentResults = results[activeTab];

        if (currentResults.length === 0) {
            return (
                <EmptyState
                    icon="musical-notes-outline"
                    title="No se encontraron resultados"
                    message={`No hay ${activeTab === 'tracks' ? 'canciones' : activeTab === 'albums' ? 'álbumes' : 'artistas'} para "${query}"`}
                />
            );
        }

        if (activeTab === 'tracks') {
            return (
                <FlatList
                    key="tracks-list"
                    data={currentResults}
                    keyExtractor={(item, index) => `track-${item.id}-${index}`} // ← AGREGAR ÍNDICE
                    renderItem={({ item }) => (
                        <TrackItem
                            track={item}
                            onPress={() => handleTrackPress(item)}
                            isPlaying={currentTrack?.id === item.id}
                        />
                    )}
                    contentContainerStyle={styles.listContent}
                />
            );
        }

        if (activeTab === 'albums') {
            return (
                <FlatList
                    key="albums-grid"
                    data={currentResults}
                    keyExtractor={(item, index) => `album-${item.id}-${index}`} // ← CAMBIO AQUÍ
                    renderItem={({ item }) => (
                        <TouchableOpacity
                            style={styles.albumItem}
                            onPress={() => handleAlbumPress(item)}
                        >
                            <AlbumCard album={item} width={120} />
                        </TouchableOpacity>
                    )}
                    numColumns={3}
                    contentContainerStyle={styles.gridContent}
                />
            );
        }

        if (activeTab === 'artists') {
            return (
                <FlatList
                    key="artists-list"
                    data={currentResults}
                    keyExtractor={(item, index) => `artist-${item.id}-${index}`} // ← CAMBIO AQUÍ
                    renderItem={({ item }) => (
                        <TouchableOpacity
                            style={styles.artistItem}
                            onPress={() => handleArtistPress(item)}
                        >
                            <View style={styles.artistCard}>
                                <Text style={styles.artistName} numberOfLines={2}>
                                    {item.name}
                                </Text>
                                <Text style={styles.artistFans}>
                                    {item.nb_fan ? `${item.nb_fan.toLocaleString()} fans` : ''}
                                </Text>
                            </View>
                        </TouchableOpacity>
                    )}
                    contentContainerStyle={styles.listContent}
                />
            );
        }
    };

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <View style={styles.header}>
                <Text style={styles.title}>Buscar</Text>
            </View>

            <SearchBar
                value={query}
                onChangeText={handleSearch}
                onClear={handleClear}
                autoFocus={false}
            />

            {query.trim() !== '' && (
                <SearchResultTabs
                    activeTab={activeTab}
                    onTabChange={setActiveTab}
                    tabs={TABS}
                />
            )}

            <View style={styles.content}>{renderContent()}</View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    header: {
        paddingHorizontal: SPACING.md,
        paddingTop: SPACING.lg,
        paddingBottom: SPACING.sm,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: COLORS.text,
    },
    content: {
        flex: 1,
    },
    listContent: {
        paddingBottom: 100,
    },
    gridContent: {
        paddingHorizontal: SPACING.md,
        paddingBottom: 100,
    },
    albumItem: {
        flex: 1,
        alignItems: 'center',
        marginBottom: SPACING.lg,
    },
    artistItem: {
        paddingHorizontal: SPACING.md,
        paddingVertical: SPACING.sm,
    },
    artistCard: {
        padding: SPACING.md,
        backgroundColor: COLORS.surface,
        borderRadius: 8,
    },
    artistName: {
        fontSize: 16,
        fontWeight: '600',
        color: COLORS.text,
        marginBottom: SPACING.xs,
    },
    artistFans: {
        fontSize: 14,
        color: COLORS.textSecondary,
    },
});

export default SearchScreen;