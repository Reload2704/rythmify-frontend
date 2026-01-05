import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    Modal,
    TouchableOpacity,
    FlatList,
    Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import playlistAPI from '../../services/api/playlistAPI';
import { COLORS, SPACING, BORDER_RADIUS } from '../../utils/constants';

const AddToPlaylistModal = ({ visible, onClose, track }) => {
    const [playlists, setPlaylists] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (visible) {
            loadPlaylists();
        }
    }, [visible]);

    const loadPlaylists = async () => {
        try {
            setLoading(true);
            const data = await playlistAPI.getPlaylists();
            setPlaylists(data);
        } catch (error) {
            console.error('Error loading playlists:', error);
            Alert.alert('Error', 'No se pudieron cargar las playlists');
        } finally {
            setLoading(false);
        }
    };

    const handleAddToPlaylist = async (playlist) => {
        try {
            await playlistAPI.addTrack(playlist._id, track);
            Alert.alert('Éxito', `Agregado a "${playlist.name}"`);
            onClose();
        } catch (error) {
            console.error('Error adding to playlist:', error);
            Alert.alert('Error', 'No se pudo agregar a la playlist');
        }
    };

    return (
        <Modal
            visible={visible}
            transparent
            animationType="slide"
            onRequestClose={onClose}
        >
            <View style={styles.overlay}>
                <TouchableOpacity
                    style={styles.backdrop}
                    activeOpacity={1}
                    onPress={onClose}
                />

                <View style={styles.container}>
                    {/* Header */}
                    <View style={styles.header}>
                        <Text style={styles.title}>Agregar a Playlist</Text>
                        <TouchableOpacity onPress={onClose} style={styles.closeButton}>
                            <Ionicons name="close" size={24} color={COLORS.text} />
                        </TouchableOpacity>
                    </View>

                    {/* Track Info */}
                    {track && (
                        <View style={styles.trackInfo}>
                            <Text style={styles.trackTitle} numberOfLines={1}>
                                {track.title}
                            </Text>
                            <Text style={styles.trackArtist} numberOfLines={1}>
                                {track.artist?.name || track.artist}
                            </Text>
                        </View>
                    )}

                    {/* Playlists List */}
                    {playlists.length === 0 ? (
                        <View style={styles.emptyContainer}>
                            <Ionicons name="musical-notes-outline" size={48} color={COLORS.textTertiary} />
                            <Text style={styles.emptyText}>No tienes playlists</Text>
                            <Text style={styles.emptySubtext}>Crea una playlist primero</Text>
                        </View>
                    ) : (
                        <FlatList
                            data={playlists}
                            keyExtractor={(item) => item._id}
                            renderItem={({ item }) => (
                                <TouchableOpacity
                                    style={styles.playlistItem}
                                    onPress={() => handleAddToPlaylist(item)}
                                >
                                    <View style={styles.playlistIcon}>
                                        <Ionicons name="list" size={24} color={COLORS.primary} />
                                    </View>
                                    <View style={styles.playlistInfo}>
                                        <Text style={styles.playlistName}>{item.name}</Text>
                                        <Text style={styles.playlistCount}>
                                            {item.tracks?.length || 0} canciones
                                        </Text>
                                    </View>
                                    <Ionicons name="chevron-forward" size={20} color={COLORS.textSecondary} />
                                </TouchableOpacity>
                            )}
                            contentContainerStyle={styles.listContent}
                        />
                    )}
                </View>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        justifyContent: 'flex-end',
    },
    backdrop: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0, 0, 0, 0.7)',
    },
    container: {
        backgroundColor: COLORS.backgroundElevated,
        borderTopLeftRadius: BORDER_RADIUS.xl,
        borderTopRightRadius: BORDER_RADIUS.xl,
        maxHeight: '70%',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: SPACING.lg,
        paddingVertical: SPACING.md,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.border,
    },
    title: {
        fontSize: 18,
        fontWeight: 'bold',
        color: COLORS.text,
    },
    closeButton: {
        padding: SPACING.xs,
    },
    trackInfo: {
        paddingHorizontal: SPACING.lg,
        paddingVertical: SPACING.md,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.border,
    },
    trackTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: COLORS.text,
        marginBottom: SPACING.xs,
    },
    trackArtist: {
        fontSize: 14,
        color: COLORS.textSecondary,
    },
    listContent: {
        paddingVertical: SPACING.sm,
    },
    playlistItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: SPACING.lg,
        paddingVertical: SPACING.md,
    },
    playlistIcon: {
        width: 48,
        height: 48,
        borderRadius: BORDER_RADIUS.md,
        backgroundColor: COLORS.surface,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: SPACING.md,
    },
    playlistInfo: {
        flex: 1,
    },
    playlistName: {
        fontSize: 16,
        fontWeight: '600',
        color: COLORS.text,
        marginBottom: 2,
    },
    playlistCount: {
        fontSize: 14,
        color: COLORS.textSecondary,
    },
    emptyContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: SPACING.xxl,
    },
    emptyText: {
        fontSize: 16,
        fontWeight: '600',
        color: COLORS.text,
        marginTop: SPACING.md,
    },
    emptySubtext: {
        fontSize: 14,
        color: COLORS.textSecondary,
        marginTop: SPACING.xs,
    },
});

export default AddToPlaylistModal;