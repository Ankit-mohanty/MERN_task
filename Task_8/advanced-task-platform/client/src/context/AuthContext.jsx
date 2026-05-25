import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { authApi } from '../api/index.js';
import toast from 'react-hot-toast';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const stored = localStorage.getItem('user');
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });
  const [token, setToken] = useState(() => localStorage.getItem('token'));
  const [loading, setLoading] = useState(true);

  const saveAuth = (token, user) => {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
    setToken(token);
    setUser(user);
  };

  const clearAuth = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setToken(null);
    setUser(null);
  };

  const login = async (data) => {
    const res = await authApi.login(data);
    const { token, user } = res.data;
    saveAuth(token, user);
    toast.success(`Welcome back, ${user.name}!`);
    return user;
  };

  const register = async (data) => {
    const res = await authApi.register(data);
    const { token, user } = res.data;
    saveAuth(token, user);
    toast.success(`Welcome to TaskFlow, ${user.name}!`);
    return user;
  };

  const logout = useCallback(() => {
    clearAuth();
    toast.success('Logged out successfully');
  }, []);

  const refreshUser = useCallback(async () => {
    if (!token) return;
    try {
      const res = await authApi.getMe();
      const freshUser = res.data.user;
      setUser(freshUser);
      localStorage.setItem('user', JSON.stringify(freshUser));
    } catch {
      clearAuth();
    }
  }, [token]);

  useEffect(() => {
    const init = async () => {
      if (token) {
        await refreshUser();
      }
      setLoading(false);
    };
    init();
  }, []);

  const value = {
    user,
    token,
    loading,
    isAuthenticated: !!token && !!user,
    login,
    register,
    logout,
    refreshUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
