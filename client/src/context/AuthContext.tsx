import React, { createContext, useContext, useState, useEffect } from 'react';
import { AdminUser } from '../types';
import { adminLoginApi, getAdminMeApi } from '../services/api';

interface AuthContextType {
  admin: AdminUser | null;
  token: string | null;
  isAuthenticated: boolean;
  loading: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; message?: string }>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType>({
  admin: null,
  token: null,
  isAuthenticated: false,
  loading: true,
  login: async () => ({ success: false }),
  logout: () => {},
});

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [admin, setAdmin] = useState<AdminUser | null>(null);
  const [token, setToken] = useState<string | null>(localStorage.getItem('trendex_admin_token'));
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const verifyExistingToken = async () => {
      const savedToken = localStorage.getItem('trendex_admin_token');
      if (!savedToken) {
        setLoading(false);
        return;
      }

      try {
        const response = await getAdminMeApi();
        if (response.success && response.admin) {
          setAdmin(response.admin);
          setToken(savedToken);
        } else {
          logout();
        }
      } catch (err) {
        console.warn('Session expired or invalid token:', err);
        logout();
      } finally {
        setLoading(false);
      }
    };

    verifyExistingToken();
  }, []);

  const login = async (email: string, password: string) => {
    try {
      const res = await adminLoginApi({ email, password });
      if (res.success && res.token) {
        localStorage.setItem('trendex_admin_token', res.token);
        localStorage.setItem('trendex_admin_user', JSON.stringify(res.admin));
        setToken(res.token);
        setAdmin(res.admin);
        return { success: true };
      }
      return { success: false, message: 'Invalid credentials' };
    } catch (err: any) {
      const msg = err.response?.data?.message || 'Login failed. Please verify credentials.';
      return { success: false, message: msg };
    }
  };

  const logout = () => {
    localStorage.removeItem('trendex_admin_token');
    localStorage.removeItem('trendex_admin_user');
    setToken(null);
    setAdmin(null);
  };

  return (
    <AuthContext.Provider
      value={{
        admin,
        token,
        isAuthenticated: !!token && !!admin,
        loading,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
