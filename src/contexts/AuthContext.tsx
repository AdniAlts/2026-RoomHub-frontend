import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { authService } from '../services/authService';
import type { User, LoginDto, RegisterDto } from '../types';

interface AuthContextType {
    user: User | null;
    isAuthenticated: boolean;
    loading: boolean;
    login: (data: LoginDto) => Promise<void>;
    register: (data: RegisterDto) => Promise<void>;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        checkAuth();
    }, []);

    const checkAuth = async () => {
        if (!authService.isAuthenticated()) {
            setLoading(false);
            return;
        }

        try {
            const data = await authService.getMe();
            setUser({
                userId: data.userId,
                username: data.username,
                fullName: data.fullName,
                studentId: data.studentId,
                role: data.role,
            });
        } catch {
            // Token invalid/expired
            authService.logout();
            setUser(null);
        } finally {
            setLoading(false);
        }
    };

    const login = async (data: LoginDto) => {
        const response = await authService.login(data);
        setUser({
            userId: response.userId,
            username: response.username,
            fullName: response.fullName,
            studentId: response.studentId,
            role: response.role,
        });
    };

    const register = async (data: RegisterDto) => {
        const response = await authService.register(data);
        setUser({
            userId: response.userId,
            username: response.username,
            fullName: response.fullName,
            studentId: response.studentId,
            role: response.role,
        });
    };

    const logout = () => {
        authService.logout();
        setUser(null);
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                isAuthenticated: !!user,
                loading,
                login,
                register,
                logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
