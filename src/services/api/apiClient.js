const API_BASE_URL = 'https://rythmify-backend.onrender.com/api';

import tokenStorage from '../storage/tokenStorage';

class ApiClient {
    constructor() {
        this.baseURL = API_BASE_URL;
    }

    // ==================== TOKEN MANAGEMENT ====================

    /**
     * Obtener token del storage
     * @returns {Promise<string|null>}
     */
    async getToken() {
        try {
            return await tokenStorage.getToken();
        } catch (error) {
            console.error('Error obteniendo token:', error);
            return null;
        }
    }

    /**
     * Guardar token en storage
     * @param {string} token
     * @returns {Promise<boolean>}
     */
    async setToken(token) {
        try {
            return await tokenStorage.setToken(token);
        } catch (error) {
            console.error('Error guardando token:', error);
            return false;
        }
    }

    /**
     * Eliminar token del storage
     * @returns {Promise<boolean>}
     */
    async removeToken() {
        try {
            return await tokenStorage.removeToken();
        } catch (error) {
            console.error('Error eliminando token:', error);
            return false;
        }
    }

    // ==================== HTTP REQUEST ====================

    /**
     * Método base para hacer peticiones HTTP
     * @param {string} endpoint - Ruta del endpoint (ej: '/auth/login')
     * @param {object} options - Opciones de fetch
     * @returns {Promise<any>}
     */
    async request(endpoint, options = {}) {
        const token = await this.getToken();

        const config = {
            headers: {
                'Content-Type': 'application/json',
                ...(token && { Authorization: `Bearer ${token}` }),
                ...options.headers,
            },
            ...options,
        };

        const url = `${this.baseURL}${endpoint}`;

        try {
            console.log(`📡 ${options.method || 'GET'} ${url}`);

            const response = await fetch(url, config);
            const data = await response.json();

            if (!response.ok) {
                // Manejar errores específicos por código de estado
                await this.handleErrorResponse(response, data);
            }

            return data;
        } catch (error) {
            console.error(`❌ API Error [${endpoint}]:`, error.message);
            throw error;
        }
    }

    /**
     * Manejar respuestas de error
     * @param {Response} response
     * @param {object} data
     */
    async handleErrorResponse(response, data) {
        const { status } = response;
        const message = data.message || 'Error en la petición';

        switch (status) {
            case 400:
                // Bad Request - Validación
                if (data.errors && Array.isArray(data.errors)) {
                    const errorMessages = data.errors.map(err => err.message).join(', ');
                    throw new Error(errorMessages);
                }
                throw new Error(message);

            case 401:
                // Unauthorized - Token inválido o expirado
                console.warn('🔒 Sesión expirada o token inválido');
                await this.removeToken();
                throw new Error('Sesión expirada. Por favor inicia sesión nuevamente.');

            case 403:
                // Forbidden - Sin permisos
                throw new Error('No tienes permisos para realizar esta acción');

            case 404:
                // Not Found
                throw new Error('Recurso no encontrado');

            case 409:
                // Conflict - Ej: Email ya registrado
                throw new Error(message);

            case 422:
                // Unprocessable Entity - Error de validación
                throw new Error(message);

            case 429:
                // Too Many Requests
                throw new Error('Demasiadas peticiones. Intenta de nuevo más tarde');

            case 500:
            case 502:
            case 503:
            case 504:
                // Server Errors
                throw new Error('Error del servidor. Intenta de nuevo más tarde');

            default:
                throw new Error(message);
        }
    }

    // ==================== HTTP METHODS ====================

    /**
     * Petición GET
     * @param {string} endpoint
     * @param {object} options
     * @returns {Promise<any>}
     */
    async get(endpoint, options = {}) {
        return this.request(endpoint, {
            method: 'GET',
            ...options,
        });
    }

    /**
     * Petición POST
     * @param {string} endpoint
     * @param {object} body
     * @param {object} options
     * @returns {Promise<any>}
     */
    async post(endpoint, body, options = {}) {
        return this.request(endpoint, {
            method: 'POST',
            body: JSON.stringify(body),
            ...options,
        });
    }

    /**
     * Petición PUT
     * @param {string} endpoint
     * @param {object} body
     * @param {object} options
     * @returns {Promise<any>}
     */
    async put(endpoint, body, options = {}) {
        return this.request(endpoint, {
            method: 'PUT',
            body: JSON.stringify(body),
            ...options,
        });
    }

    /**
     * Petición PATCH
     * @param {string} endpoint
     * @param {object} body
     * @param {object} options
     * @returns {Promise<any>}
     */
    async patch(endpoint, body, options = {}) {
        return this.request(endpoint, {
            method: 'PATCH',
            body: JSON.stringify(body),
            ...options,
        });
    }

    /**
     * Petición DELETE
     * @param {string} endpoint
     * @param {object} options
     * @returns {Promise<any>}
     */
    async delete(endpoint, options = {}) {
        return this.request(endpoint, {
            method: 'DELETE',
            ...options,
        });
    }

    // ==================== UTILITIES ====================

    /**
     * Verificar si el backend está disponible
     * @returns {Promise<boolean>}
     */
    async checkHealth() {
        try {
            const response = await fetch(`${this.baseURL.replace('/api', '')}/health`);
            return response.ok;
        } catch (error) {
            console.error('❌ Backend no disponible:', error);
            return false;
        }
    }

    /**
     * Obtener información del servidor
     * @returns {Promise<object|null>}
     */
    async getServerInfo() {
        try {
            const response = await fetch(this.baseURL.replace('/api', ''));
            return await response.json();
        } catch (error) {
            console.error('Error obteniendo info del servidor:', error);
            return null;
        }
    }

    /**
     * Configurar nueva URL base
     * @param {string} url
     */
    setBaseURL(url) {
        this.baseURL = url;
        console.log(`📡 Nueva URL base configurada: ${url}`);
    }

    /**
     * Obtener URL base actual
     * @returns {string}
     */
    getBaseURL() {
        return this.baseURL;
    }
}

// Exportar instancia única (Singleton)
export default new ApiClient();