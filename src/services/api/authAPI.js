// frontend/src/services/api/authAPI.js
import apiClient from './apiClient';
import tokenStorage from '../storage/tokenStorage';

class AuthAPI {
    // ==================== AUTENTICACIÓN ====================

    /**
     * Registrar nuevo usuario
     * @param {string} name - Nombre del usuario
     * @param {string} email - Email del usuario
     * @param {string} password - Contraseña
     * @returns {Promise<{success: boolean, user?: object, token?: string, error?: string}>}
     */
    async register(name, email, password) {
        try {
            const response = await apiClient.post('/auth/register', {
                name,
                email,
                password,
            });

            // Guardar token y usuario en storage
            if (response.success && response.data.token) {
                await tokenStorage.setSession(response.data.token, response.data.user);
            }

            return {
                success: true,
                user: response.data.user,
                token: response.data.token,
                message: response.message,
            };
        } catch (error) {
            console.error('Register error:', error);
            return {
                success: false,
                error: error.message || 'Error al registrar usuario',
            };
        }
    }

    /**
     * Iniciar sesión
     * @param {string} email - Email del usuario
     * @param {string} password - Contraseña
     * @returns {Promise<{success: boolean, user?: object, token?: string, error?: string}>}
     */
    async login(email, password) {
        try {
            const response = await apiClient.post('/auth/login', {
                email,
                password,
            });

            // Guardar token y usuario en storage
            if (response.success && response.data.token) {
                await tokenStorage.setSession(response.data.token, response.data.user);
            }

            return {
                success: true,
                user: response.data.user,
                token: response.data.token,
                message: response.message,
            };
        } catch (error) {
            console.error('Login error:', error);
            return {
                success: false,
                error: error.message || 'Error al iniciar sesión',
            };
        }
    }

    /**
     * Obtener usuario actual
     * @returns {Promise<{success: boolean, user?: object, error?: string}>}
     */
    async getMe() {
        try {
            const response = await apiClient.get('/auth/me');

            // Actualizar usuario en storage
            if (response.success && response.data.user) {
                await tokenStorage.setUser(response.data.user);
            }

            return {
                success: true,
                user: response.data.user,
            };
        } catch (error) {
            console.error('GetMe error:', error);

            // Si el token es inválido, limpiar sesión
            if (error.message.includes('Token') || error.message.includes('Sesión')) {
                await this.clearLocalSession();
            }

            return {
                success: false,
                error: error.message || 'Error al obtener usuario',
            };
        }
    }

    /**
     * Actualizar perfil
     * @param {object} updates - Datos a actualizar (name, avatar)
     * @returns {Promise<{success: boolean, user?: object, error?: string}>}
     */
    async updateProfile(updates) {
        try {
            const response = await apiClient.put('/auth/profile', updates);

            // Actualizar usuario en storage
            if (response.success && response.data.user) {
                await tokenStorage.setUser(response.data.user);
            }

            return {
                success: true,
                user: response.data.user,
                message: response.message,
            };
        } catch (error) {
            console.error('Update profile error:', error);
            return {
                success: false,
                error: error.message || 'Error al actualizar perfil',
            };
        }
    }

    /**
     * Cambiar contraseña
     * @param {string} currentPassword - Contraseña actual
     * @param {string} newPassword - Nueva contraseña
     * @returns {Promise<{success: boolean, error?: string}>}
     */
    async changePassword(currentPassword, newPassword) {
        try {
            const response = await apiClient.put('/auth/change-password', {
                currentPassword,
                newPassword,
            });

            return {
                success: true,
                message: response.message,
            };
        } catch (error) {
            console.error('Change password error:', error);
            return {
                success: false,
                error: error.message || 'Error al cambiar contraseña',
            };
        }
    }

    /**
     * Cerrar sesión
     * @returns {Promise<{success: boolean, error?: string}>}
     */
    async logout() {
        try {
            // Intentar hacer logout en el servidor
            try {
                await apiClient.post('/auth/logout');
            } catch (error) {
                // Ignorar errores del servidor, limpiar sesión local de todos modos
                console.warn('Error en logout del servidor:', error);
            }

            // Limpiar sesión local
            await this.clearLocalSession();

            return {
                success: true,
                message: 'Sesión cerrada exitosamente',
            };
        } catch (error) {
            console.error('Logout error:', error);

            // Aunque falle, intentar limpiar sesión local
            await this.clearLocalSession();

            return {
                success: false,
                error: error.message || 'Error al cerrar sesión',
            };
        }
    }

    // ==================== UTILIDADES ====================

    /**
     * Verificar si hay una sesión activa
     * @returns {Promise<boolean>}
     */
    async isAuthenticated() {
        try {
            const hasSession = await tokenStorage.hasActiveSession();

            if (!hasSession) {
                return false;
            }

            // Verificar que el token sea válido con el servidor
            const response = await this.getMe();
            return response.success;
        } catch (error) {
            console.error('Error checking authentication:', error);
            return false;
        }
    }

    /**
     * Obtener sesión local (sin hacer petición al servidor)
     * @returns {Promise<{token: string|null, user: object|null}>}
     */
    async getLocalSession() {
        try {
            return await tokenStorage.getSession();
        } catch (error) {
            console.error('Error getting local session:', error);
            return { token: null, user: null };
        }
    }

    /**
     * Limpiar sesión local
     * @returns {Promise<boolean>}
     */
    async clearLocalSession() {
        try {
            await tokenStorage.clearSession();
            await apiClient.removeToken();
            return true;
        } catch (error) {
            console.error('Error clearing local session:', error);
            return false;
        }
    }

    /**
     * Refrescar datos del usuario desde el servidor
     * @returns {Promise<{success: boolean, user?: object, error?: string}>}
     */
    async refreshUser() {
        return await this.getMe();
    }

    /**
     * Validar email (regex)
     * @param {string} email
     * @returns {boolean}
     */
    validateEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    /**
     * Validar contraseña
     * @param {string} password
     * @returns {{valid: boolean, errors: string[]}}
     */
    validatePassword(password) {
        const errors = [];

        if (password.length < 6) {
            errors.push('La contraseña debe tener al menos 6 caracteres');
        }

        if (!/[A-Z]/.test(password)) {
            errors.push('Debe contener al menos una mayúscula');
        }

        if (!/[a-z]/.test(password)) {
            errors.push('Debe contener al menos una minúscula');
        }

        if (!/[0-9]/.test(password)) {
            errors.push('Debe contener al menos un número');
        }

        return {
            valid: errors.length === 0,
            errors,
        };
    }

    /**
     * Debug: Ver información de la sesión
     */
    async debugSession() {
        console.log('=== DEBUG AUTH SESSION ===');
        const session = await tokenStorage.debugStorage();
        const isAuth = await this.isAuthenticated();
        console.log('Authenticated:', isAuth);
        console.log('========================');
        return { session, isAuth };
    }
}

export default new AuthAPI();