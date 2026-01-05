// src/contexts/PlayerContext.js
import React, { createContext, useState, useEffect, useContext, useRef, useCallback } from 'react';
import { Audio } from 'expo-av';
import historyAPI from '../services/api/historyAPI';

export const PlayerContext = createContext();

export const PlayerProvider = ({ children }) => {
    const [currentTrack, setCurrentTrack] = useState(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [position, setPosition] = useState(0);
    const [duration, setDuration] = useState(0);
    const [queue, setQueue] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);
    const [repeatMode, setRepeatMode] = useState('off'); // 'off', 'all', 'one'
    const [isShuffled, setIsShuffled] = useState(false);

    const soundRef = useRef(null);
    const originalQueueRef = useRef([]);

    // Configurar Audio Mode
    React.useEffect(() => {
        configureAudio();
        return () => {
            if (soundRef.current) {
                soundRef.current.unloadAsync();
            }
        };
    }, []);

    const configureAudio = async () => {
        try {
            await Audio.setAudioModeAsync({
                playsInSilentModeIOS: true,
                staysActiveInBackground: true,
                shouldDuckAndroid: true,
            });
        } catch (error) {
            console.error('Error configuring audio:', error);
        }
    };

    const onPlaybackStatusUpdate = useCallback((status) => {
        if (status.isLoaded) {
            setPosition(status.positionMillis);
            setDuration(status.durationMillis);
            setIsPlaying(status.isPlaying);
            setIsLoading(false);

            // Detectar fin de reproducción
            if (status.didJustFinish && !status.isLooping) {
                handleTrackEnd();
            }
        } else if (status.error) {
            console.error('Playback error:', status.error);
            setError('Error al reproducir la canción');
            setIsLoading(false);
        }
    }, []);

    const handleTrackEnd = async () => {
        if (repeatMode === 'one') {
            await seekTo(0);
            await resumeTrack();
        } else {
            await playNext();
        }
    };

    const playTrack = async (track, newQueue = null, startIndex = 0) => {
        try {
            setIsLoading(true);
            setError(null);

            // Si se proporciona una nueva cola, actualizarla
            if (newQueue) {
                setQueue(newQueue);
                originalQueueRef.current = [...newQueue];
                setCurrentIndex(startIndex);
            }

            // Detener reproducción anterior
            if (soundRef.current) {
                await soundRef.current.unloadAsync();
                soundRef.current = null;
            }

            // Validar preview URL
            if (!track.preview) {
                throw new Error('Esta canción no tiene preview disponible');
            }

            // Cargar nueva canción
            const { sound } = await Audio.Sound.createAsync(
                { uri: track.preview },
                { shouldPlay: true },
                onPlaybackStatusUpdate
            );

            soundRef.current = sound;
            setCurrentTrack(track);
            setIsPlaying(true);

            // Agregar al historial
            try {
                await historyAPI.addHistory(track);
            } catch (err) {
                console.warn('Error adding to history:', err);
            }
        } catch (error) {
            console.error('Error playing track:', error);
            setError(error.message || 'Error al reproducir la canción');
            setIsLoading(false);
        }
    };

    const pauseTrack = async () => {
        try {
            if (soundRef.current) {
                await soundRef.current.pauseAsync();
                setIsPlaying(false);
            }
        } catch (error) {
            console.error('Error pausing track:', error);
            setError('Error al pausar la canción');
        }
    };

    const resumeTrack = async () => {
        try {
            if (soundRef.current) {
                await soundRef.current.playAsync();
                setIsPlaying(true);
            }
        } catch (error) {
            console.error('Error resuming track:', error);
            setError('Error al reanudar la canción');
        }
    };

    const togglePlayPause = async () => {
        if (isPlaying) {
            await pauseTrack();
        } else {
            await resumeTrack();
        }
    };

    const playNext = async () => {
        if (queue.length === 0) return;

        let nextIndex = currentIndex + 1;

        if (nextIndex >= queue.length) {
            if (repeatMode === 'all') {
                nextIndex = 0;
            } else {
                await pauseTrack();
                return;
            }
        }

        setCurrentIndex(nextIndex);
        await playTrack(queue[nextIndex]);
    };

    const playPrevious = async () => {
        if (queue.length === 0) return;

        // Si han pasado más de 3 segundos, reiniciar canción actual
        if (position > 3000) {
            await seekTo(0);
            return;
        }

        let prevIndex = currentIndex - 1;

        if (prevIndex < 0) {
            if (repeatMode === 'all') {
                prevIndex = queue.length - 1;
            } else {
                prevIndex = 0;
            }
        }

        setCurrentIndex(prevIndex);
        await playTrack(queue[prevIndex]);
    };

    const seekTo = async (positionMillis) => {
        try {
            if (soundRef.current) {
                await soundRef.current.setPositionAsync(positionMillis);
            }
        } catch (error) {
            console.error('Error seeking:', error);
            setError('Error al buscar posición');
        }
    };

    const toggleRepeat = () => {
        const modes = ['off', 'all', 'one'];
        const currentModeIndex = modes.indexOf(repeatMode);
        const nextMode = modes[(currentModeIndex + 1) % modes.length];
        setRepeatMode(nextMode);
    };

    const toggleShuffle = () => {
        if (!isShuffled) {
            // Activar shuffle
            const shuffled = [...queue];
            const currentTrackData = shuffled[currentIndex];

            // Remover canción actual
            shuffled.splice(currentIndex, 1);

            // Mezclar el resto
            for (let i = shuffled.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
            }

            // Colocar canción actual al inicio
            shuffled.unshift(currentTrackData);

            setQueue(shuffled);
            setCurrentIndex(0);
            setIsShuffled(true);
        } else {
            // Desactivar shuffle
            setQueue([...originalQueueRef.current]);
            const originalIndex = originalQueueRef.current.findIndex(
                t => t.id === currentTrack?.id
            );
            setCurrentIndex(originalIndex >= 0 ? originalIndex : 0);
            setIsShuffled(false);
        }
    };

    const addToQueue = (track) => {
        setQueue(prev => [...prev, track]);
        if (!originalQueueRef.current.find(t => t.id === track.id)) {
            originalQueueRef.current.push(track);
        }
    };

    const clearQueue = () => {
        setQueue([]);
        originalQueueRef.current = [];
        setCurrentIndex(0);
    };

    const value = {
        currentTrack,
        isPlaying,
        position,
        duration,
        queue,
        currentIndex,
        isLoading,
        error,
        repeatMode,
        isShuffled,
        playTrack,
        pauseTrack,
        resumeTrack,
        togglePlayPause,
        playNext,
        playPrevious,
        seekTo,
        toggleRepeat,
        toggleShuffle,
        addToQueue,
        clearQueue,
    };

    return <PlayerContext.Provider value={value}>{children}</PlayerContext.Provider>;
};