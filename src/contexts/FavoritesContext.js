import React, { createContext, useState, useEffect } from 'react';
import favoriteAPI from '../services/api/favoriteAPI';

export const FavoritesContext = createContext();

export const FavoritesProvider = ({ children }) => {
    const [favorites, setFavorites] = useState([]);
    const [favoritesMap, setFavoritesMap] = useState(new Set());
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        loadFavorites();
    }, []);

    const loadFavorites = async () => {
        try {
            setLoading(true);
            const data = await favoriteAPI.getFavorites();
            setFavorites(data);
            const map = new Set(data.map(fav => fav.deezerTrackId));
            setFavoritesMap(map);
        } catch (error) {
            console.error('Error loading favorites:', error);
        } finally {
            setLoading(false);
        }
    };

    const toggleFavorite = async (track) => {
        const trackId = track.id.toString();
        const isFav = favoritesMap.has(trackId);

        try {
            if (isFav) {
                await favoriteAPI.removeFavorite(trackId);
                setFavoritesMap(prev => {
                    const newSet = new Set(prev);
                    newSet.delete(trackId);
                    return newSet;
                });
                setFavorites(prev => prev.filter(f => f.deezerTrackId !== trackId));
            } else {
                const newFavorite = await favoriteAPI.addFavorite(track);
                setFavoritesMap(prev => new Set([...prev, trackId]));
                setFavorites(prev => [...prev, newFavorite]);
            }
            return !isFav;
        } catch (error) {
            console.error('Error toggling favorite:', error);
            throw error;
        }
    };

    const isFavorite = (trackId) => {
        return favoritesMap.has(trackId?.toString());
    };

    const value = {
        favorites,
        loading,
        toggleFavorite,
        isFavorite,
        refreshFavorites: loadFavorites,
    };

    return (
        <FavoritesContext.Provider value={value}>
            {children}
        </FavoritesContext.Provider>
    );
};