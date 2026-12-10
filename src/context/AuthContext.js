'use client';

import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { login as apiLogin, logout as apiLogout, getMe } from '@/lib/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const router = useRouter();

  // Validate existing token on mount
  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem('admin-token');
      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const user = await getMe();
        setAdmin(user);
        setIsAuthenticated(true);
      } catch {
        localStorage.removeItem('admin-token');
        setAdmin(null);
        setIsAuthenticated(false);
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  const login = useCallback(
    async (email, password) => {
      const data = await apiLogin(email, password);
      localStorage.setItem('admin-token', data.accessToken);
      setAdmin(data.admin || data.user || data);
      setIsAuthenticated(true);
      return data;
    },
    []
  );

  const logout = useCallback(async () => {
    try {
      await apiLogout();
    } catch {
      // Proceed with local logout even if API call fails
    } finally {
      localStorage.removeItem('admin-token');
      setAdmin(null);
      setIsAuthenticated(false);
      router.push('/admin/login');
    }
  }, [router]);

  return (
    <AuthContext.Provider value={{ admin, loading, isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
