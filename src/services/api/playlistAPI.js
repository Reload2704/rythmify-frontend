import apiClient from './apiClient';

class PlaylistAPI {
    async getPlaylists() {
        const response = await apiClient.get('/playlists');
        return response.data;
    }

    async getPlaylist(playlistId) {
        const response = await apiClient.get(`/playlists/${playlistId}`);
        return response.data;
    }

    async createPlaylist(name, description = '') {
        const response = await apiClient.post('/playlists', { name, description });
        return response.data;
    }

    async updatePlaylist(playlistId, updates) {
        const response = await apiClient.put(`/playlists/${playlistId}`, updates);
        return response.data;
    }

    async deletePlaylist(playlistId) {
        await apiClient.delete(`/playlists/${playlistId}`);
    }

    async addTrack(playlistId, track) {
        const response = await apiClient.post(`/playlists/${playlistId}/tracks`, {
            deezerTrackId: track.id.toString(),
            title: track.title,
            artist: track.artist?.name || 'Unknown Artist',
            album: track.album?.title,
            cover: track.album?.cover_medium,
            preview: track.preview,
            duration: track.duration,
        });
        return response.data;
    }

    async removeTrack(playlistId, trackId) {
        await apiClient.delete(`/playlists/${playlistId}/tracks/${trackId}`);
    }
}

export default new PlaylistAPI();