const DEEZER_API_BASE = 'https://api.deezer.com';

class DeezerAPI {
    constructor() {
        this.baseURL = DEEZER_API_BASE;
    }

    async request(endpoint) {
        try {
            const response = await fetch(`${this.baseURL}${endpoint}`);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const data = await response.json();
            return data;
        } catch (error) {
            console.error('Deezer API Error:', error);
            throw error;
        }
    }

    // BÚSQUEDA
    async searchTracks(query, limit = 25) {
        return await this.request(`/search?q=${encodeURIComponent(query)}&limit=${limit}`);
    }

    async searchArtists(query, limit = 25) {
        return await this.request(`/search/artist?q=${encodeURIComponent(query)}&limit=${limit}`);
    }

    async searchAlbums(query, limit = 25) {
        return await this.request(`/search/album?q=${encodeURIComponent(query)}&limit=${limit}`);
    }

    async searchPlaylists(query, limit = 25) {
        return await this.request(`/search/playlist?q=${encodeURIComponent(query)}&limit=${limit}`);
    }

    // DETALLES
    async getTrack(trackId) {
        return await this.request(`/track/${trackId}`);
    }

    async getAlbum(albumId) {
        return await this.request(`/album/${albumId}`);
    }

    async getArtist(artistId) {
        return await this.request(`/artist/${artistId}`);
    }

    async getArtistTopTracks(artistId, limit = 10) {
        return await this.request(`/artist/${artistId}/top?limit=${limit}`);
    }

    async getArtistAlbums(artistId, limit = 25) {
        return await this.request(`/artist/${artistId}/albums?limit=${limit}`);
    }

    async getPlaylist(playlistId) {
        return await this.request(`/playlist/${playlistId}`);
    }

    // CHARTS Y POPULARES
    async getCharts() {
        return await this.request('/chart');
    }

    async getChartTracks(limit = 20) {
        return await this.request(`/chart/0/tracks?limit=${limit}`);
    }

    async getChartAlbums(limit = 20) {
        return await this.request(`/chart/0/albums?limit=${limit}`);
    }

    async getChartArtists(limit = 20) {
        return await this.request(`/chart/0/artists?limit=${limit}`);
    }

    async getChartPlaylists(limit = 20) {
        return await this.request(`/chart/0/playlists?limit=${limit}`);
    }

    // GÉNEROS
    async getGenres() {
        return await this.request('/genre');
    }

    async getGenreArtists(genreId, limit = 25) {
        return await this.request(`/genre/${genreId}/artists?limit=${limit}`);
    }

    // RADIO
    async getRadio() {
        return await this.request('/radio');
    }

    async getRadioTracks(radioId, limit = 40) {
        return await this.request(`/radio/${radioId}/tracks?limit=${limit}`);
    }
}

export default new DeezerAPI();