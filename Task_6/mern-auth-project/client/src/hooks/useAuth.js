import { useCallback } from 'react';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import useAuthStore from '../store/authStore.js';
import { authAPI } from '../api/auth.api.js';

const useAuth = () => {
  const { user, isAuthenticated, isLoading, setAuth, clearAuth, updateUser } = useAuthStore();
  const navigate = useNavigate();

  const register = useCallback(async (data) => {
    const { confirmPassword, ...payload } = data;
    const res = await authAPI.register(payload);
    const { user, token } = res.data.data;
    setAuth(user, token);
    toast.success('Account created successfully!');
    navigate('/dashboard');
  }, [setAuth, navigate]);

  const login = useCallback(async (data) => {
    const res = await authAPI.login(data);
    const { user, token } = res.data.data;
    setAuth(user, token);
    toast.success(`Welcome back, ${user.name}!`);
    navigate('/dashboard');
  }, [setAuth, navigate]);

  const logout = useCallback(async () => {
    try {
      await authAPI.logout();
    } catch {
      // silently fail
    } finally {
      clearAuth();
      toast.success('Logged out successfully');
      navigate('/login');
    }
  }, [clearAuth, navigate]);

  const updateProfile = useCallback(async (data) => {
    const res = await authAPI.updateProfile(data);
    updateUser(res.data.data.user);
    toast.success('Profile updated!');
  }, [updateUser]);

  return { user, isAuthenticated, isLoading, register, login, logout, updateProfile };
};

export default useAuth;
