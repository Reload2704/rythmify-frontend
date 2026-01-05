import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Image,
    Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../hooks/useAuth';
import userAPI from '../../services/api/userAPI';
import Loading from '../../components/common/Loading';
import { COLORS, SPACING, BORDER_RADIUS } from '../../utils/constants';
import { getRelativeTime } from '../../utils/helpers';

const ProfileScreen = () => {
    const { user, signOut, loading: authLoading } = useAuth();
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadStats();
    }, []);

    const loadStats = async () => {
        try {
            setLoading(true);
            const data = await userAPI.getUserStats(user.id);
            setStats(data);
        } catch (err) {
            console.error('Error loading stats:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = () => {
        Alert.alert(
            'Cerrar Sesión',
            '¿Estás seguro de que quieres cerrar sesión?',
            [
                { text: 'Cancelar', style: 'cancel' },
                {
                    text: 'Cerrar Sesión',
                    style: 'destructive',
                    onPress: async () => {
                        await signOut();
                    },
                },
            ]
        );
    };

    if (loading || authLoading) {
        return <Loading />;
    }

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.content}
            >
                {/* Header */}
                <View style={styles.header}>
                    <Text style={styles.title}>Perfil</Text>
                </View>

                {/* User Info */}
                <View style={styles.userSection}>
                    <Image
                        source={{ uri: user.avatar }}
                        style={styles.avatar}
                    />
                    <Text style={styles.userName}>{user.name}</Text>
                    <Text style={styles.userEmail}>{user.email}</Text>
                    <Text style={styles.memberSince}>
                        Miembro desde {getRelativeTime(user.createdAt)}
                    </Text>
                </View>

                {/* Stats */}
                {stats && (
                    <View style={styles.statsSection}>
                        <Text style={styles.sectionTitle}>Estadísticas</Text>
                        <View style={styles.statsGrid}>
                            <View style={styles.statCard}>
                                <Ionicons name="musical-notes" size={32} color={COLORS.primary} />
                                <Text style={styles.statValue}>{stats.favorites}</Text>
                                <Text style={styles.statLabel}>Favoritos</Text>
                            </View>

                            <View style={styles.statCard}>
                                <Ionicons name="list" size={32} color={COLORS.primary} />
                                <Text style={styles.statValue}>{stats.playlists}</Text>
                                <Text style={styles.statLabel}>Playlists</Text>
                            </View>

                            <View style={styles.statCard}>
                                <Ionicons name="time" size={32} color={COLORS.primary} />
                                <Text style={styles.statValue}>{stats.historyCount}</Text>
                                <Text style={styles.statLabel}>Reproducidas</Text>
                            </View>

                            <View style={styles.statCard}>
                                <Ionicons name="disc" size={32} color={COLORS.primary} />
                                <Text style={styles.statValue}>{stats.totalTracksInPlaylists}</Text>
                                <Text style={styles.statLabel}>En Playlists</Text>
                            </View>
                        </View>
                    </View>
                )}

                
                {/* Logout Button */}
                <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
                    <Ionicons name="log-out-outline" size={24} color={COLORS.error} />
                    <Text style={styles.logoutText}>Cerrar Sesión</Text>
                </TouchableOpacity>

                {/* App Version */}
                <Text style={styles.version}>Versión 1.0.0</Text>

                {/* Spacing for mini player */}
                <View style={{ height: 100 }} />
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    content: {
        paddingBottom: SPACING.xl,
    },
    header: {
        paddingHorizontal: SPACING.md,
        paddingTop: SPACING.lg,
        paddingBottom: SPACING.md,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: COLORS.text,
    },
    userSection: {
        alignItems: 'center',
        paddingVertical: SPACING.xl,
    },
    avatar: {
        width: 120,
        height: 120,
        borderRadius: 60,
        marginBottom: SPACING.md,
    },
    userName: {
        fontSize: 24,
        fontWeight: 'bold',
        color: COLORS.text,
        marginBottom: SPACING.xs,
    },
    userEmail: {
        fontSize: 16,
        color: COLORS.textSecondary,
        marginBottom: SPACING.xs,
    },
    memberSince: {
        fontSize: 14,
        color: COLORS.textTertiary,
    },
    statsSection: {
        paddingHorizontal: SPACING.md,
        marginTop: SPACING.lg,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: COLORS.text,
        marginBottom: SPACING.md,
    },
    statsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },
    statCard: {
        width: '48%',
        backgroundColor: COLORS.surface,
        borderRadius: BORDER_RADIUS.md,
        padding: SPACING.lg,
        alignItems: 'center',
        marginBottom: SPACING.md,
    },
    statValue: {
        fontSize: 24,
        fontWeight: 'bold',
        color: COLORS.text,
        marginTop: SPACING.sm,
    },
    statLabel: {
        fontSize: 14,
        color: COLORS.textSecondary,
        marginTop: SPACING.xs,
    },
    optionsSection: {
        paddingHorizontal: SPACING.md,
        marginTop: SPACING.xl,
    },
    option: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: COLORS.surface,
        padding: SPACING.md,
        borderRadius: BORDER_RADIUS.md,
        marginBottom: SPACING.sm,
    },
    optionLeft: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    optionText: {
        fontSize: 16,
        color: COLORS.text,
        marginLeft: SPACING.md,
    },
    logoutButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: COLORS.surface,
        padding: SPACING.md,
        borderRadius: BORDER_RADIUS.md,
        marginHorizontal: SPACING.md,
        marginTop: SPACING.xl,
        borderWidth: 1,
        borderColor: COLORS.error,
    },
    logoutText: {
        fontSize: 16,
        color: COLORS.error,
        fontWeight: '600',
        marginLeft: SPACING.sm,
    },
    version: {
        textAlign: 'center',
        color: COLORS.textTertiary,
        fontSize: 12,
        marginTop: SPACING.lg,
    },
});

export default ProfileScreen;