import { Navigate, Outlet } from 'react-router-dom';
import useAuthStore from '../store/authStore.js';

const GuestRoute = () => {
  const { isAuthenticated, isInitialized } = useAuthStore();

  if (!isInitialized) return null;

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  return <Outlet />;
};

export default GuestRoute;
