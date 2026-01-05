import apiClient from './apiClient';

class FavoriteAPI {
    async getFavorites() {
        const response = await apiClient.get('/favorites');
        return response.data;
    }

    async addFavorite(track) {
        const response = await apiClient.post('/favorites', {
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

    async removeFavorite(trackId) {
        await apiClient.delete(`/favorites/${trackId}`);
    }

    async isFavorite(trackId) {
        const response = await apiClient.get(`/favorites/${trackId}/check`);
        return response.isFavorite;
    }
}

export default new FavoriteAPI();