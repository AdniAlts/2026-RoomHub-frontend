import api from './api';
import type { LoginDto, RegisterDto, AuthResponse } from '../types';

const TOKEN_KEY = 'roomhub_token';

export const authService = {
    login: async (data: LoginDto): Promise<AuthResponse> => {
        const response = await api.post<AuthResponse>('/Auth/login', data);
        const authData = response.data;
        localStorage.setItem(TOKEN_KEY, authData.token);
        return authData;
    },

    register: async (data: RegisterDto): Promise<AuthResponse> => {
        const response = await api.post<AuthResponse>('/Auth/register', data);
        const authData = response.data;
        localStorage.setItem(TOKEN_KEY, authData.token);
        return authData;
    },

    getMe: async (): Promise<AuthResponse> => {
        const response = await api.get<AuthResponse>('/Auth/me');
        return response.data;
    },

    getToken: (): string | null => {
        return localStorage.getItem(TOKEN_KEY);
    },

    logout: (): void => {
        localStorage.removeItem(TOKEN_KEY);
    },

    isAuthenticated: (): boolean => {
        return !!localStorage.getItem(TOKEN_KEY);
    },
};
