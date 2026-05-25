import { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import useAuthStore from '../store/authStore.js';
import authApi from '../api/authApi.js';
import LoadingSpinner from '../components/common/LoadingSpinner.jsx';
import toast from 'react-hot-toast';

const OAuthSuccessPage = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { setAuth } = useAuthStore();
  const token = searchParams.get('token');
  const error = searchParams.get('error');

  useEffect(() => {
    if (error) {
      toast.error('Google login failed. Please try again.');
      navigate('/login');
      return;
    }
    if (!token) { navigate('/login'); return; }
    localStorage.setItem('devhub_token', token);
    authApi.getMe()
      .then((res) => {
        setAuth(res.data.data.user, token);
        toast.success(`Welcome, ${res.data.data.user.name}! 🎉`);
        navigate('/dashboard');
      })
      .catch(() => { toast.error('Authentication failed'); navigate('/login'); });
  }, [token, error, navigate, setAuth]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-dark-950">
      <div className="glass-card p-10 text-center max-w-sm w-full">
        <LoadingSpinner size="xl" className="mx-auto mb-4" />
        <h2 className="text-xl font-semibold text-dark-100 mb-2">Completing sign in...</h2>
        <p className="text-dark-500 text-sm">Please wait while we set up your account.</p>
      </div>
    </div>
  );
};

export default OAuthSuccessPage;
