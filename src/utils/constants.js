// frontend/src/utils/constants.js

// ==================== API CONFIGURATION ====================

// ⚠️ CONFIGURA ESTO SEGÚN TU ENTORNO
export const API_CONFIG = {
    // Cambia esta URL por la IP que te muestra tu backend
    BASE_URL: 'http://192.168.1.100:3000/api',

    // Timeout para peticiones (en milisegundos)
    TIMEOUT: 10000,

    // Reintentos automáticos
    RETRY_ATTEMPTS: 3,
};

// URLs según entorno
export const API_URLS = {
    // Para Android Emulator
    ANDROID_EMULATOR: 'http://10.0.2.2:3000/api',

    // Para iOS Simulator
    IOS_SIMULATOR: 'http://localhost:3000/api',

    // Para dispositivo físico (reemplaza con tu IP local)
    PHYSICAL_DEVICE: 'http://192.168.1.100:3000/api',

    // Para producción
    PRODUCTION: 'https://tu-dominio.com/api',
};

// ==================== COLORS ====================

export const COLORS = {
    // Colores principales (Spotify-like)
    primary: '#1DB954',
    primaryDark: '#1AA34A',
    primaryLight: '#1ED760',

    // Fondos
    background: '#121212',
    backgroundElevated: '#181818',
    surface: '#282828',

    // Textos
    text: '#FFFFFF',
    textSecondary: '#B3B3B3',
    textTertiary: '#6A6A6A',

    // Estados
    error: '#E22134',
    success: '#1DB954',
    warning: '#FFA726',
    info: '#2196F3',

    // Otros
    border: '#282828',
    divider: '#404040',
    transparent: 'transparent',

    // Overlay
    overlay: 'rgba(0, 0, 0, 0.5)',
    overlayLight: 'rgba(0, 0, 0, 0.3)',
};

// ==================== SPACING ====================

export const SPACING = {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
};

// ==================== TYPOGRAPHY ====================

export const TYPOGRAPHY = {
    fontSizes: {
        xs: 10,
        sm: 12,
        md: 14,
        lg: 16,
        xl: 20,
        xxl: 24,
        xxxl: 32,
    },
    fontWeights: {
        regular: '400',
        medium: '500',
        semibold: '600',
        bold: '700',
    },
    lineHeights: {
        tight: 1.2,
        normal: 1.5,
        relaxed: 1.8,
    },
};

// ==================== BORDER RADIUS ====================

export const BORDER_RADIUS = {
    none: 0,
    sm: 4,
    md: 8,
    lg: 12,
    xl: 16,
    xxl: 24,
    full: 9999,
};

// ==================== ANIMATIONS ====================

export const ANIMATIONS = {
    duration: {
        fast: 200,
        normal: 300,
        slow: 500,
    },
    easing: {
        easeIn: 'ease-in',
        easeOut: 'ease-out',
        easeInOut: 'ease-in-out',
    },
};

// ==================== SCREENS ====================

export const SCREEN_NAMES = {
    // Auth
    LOGIN: 'Login',
    REGISTER: 'Register',

    // Main Tabs
    HOME: 'Home',
    SEARCH: 'Search',
    LIBRARY: 'Library',
    PROFILE: 'Profile',

    // Detail Screens
    ALBUM_DETAIL: 'AlbumDetail',
    ARTIST_DETAIL: 'ArtistDetail',
    PLAYLIST_DETAIL: 'PlaylistDetail',

    // Modal Screens
    PLAYER_MODAL: 'PlayerModal',
    CREATE_PLAYLIST: 'CreatePlaylist',
    ADD_TO_PLAYLIST: 'AddToPlaylist',
};

// ==================== PLAYER ====================

export const PLAYER_CONSTANTS = {
    // Duración del preview de Deezer (30 segundos)
    PREVIEW_DURATION: 30000,

    // Intervalo de actualización del progreso (ms)
    PROGRESS_UPDATE_INTERVAL: 100,

    // Modos de repetición
    REPEAT_MODES: {
        OFF: 'off',
        ALL: 'all',
        ONE: 'one',
    },
};

// ==================== STORAGE KEYS ====================

export const STORAGE_KEYS = {
    TOKEN: 'auth_token',
    USER: 'user_data',
    THEME: 'theme_preference',
    LANGUAGE: 'language_preference',
    PLAYBACK_SETTINGS: 'playback_settings',
};

// ==================== VALIDATION ====================

export const VALIDATION = {
    email: {
        regex: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        message: 'Email inválido',
    },
    password: {
        minLength: 6,
        requireUppercase: true,
        requireLowercase: true,
        requireNumber: true,
        message: 'La contraseña debe tener al menos 6 caracteres, una mayúscula, una minúscula y un número',
    },
    name: {
        minLength: 2,
        maxLength: 50,
        message: 'El nombre debe tener entre 2 y 50 caracteres',
    },
};

// ==================== LIMITS ====================

export const LIMITS = {
    // Playlists
    MAX_PLAYLISTS: 100,
    MAX_TRACKS_PER_PLAYLIST: 1000,
    PLAYLIST_NAME_MAX_LENGTH: 100,
    PLAYLIST_DESCRIPTION_MAX_LENGTH: 500,

    // Search
    SEARCH_RESULTS_LIMIT: 25,
    RECENT_SEARCHES_LIMIT: 10,

    // History
    HISTORY_LIMIT: 100,

    // API
    REQUEST_TIMEOUT: 10000, // 10 segundos
};

// ==================== MESSAGES ====================

export const MESSAGES = {
    // Success
    LOGIN_SUCCESS: 'Inicio de sesión exitoso',
    REGISTER_SUCCESS: 'Registro exitoso',
    PLAYLIST_CREATED: 'Playlist creada exitosamente',
    TRACK_ADDED: 'Canción agregada',
    TRACK_REMOVED: 'Canción eliminada',

    // Errors
    NETWORK_ERROR: 'Error de conexión. Verifica tu internet',
    SERVER_ERROR: 'Error del servidor. Intenta más tarde',
    SESSION_EXPIRED: 'Sesión expirada. Inicia sesión nuevamente',
    INVALID_CREDENTIALS: 'Credenciales inválidas',

    // Confirmations
    DELETE_PLAYLIST_CONFIRM: '¿Estás seguro de eliminar esta playlist?',
    CLEAR_HISTORY_CONFIRM: '¿Estás seguro de limpiar el historial?',
    LOGOUT_CONFIRM: '¿Estás seguro de cerrar sesión?',
};

// ==================== ICONS ====================

export const ICONS = {
    // Ionicons names
    home: 'home',
    homeOutline: 'home-outline',
    search: 'search',
    searchOutline: 'search-outline',
    library: 'library',
    libraryOutline: 'library-outline',
    person: 'person',
    personOutline: 'person-outline',
    play: 'play',
    pause: 'pause',
    playCircle: 'play-circle',
    pauseCircle: 'pause-circle',
    playSkipForward: 'play-skip-forward',
    playSkipBack: 'play-skip-back',
    heart: 'heart',
    heartOutline: 'heart-outline',
    add: 'add',
    close: 'close',
    checkmark: 'checkmark',
    shuffle: 'shuffle',
    repeat: 'repeat',
    volumeHigh: 'volume-high',
    volumeMute: 'volume-mute',
};

// ==================== DEFAULT VALUES ====================

export const DEFAULTS = {
    AVATAR: 'https://ui-avatars.com/api/?name=User&background=1DB954&color=fff&size=200',
    PLAYLIST_COVER: 'https://via.placeholder.com/300x300.png?text=Playlist',
    ALBUM_COVER: 'https://via.placeholder.com/300x300.png?text=Album',
};