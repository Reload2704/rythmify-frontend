// src/contexts/AuthContext.js
import React, { createContext, useState, useEffect } from 'react';
import authAPI from '../services/api/authAPI';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        checkUser();
    }, []);

    const checkUser = async () => {
        try {
            setLoading(true);
            const response = await authAPI.getMe();

            if (response.success) {
                setUser(response.user);
            }
        } catch (error) {
            console.error('Error checking user:', error);
            setError(error.message);
        } finally {
            setLoading(false);
        }
    };

    const signIn = async (email, password) => {
        try {
            setLoading(true);
            setError(null);

            const response = await authAPI.login(email, password);

            if (response.success) {
                setUser(response.user);
            }

            return response;
        } catch (error) {
            console.error('Sign in error:', error);
            setError(error.message);
            return { success: false, error: error.message };
        } finally {
            setLoading(false);
        }
    };

    const signUp = async (name, email, password) => {
        try {
            setLoading(true);
            setError(null);

            const response = await authAPI.register(name, email, password);

            if (response.success) {
                setUser(response.user);
            }

            return response;
        } catch (error) {
            console.error('Sign up error:', error);
            setError(error.message);
            return { success: false, error: error.message };
        } finally {
            setLoading(false);
        }
    };

    const signOut = async () => {
        try {
            setLoading(true);
            await authAPI.logout();
            setUser(null);
            setError(null);
        } catch (error) {
            console.error('Sign out error:', error);
            setError(error.message);
        } finally {
            setLoading(false);
        }
    };

    const updateProfile = async (updates) => {
        try {
            setLoading(true);
            setError(null);

            const response = await authAPI.updateProfile(updates);

            if (response.success) {
                setUser(response.user);
            }

            return response;
        } catch (error) {
            console.error('Update profile error:', error);
            setError(error.message);
            return { success: false, error: error.message };
        } finally {
            setLoading(false);
        }
    };

    const changePassword = async (currentPassword, newPassword) => {
        try {
            setLoading(true);
            setError(null);

            const response = await authAPI.changePassword(currentPassword, newPassword);

            return response;
        } catch (error) {
            console.error('Change password error:', error);
            setError(error.message);
            return { success: false, error: error.message };
        } finally {
            setLoading(false);
        }
    };

    const value = {
        user,
        loading,
        error,
        signIn,
        signUp,
        signOut,
        updateProfile,
        changePassword,
        isAuthenticated: !!user,
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};