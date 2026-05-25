// src/pages/Login.jsx
import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import { useUsers } from '../context/UserContext';
import Button from '../components/ui/Button';
import InputField from '../components/ui/InputField';
import styles from './Login.module.css';

const DEMO_USER = {
  username: 'demo_user',
  email: 'demo@formvault.com',
  password: 'Demo@1234',
};

export default function Login() {
  const { login } = useAuth();
  const { users } = useUsers();
  const navigate  = useNavigate();
  const location  = useLocation();

  const [form, setForm]         = useState({ identity: '', password: '' });
  const [errors, setErrors]     = useState({});
  const [loading, setLoading]   = useState(false);
  const [showPw, setShowPw]     = useState(false);

  const from = location.state?.from?.pathname || '/dashboard';

  const handleChange = e => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
    setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const identity = form.identity.trim().toLowerCase();
    const password = form.password;

    if (!identity || !password) {
      setErrors({
        identity: !identity ? 'Enter your username or email.' : '',
        password: !password ? 'Enter your password.' : '',
      });
      return;
    }

    const isDemoUser =
      (identity === DEMO_USER.username || identity === DEMO_USER.email) &&
      password === DEMO_USER.password;

    const matchedUser = users.find(user => {
      const username = user.username?.trim().toLowerCase();
      const email = user.email?.trim().toLowerCase();
      return (identity === username || identity === email) && password === user.password;
    });

    if (!isDemoUser && !matchedUser) {
      setErrors({ password: 'Username/email and password do not match.' });
      return;
    }

    setLoading(true);
    await new Promise(r => setTimeout(r, 600));
    login();
    toast.success('Logged in!');
    navigate(from, { replace: true });
  };

  return (
    <main className={`page-wrapper ${styles.page}`}>
      <div className={styles.card}>
        <div className={styles.header}>
          <h1 className={styles.title}>Protected Area</h1>
          <p className={styles.sub}>
            This page requires authentication. Use the demo credentials below.
          </p>
        </div>

        <form onSubmit={handleSubmit} className={styles.form} noValidate>
          <InputField
            label="Username or Email"
            name="identity"
            type="text"
            placeholder="Enter username or email"
            error={errors.identity}
            onChange={handleChange}
            value={form.identity}
            register={null}
            required
            icon={
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <circle cx="8" cy="6" r="3" stroke="currentColor" strokeWidth="1.4"/>
                <path d="M2 14c0-3.3 2.7-6 6-6s6 2.7 6 6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
              </svg>
            }
          />

          <InputField
            label="Password"
            name="password"
            type={showPw ? 'text' : 'password'}
            placeholder="Enter password"
            error={errors.password}
            onChange={handleChange}
            value={form.password}
            register={null}
            required
            rightElement={
              <button type="button" className={styles.eyeBtn} onClick={() => setShowPw(v => !v)}>
                {showPw
                  ? <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M2 2l12 12M6.67 6.77A3 3 0 0110.5 10.1" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/><path d="M1.5 8s2-4.5 6.5-4.5c1.28 0 2.42.35 3.39.88M11.7 11.8C10.57 12.5 9.1 13 7.5 13 3 13 1.5 8 1.5 8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></svg>
                  : <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M1.5 8s2-4.5 6.5-4.5S14.5 8 14.5 8s-2 4.5-6.5 4.5S1.5 8 1.5 8z" stroke="currentColor" strokeWidth="1.4"/><circle cx="8" cy="8" r="2" stroke="currentColor" strokeWidth="1.4"/></svg>
                }
              </button>
            }
          />

          <Button type="submit" loading={loading} fullWidth size="lg">
            {loading ? 'Verifying...' : 'Log In'}
          </Button>
        </form>
      </div>
    </main>
  );
}
