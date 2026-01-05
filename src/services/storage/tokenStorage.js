// frontend/src/services/storage/tokenStorage.js
import AsyncStorage from '@react-native-async-storage/async-storage';

const TOKEN_KEY = 'auth_token';
const USER_KEY = 'user_data';

class TokenStorage {
    // ==================== TOKEN ====================

    // Guardar token
    async setToken(token) {
        try {
            await AsyncStorage.setItem(TOKEN_KEY, token);
            return true;
        } catch (error) {
            console.error('Error guardando token:', error);
            return false;
        }
    }

    // Obtener token
    async getToken() {
        try {
            const token = await AsyncStorage.getItem(TOKEN_KEY);
            return token;
        } catch (error) {
            console.error('Error obteniendo token:', error);
            return null;
        }
    }

    // Eliminar token
    async removeToken() {
        try {
            await AsyncStorage.removeItem(TOKEN_KEY);
            return true;
        } catch (error) {
            console.error('Error eliminando token:', error);
            return false;
        }
    }

    // Verificar si existe token
    async hasToken() {
        try {
            const token = await this.getToken();
            return token !== null;
        } catch (error) {
            console.error('Error verificando token:', error);
            return false;
        }
    }

    // ==================== USER DATA ====================

    // Guardar datos del usuario
    async setUser(userData) {
        try {
            await AsyncStorage.setItem(USER_KEY, JSON.stringify(userData));
            return true;
        } catch (error) {
            console.error('Error guardando usuario:', error);
            return false;
        }
    }

    // Obtener datos del usuario
    async getUser() {
        try {
            const userData = await AsyncStorage.getItem(USER_KEY);
            return userData ? JSON.parse(userData) : null;
        } catch (error) {
            console.error('Error obteniendo usuario:', error);
            return null;
        }
    }

    // Eliminar datos del usuario
    async removeUser() {
        try {
            await AsyncStorage.removeItem(USER_KEY);
            return true;
        } catch (error) {
            console.error('Error eliminando usuario:', error);
            return false;
        }
    }

    // ==================== SESIÓN COMPLETA ====================

    // Guardar sesión completa (token + usuario)
    async setSession(token, userData) {
        try {
            await Promise.all([
                this.setToken(token),
                this.setUser(userData)
            ]);
            return true;
        } catch (error) {
            console.error('Error guardando sesión:', error);
            return false;
        }
    }

    // Obtener sesión completa
    async getSession() {
        try {
            const [token, user] = await Promise.all([
                this.getToken(),
                this.getUser()
            ]);
            return { token, user };
        } catch (error) {
            console.error('Error obteniendo sesión:', error);
            return { token: null, user: null };
        }
    }

    // Limpiar sesión completa
    async clearSession() {
        try {
            await Promise.all([
                this.removeToken(),
                this.removeUser()
            ]);
            return true;
        } catch (error) {
            console.error('Error limpiando sesión:', error);
            return false;
        }
    }

    // ==================== UTILIDADES ====================

    // Verificar si hay una sesión activa
    async hasActiveSession() {
        try {
            const { token, user } = await this.getSession();
            return token !== null && user !== null;
        } catch (error) {
            console.error('Error verificando sesión:', error);
            return false;
        }
    }

    // Actualizar datos del usuario (mantener token)
    async updateUser(updates) {
        try {
            const currentUser = await this.getUser();
            if (!currentUser) {
                throw new Error('No hay usuario en sesión');
            }

            const updatedUser = { ...currentUser, ...updates };
            await this.setUser(updatedUser);
            return updatedUser;
        } catch (error) {
            console.error('Error actualizando usuario:', error);
            throw error;
        }
    }

    // Debugging: Ver todos los datos almacenados
    async debugStorage() {
        try {
            const session = await this.getSession();
            console.log('=== DEBUG STORAGE ===');
            console.log('Token:', session.token ? '✓ Existe' : '✗ No existe');
            console.log('User:', session.user ? session.user : '✗ No existe');
            console.log('===================');
            return session;
        } catch (error) {
            console.error('Error en debug:', error);
        }
    }
}

export default new TokenStorage();