import apiClient from './apiClient';

class HistoryAPI {
    async getHistory(page = 1, limit = 100) {
        const response = await apiClient.get(`/history?page=${page}&limit=${limit}`);
        return response.data;
    }

    async addHistory(track) {
        const response = await apiClient.post('/history', {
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

    async clearHistory() {
        await apiClient.delete('/history');
    }
}

export default new HistoryAPI();