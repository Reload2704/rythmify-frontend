// frontend/src/utils/helpers.js

// ==================== TIME UTILITIES ====================

/**
 * Convertir milisegundos a formato MM:SS
 * @param {number} milliseconds
 * @returns {string} Formato "03:45"
 */
export const formatDuration = (milliseconds) => {
    if (!milliseconds) return '0:00';

    const totalSeconds = Math.floor(milliseconds / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;

    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
};

/**
 * Convertir segundos a formato MM:SS
 * @param {number} seconds
 * @returns {string} Formato "03:45"
 */
export const formatSeconds = (seconds) => {
    if (!seconds) return '0:00';

    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);

    return `${mins}:${secs.toString().padStart(2, '0')}`;
};

/**
 * Obtener tiempo transcurrido relativo (ej: "hace 2 horas")
 * @param {string|Date} date
 * @returns {string}
 */
export const getRelativeTime = (date) => {
    const now = new Date();
    const past = new Date(date);
    const diffInSeconds = Math.floor((now - past) / 1000);

    if (diffInSeconds < 60) {
        return 'Hace un momento';
    }

    const diffInMinutes = Math.floor(diffInSeconds / 60);
    if (diffInMinutes < 60) {
        return `Hace ${diffInMinutes} ${diffInMinutes === 1 ? 'minuto' : 'minutos'}`;
    }

    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) {
        return `Hace ${diffInHours} ${diffInHours === 1 ? 'hora' : 'horas'}`;
    }

    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays < 7) {
        return `Hace ${diffInDays} ${diffInDays === 1 ? 'día' : 'días'}`;
    }

    const diffInWeeks = Math.floor(diffInDays / 7);
    if (diffInWeeks < 4) {
        return `Hace ${diffInWeeks} ${diffInWeeks === 1 ? 'semana' : 'semanas'}`;
    }

    const diffInMonths = Math.floor(diffInDays / 30);
    if (diffInMonths < 12) {
        return `Hace ${diffInMonths} ${diffInMonths === 1 ? 'mes' : 'meses'}`;
    }

    const diffInYears = Math.floor(diffInMonths / 12);
    return `Hace ${diffInYears} ${diffInYears === 1 ? 'año' : 'años'}`;
};

/**
 * Formatear fecha a formato legible
 * @param {string|Date} date
 * @returns {string} "15 de Enero, 2024"
 */
export const formatDate = (date) => {
    const d = new Date(date);
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return d.toLocaleDateString('es-ES', options);
};

// ==================== STRING UTILITIES ====================

/**
 * Truncar texto con puntos suspensivos
 * @param {string} text
 * @param {number} maxLength
 * @returns {string}
 */
export const truncateText = (text, maxLength = 30) => {
    if (!text) return '';
    if (text.length <= maxLength) return text;
    return `${text.substring(0, maxLength)}...`;
};

/**
 * Capitalizar primera letra
 * @param {string} text
 * @returns {string}
 */
export const capitalize = (text) => {
    if (!text) return '';
    return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
};

/**
 * Capitalizar cada palabra
 * @param {string} text
 * @returns {string}
 */
export const capitalizeWords = (text) => {
    if (!text) return '';
    return text
        .split(' ')
        .map(word => capitalize(word))
        .join(' ');
};

/**
 * Generar slug de texto (para URLs)
 * @param {string} text
 * @returns {string}
 */
export const slugify = (text) => {
    return text
        .toString()
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '') // Remover acentos
        .replace(/[^\w\s-]/g, '') // Remover caracteres especiales
        .replace(/\s+/g, '-') // Reemplazar espacios con guiones
        .replace(/--+/g, '-') // Reemplazar múltiples guiones con uno solo
        .trim();
};

// ==================== VALIDATION UTILITIES ====================

/**
 * Validar email
 * @param {string} email
 * @returns {boolean}
 */
export const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};

/**
 * Validar contraseña
 * @param {string} password
 * @returns {{valid: boolean, errors: string[]}}
 */
export const validatePassword = (password) => {
    const errors = [];

    if (password.length < 6) {
        errors.push('Mínimo 6 caracteres');
    }

    if (!/[A-Z]/.test(password)) {
        errors.push('Al menos una mayúscula');
    }

    if (!/[a-z]/.test(password)) {
        errors.push('Al menos una minúscula');
    }

    if (!/[0-9]/.test(password)) {
        errors.push('Al menos un número');
    }

    return {
        valid: errors.length === 0,
        errors,
    };
};

// ==================== ARRAY UTILITIES ====================

/**
 * Mezclar array aleatoriamente (Fisher-Yates shuffle)
 * @param {Array} array
 * @returns {Array}
 */
export const shuffleArray = (array) => {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
};

/**
 * Remover duplicados de array
 * @param {Array} array
 * @param {string} key - Opcional, para objetos
 * @returns {Array}
 */
export const removeDuplicates = (array, key = null) => {
    if (!key) {
        return [...new Set(array)];
    }

    const seen = new Set();
    return array.filter(item => {
        const value = item[key];
        if (seen.has(value)) {
            return false;
        }
        seen.add(value);
        return true;
    });
};

/**
 * Agrupar array por propiedad
 * @param {Array} array
 * @param {string} key
 * @returns {Object}
 */
export const groupBy = (array, key) => {
    return array.reduce((result, item) => {
        const group = item[key];
        if (!result[group]) {
            result[group] = [];
        }
        result[group].push(item);
        return result;
    }, {});
};

// ==================== NUMBER UTILITIES ====================

/**
 * Formatear número con separadores de miles
 * @param {number} num
 * @returns {string}
 */
export const formatNumber = (num) => {
    return new Intl.NumberFormat('es-ES').format(num);
};

/**
 * Formatear número a formato compacto (1K, 1M, etc.)
 * @param {number} num
 * @returns {string}
 */
export const formatCompactNumber = (num) => {
    if (num >= 1000000) {
        return (num / 1000000).toFixed(1) + 'M';
    }
    if (num >= 1000) {
        return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
};

/**
 * Generar número aleatorio entre min y max
 * @param {number} min
 * @param {number} max
 * @returns {number}
 */
export const randomNumber = (min, max) => {
    return Math.floor(Math.random() * (max - min + 1)) + min;
};

// ==================== OBJECT UTILITIES ====================

/**
 * Deep clone de objeto
 * @param {Object} obj
 * @returns {Object}
 */
export const deepClone = (obj) => {
    return JSON.parse(JSON.stringify(obj));
};

/**
 * Verificar si objeto está vacío
 * @param {Object} obj
 * @returns {boolean}
 */
export const isEmptyObject = (obj) => {
    return Object.keys(obj).length === 0;
};

/**
 * Omitir propiedades de un objeto
 * @param {Object} obj
 * @param {Array<string>} keys
 * @returns {Object}
 */
export const omit = (obj, keys) => {
    const result = { ...obj };
    keys.forEach(key => delete result[key]);
    return result;
};

/**
 * Seleccionar solo ciertas propiedades de un objeto
 * @param {Object} obj
 * @param {Array<string>} keys
 * @returns {Object}
 */
export const pick = (obj, keys) => {
    return keys.reduce((result, key) => {
        if (obj.hasOwnProperty(key)) {
            result[key] = obj[key];
        }
        return result;
    }, {});
};

// ==================== COLOR UTILITIES ====================

/**
 * Generar color aleatorio en formato hex
 * @returns {string}
 */
export const randomColor = () => {
    return '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
};

/**
 * Ajustar opacidad de color hex
 * @param {string} hex
 * @param {number} alpha - 0 a 1
 * @returns {string}
 */
export const hexToRgba = (hex, alpha = 1) => {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);

    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
};

// ==================== DEBOUNCE & THROTTLE ====================

/**
 * Debounce function - Ejecutar después de delay
 * @param {Function} func
 * @param {number} delay
 * @returns {Function}
 */
export const debounce = (func, delay = 300) => {
    let timeoutId;
    return (...args) => {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func(...args), delay);
    };
};

/**
 * Throttle function - Ejecutar máximo una vez cada delay
 * @param {Function} func
 * @param {number} delay
 * @returns {Function}
 */
export const throttle = (func, delay = 300) => {
    let lastCall = 0;
    return (...args) => {
        const now = Date.now();
        if (now - lastCall >= delay) {
            lastCall = now;
            func(...args);
        }
    };
};

// ==================== PLATFORM UTILITIES ====================

/**
 * Detectar si es iOS
 * @returns {boolean}
 */
export const isIOS = () => {
    return Platform.OS === 'ios';
};

/**
 * Detectar si es Android
 * @returns {boolean}
 */
export const isAndroid = () => {
    return Platform.OS === 'android';
};

// ==================== ERROR HANDLING ====================

/**
 * Extraer mensaje de error
 * @param {Error|string} error
 * @returns {string}
 */
export const getErrorMessage = (error) => {
    if (typeof error === 'string') {
        return error;
    }

    if (error?.response?.data?.message) {
        return error.response.data.message;
    }

    if (error?.message) {
        return error.message;
    }

    return 'Ha ocurrido un error';
};

// ==================== STORAGE HELPERS ====================

/**
 * Guardar en storage de forma segura
 * @param {string} key
 * @param {any} value
 */
export const safeStorageSet = async (key, value) => {
    try {
        await AsyncStorage.setItem(key, JSON.stringify(value));
        return true;
    } catch (error) {
        console.error('Error guardando en storage:', error);
        return false;
    }
};

/**
 * Obtener de storage de forma segura
 * @param {string} key
 * @returns {any}
 */
export const safeStorageGet = async (key) => {
    try {
        const value = await AsyncStorage.getItem(key);
        return value ? JSON.parse(value) : null;
    } catch (error) {
        console.error('Error obteniendo de storage:', error);
        return null;
    }
};