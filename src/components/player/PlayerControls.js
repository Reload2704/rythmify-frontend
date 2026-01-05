// src/components/player/PlayerControls.js
import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING } from '../../utils/constants';

const PlayerControls = ({
    isPlaying,
    onPlayPause,
    onNext,
    onPrevious,
    repeatMode = 'off',
    onRepeat,
    isShuffled = false,
    onShuffle,
    size = 'large', // 'small' | 'large'
}) => {
    const iconSize = size === 'large' ? 32 : 24;
    const mainIconSize = size === 'large' ? 48 : 32;

    const getRepeatIcon = () => {
        switch (repeatMode) {
            case 'one':
                return 'repeat-outline';
            case 'all':
                return 'repeat';
            default:
                return 'repeat';
        }
    };

    return (
        <View style={styles.container}>
            <View style={styles.topControls}>
                {/* Shuffle */}
                <TouchableOpacity onPress={onShuffle} style={styles.iconButton}>
                    <Ionicons
                        name="shuffle"
                        size={iconSize}
                        color={isShuffled ? COLORS.primary : COLORS.textSecondary}
                    />
                </TouchableOpacity>

                {/* Repeat */}
                <TouchableOpacity onPress={onRepeat} style={styles.iconButton}>
                    <Ionicons
                        name={getRepeatIcon()}
                        size={iconSize}
                        color={repeatMode !== 'off' ? COLORS.primary : COLORS.textSecondary}
                    />
                </TouchableOpacity>
            </View>

            <View style={styles.mainControls}>
                {/* Previous */}
                <TouchableOpacity onPress={onPrevious} style={styles.iconButton}>
                    <Ionicons
                        name="play-skip-back"
                        size={iconSize}
                        color={COLORS.text}
                    />
                </TouchableOpacity>

                {/* Play/Pause */}
                <TouchableOpacity onPress={onPlayPause} style={styles.playButton}>
                    <Ionicons
                        name={isPlaying ? 'pause-circle' : 'play-circle'}
                        size={mainIconSize * 1.5}
                        color={COLORS.primary}
                    />
                </TouchableOpacity>

                {/* Next */}
                <TouchableOpacity onPress={onNext} style={styles.iconButton}>
                    <Ionicons
                        name="play-skip-forward"
                        size={iconSize}
                        color={COLORS.text}
                    />
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
    },
    topControls: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '100%',
        maxWidth: 300,
        marginBottom: SPACING.lg,
    },
    mainControls: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
    },
    iconButton: {
        padding: SPACING.sm,
    },
    playButton: {
        marginHorizontal: SPACING.xl,
    },
});

export default PlayerControls;