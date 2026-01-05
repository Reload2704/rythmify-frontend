import React, { useState, useEffect, useCallback } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    RefreshControl,
    Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { usePlayer } from '../../hooks/usePlayer';
import playlistAPI from '../../services/api/playlistAPI';
import favoriteAPI from '../../services/api/favoriteAPI';
import historyAPI from '../../services/api/historyAPI';
import Loading from '../../components/common/Loading';
import EmptyState from '../../components/common/EmptyState';
import TrackItem from '../../components/common/TrackItem';
import PlaylistCard from '../../components/playlist/PlaylistCard';
import CreatePlaylistModal from '../../components/playlist/CreatePlaylistModal';
import { COLORS, SPACING } from '../../utils/constants';

const TABS = [
    { key: 'Favoritos', label: 'Favoritos', icon: 'heart' },
    { key: 'Playlists', label: 'Playlists', icon: 'list' },
    { key: 'Historial', label: 'Historial', icon: 'time' },
];

const LibraryScreen = ({ navigation }) => {
    const { playTrack, currentTrack } = usePlayer();

    const [activeTab, setActiveTab] = useState('Favoritos');
    const [favorites, setFavorites] = useState([]);
    const [playlists, setPlaylists] = useState([]);
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [showCreateModal, setShowCreateModal] = useState(false);

    useEffect(() => {
        loadData();
    }, [activeTab]);

    const loadData = async () => {
        try {
            setLoading(true);

            if (activeTab === 'Favoritos') {
                const data = await favoriteAPI.getFavorites();
                setFavorites(data || []);
            } else if (activeTab === 'Playlists') {
                const data = await playlistAPI.getPlaylists();
                setPlaylists(data || []);
            } else if (activeTab === 'Historial') {
                const data = await historyAPI.getHistory();
                setHistory(data || []);
            }
        } catch (err) {
            console.error('Error loading library data:', err);
            Alert.alert('Error', 'No se pudo cargar la información');
        } finally {
            setLoading(false);
        }
    };

    const onRefresh = useCallback(async () => {
        setRefreshing(true);
        await loadData();
        setRefreshing(false);
    }, [activeTab]);

    const handleCreatePlaylist = async ({ name, description }) => {
        try {
            await playlistAPI.createPlaylist(name, description);
            Alert.alert('Éxito', 'Playlist creada exitosamente');
            loadData();
        } catch (err) {
            Alert.alert('Error', 'No se pudo crear la playlist');
        }
    };

    const handleTrackPress = (track, list) => {
        const trackList = list.map(item => ({
            id: item.deezerTrackId || item.id,
            title: item.title,
            artist: { name: item.artist },
            album: { cover_medium: item.cover },
            preview: item.preview,
            duration: item.duration,
        }));

        const index = trackList.findIndex(t => t.id === (track.deezerTrackId || track.id));
        playTrack(trackList[index], trackList, index);
    };

    const handleRemoveFavorite = async (trackId) => {
        try {
            await favoriteAPI.removeFavorite(trackId);
            setFavorites(favorites.filter(f => f.deezerTrackId !== trackId));
        } catch (err) {
            Alert.alert('Error', 'No se pudo eliminar de favoritos');
        }
    };

    const handleClearHistory = () => {
        Alert.alert(
            'Limpiar Historial',
            '¿Estás seguro de que quieres limpiar todo el historial?',
            [
                { text: 'Cancelar', style: 'cancel' },
                {
                    text: 'Limpiar',
                    style: 'destructive',
                    onPress: async () => {
                        try {
                            await historyAPI.clearHistory();
                            setHistory([]);
                        } catch (err) {
                            Alert.alert('Error', 'No se pudo limpiar el historial');
                        }
                    },
                },
            ]
        );
    };

    const renderContent = () => {
        if (loading) {
            return <Loading />;
        }

        if (activeTab === 'Favoritos') {
            if (favorites.length === 0) {
                return (
                    <EmptyState
                        icon="heart-outline"
                        title="No tienes favoritos"
                        message="Agrega canciones a tus favoritos para verlas aquí"
                    />
                );
            }

            return (
                <ScrollView
                    showsVerticalScrollIndicator={false}
                    refreshControl={
                        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={COLORS.primary} />
                    }
                >
                    {favorites.map((track) => (
                        <TrackItem
                            key={track._id}
                            track={{
                                id: track.deezerTrackId,
                                title: track.title,
                                artist: { name: track.artist },
                                album: { cover_medium: track.cover },
                                preview: track.preview,
                                duration: track.duration,
                            }}
                            onPress={() => handleTrackPress(track, favorites)}
                            isPlaying={currentTrack?.id === track.deezerTrackId}
                            onMorePress={() => handleRemoveFavorite(track.deezerTrackId)}
                        />
                    ))}
                    <View style={{ height: 100 }} />
                </ScrollView>
            );
        }

        if (activeTab === 'Playlists') {
            return (
                <ScrollView
                    showsVerticalScrollIndicator={false}
                    refreshControl={
                        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={COLORS.primary} />
                    }
                    contentContainerStyle={styles.playlistsContent}
                >
                    <TouchableOpacity
                        style={styles.createButton}
                        onPress={() => setShowCreateModal(true)}
                    >
                        <Ionicons name="add-circle" size={48} color={COLORS.primary} />
                        <Text style={styles.createButtonText}>Crear Playlist</Text>
                    </TouchableOpacity>

                    {playlists.map((playlist) => (
                        <PlaylistCard
                            key={playlist._id}
                            playlist={playlist}
                            onPress={() => {
                                Alert.alert('Info', `Playlist: ${playlist.name}`);
                            }}
                        />
                    ))}
                    <View style={{ height: 100 }} />
                </ScrollView>
            );
        }

        if (activeTab === 'Historial') {
            if (history.length === 0) {
                return (
                    <EmptyState
                        icon="time-outline"
                        title="No hay historial"
                        message="Las canciones que reproduzcas aparecerán aquí"
                    />
                );
            }

            return (
                <View style={styles.historyContainer}>
                    <View style={styles.historyHeader}>
                        <Text style={styles.historyTitle}>Reproducido recientemente</Text>
                        <TouchableOpacity onPress={handleClearHistory}>
                            <Text style={styles.clearButton}>Limpiar</Text>
                        </TouchableOpacity>
                    </View>

                    <ScrollView
                        showsVerticalScrollIndicator={false}
                        refreshControl={
                            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={COLORS.primary} />
                        }
                    >
                        {history.map((track) => (
                            <TrackItem
                                key={track._id}
                                track={{
                                    id: track.deezerTrackId,
                                    title: track.title,
                                    artist: { name: track.artist },
                                    album: { cover_medium: track.cover },
                                    preview: track.preview,
                                    duration: track.duration,
                                }}
                                onPress={() => handleTrackPress(track, history)}
                                isPlaying={currentTrack?.id === track.deezerTrackId}
                            />
                        ))}
                        <View style={{ height: 100 }} />
                    </ScrollView>
                </View>
            );
        }
    };

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <View style={styles.header}>
                <Text style={styles.title}>Tu Biblioteca</Text>
            </View>

            {/* Tabs mejorados */}
            <View style={styles.tabsContainer}>
                {TABS.map((tab) => {
                    const isActive = activeTab === tab.key;

                    return (
                        <TouchableOpacity
                            key={tab.key}
                            style={[
                                styles.tab,
                                isActive && styles.tabActive,
                            ]}
                            onPress={() => setActiveTab(tab.key)}
                            activeOpacity={0.7}
                        >
                            <Ionicons
                                name={tab.icon}
                                size={20}
                                color={isActive ? COLORS.primary : COLORS.textSecondary}
                            />
                            <Text
                                style={[
                                    styles.tabText,
                                    isActive && styles.tabTextActive,
                                ]}
                            >
                                {tab.label}
                            </Text>
                        </TouchableOpacity>
                    );
                })}
            </View>

            {/* Content */}
            <View style={styles.content}>{renderContent()}</View>

            {/* Create Playlist Modal */}
            <CreatePlaylistModal
                visible={showCreateModal}
                onClose={() => setShowCreateModal(false)}
                onCreate={handleCreatePlaylist}
            />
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
    tabsContainer: {
        flexDirection: 'row',
        paddingHorizontal: SPACING.md,
        paddingVertical: SPACING.md,
        backgroundColor: COLORS.background,
    },
    tab: {
        flex: 1,
        flexDirection: 'column',
        alignItems: 'center',
        paddingVertical: SPACING.sm,
        paddingHorizontal: SPACING.xs,
        marginHorizontal: SPACING.xs,
        borderBottomWidth: 2,
        borderBottomColor: 'transparent',
    },
    tabActive: {
        borderBottomColor: COLORS.primary,
    },
    tabText: {
        color: COLORS.textSecondary,
        fontSize: 12,
        fontWeight: '600',
        marginTop: SPACING.xs,
    },
    tabTextActive: {
        color: COLORS.primary,
    },
    content: {
        flex: 1,
    },
    playlistsContent: {
        paddingHorizontal: SPACING.md,
    },
    createButton: {
        alignItems: 'center',
        justifyContent: 'center',
        padding: SPACING.xl,
        marginVertical: SPACING.lg,
        backgroundColor: COLORS.surface,
        borderRadius: 12,
        borderWidth: 2,
        borderColor: COLORS.primary,
        borderStyle: 'dashed',
    },
    createButtonText: {
        marginTop: SPACING.sm,
        color: COLORS.primary,
        fontSize: 16,
        fontWeight: '600',
    },
    historyContainer: {
        flex: 1,
    },
    historyHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: SPACING.md,
        paddingVertical: SPACING.sm,
    },
    historyTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: COLORS.text,
    },
    clearButton: {
        color: COLORS.primary,
        fontSize: 14,
        fontWeight: '600',
    },
});

export default LibraryScreen;