
import apiClient from './apiClient';

class UserAPI {
    // Obtener todos los usuarios (paginado)
    async getUsers(page = 1, limit = 10) {
        const response = await apiClient.get(`/users?page=${page}&limit=${limit}`);
        return response;
    }

    // Obtener un usuario por ID
    async getUserById(userId) {
        const response = await apiClient.get(`/users/${userId}`);
        return response.data;
    }

    // Actualizar usuario
    async updateUser(userId, updates) {
        const response = await apiClient.put(`/users/${userId}`, updates);
        return response.data;
    }

    // Desactivar usuario
    async deleteUser(userId) {
        await apiClient.delete(`/users/${userId}`);
    }

    // Buscar usuarios
    async searchUsers(query) {
        const response = await apiClient.get(`/users/search?q=${encodeURIComponent(query)}`);
        return response.data;
    }

    // Obtener estadísticas del usuario
    async getUserStats(userId) {
        const response = await apiClient.get(`/users/${userId}/stats`);
        return response.data;
    }

    // Reactivar usuario
    async reactivateUser(userId) {
        const response = await apiClient.put(`/users/${userId}/reactivate`);
        return response.data;
    }
}

export default new UserAPI();