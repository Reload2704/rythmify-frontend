// src/hooks/useDeezer.js
import { useState, useCallback } from 'react';
import deezerAPI from '../services/api/deezerAPI';

export const useDeezer = () => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const searchTracks = useCallback(async (query, limit = 25) => {
        try {
            setLoading(true);
            setError(null);
            const data = await deezerAPI.searchTracks(query, limit);
            return data;
        } catch (err) {
            setError(err.message);
            return null;
        } finally {
            setLoading(false);
        }
    }, []);

    const searchArtists = useCallback(async (query, limit = 25) => {
        try {
            setLoading(true);
            setError(null);
            const data = await deezerAPI.searchArtists(query, limit);
            return data;
        } catch (err) {
            setError(err.message);
            return null;
        } finally {
            setLoading(false);
        }
    }, []);

    const searchAlbums = useCallback(async (query, limit = 25) => {
        try {
            setLoading(true);
            setError(null);
            const data = await deezerAPI.searchAlbums(query, limit);
            return data;
        } catch (err) {
            setError(err.message);
            return null;
        } finally {
            setLoading(false);
        }
    }, []);

    const getAlbum = useCallback(async (albumId) => {
        try {
            setLoading(true);
            setError(null);
            const data = await deezerAPI.getAlbum(albumId);
            return data;
        } catch (err) {
            setError(err.message);
            return null;
        } finally {
            setLoading(false);
        }
    }, []);

    const getArtist = useCallback(async (artistId) => {
        try {
            setLoading(true);
            setError(null);
            const data = await deezerAPI.getArtist(artistId);
            return data;
        } catch (err) {
            setError(err.message);
            return null;
        } finally {
            setLoading(false);
        }
    }, []);

    const getArtistTopTracks = useCallback(async (artistId, limit = 10) => {
        try {
            setLoading(true);
            setError(null);
            const data = await deezerAPI.getArtistTopTracks(artistId, limit);
            return data;
        } catch (err) {
            setError(err.message);
            return null;
        } finally {
            setLoading(false);
        }
    }, []);

    const getCharts = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await deezerAPI.getCharts();
            return data;
        } catch (err) {
            setError(err.message);
            return null;
        } finally {
            setLoading(false);
        }
    }, []);

    const getChartTracks = useCallback(async (limit = 20) => {
        try {
            setLoading(true);
            setError(null);
            const data = await deezerAPI.getChartTracks(limit);
            return data;
        } catch (err) {
            setError(err.message);
            return null;
        } finally {
            setLoading(false);
        }
    }, []);

    const getChartAlbums = useCallback(async (limit = 20) => {
        try {
            setLoading(true);
            setError(null);
            const data = await deezerAPI.getChartAlbums(limit);
            return data;
        } catch (err) {
            setError(err.message);
            return null;
        } finally {
            setLoading(false);
        }
    }, []);

    return {
        loading,
        error,
        searchTracks,
        searchArtists,
        searchAlbums,
        getAlbum,
        getArtist,
        getArtistTopTracks,
        getCharts,
        getChartTracks,
        getChartAlbums,
    };
};