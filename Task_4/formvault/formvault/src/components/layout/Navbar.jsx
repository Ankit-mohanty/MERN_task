// src/components/layout/Navbar.jsx
import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import styles from './Navbar.module.css';

export default function Navbar() {
  const { theme, toggle } = useTheme();
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { to: '/',          label: 'Home'      },
    { to: '/register',  label: 'Register'  },
    { to: '/dashboard', label: 'Dashboard' },
    { to: '/about',     label: 'About'     },
  ];

  const handleLogout = () => {
    logout();
    navigate('/');
    setMenuOpen(false);
  };

  return (
    <nav className={styles.nav}>
      <div className={`${styles.inner} container`}>
        {/* Logo */}
        <NavLink to="/" className={styles.logo} onClick={() => setMenuOpen(false)}>
          <span className={styles.logoIcon}>
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
              <rect x="2" y="2" width="18" height="18" rx="4" stroke="currentColor" strokeWidth="2"/>
              <path d="M7 11h8M7 7.5h5M7 14.5h3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
            </svg>
          </span>
          Form<strong>Vault</strong>
        </NavLink>

        {/* Desktop links */}
        <ul className={styles.links}>
          {navLinks.map(l => (
            <li key={l.to}>
              <NavLink
                to={l.to}
                className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ''}`}
                end={l.to === '/'}
              >
                {l.label}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Right controls */}
        <div className={styles.controls}>
          {/* Theme toggle */}
          <button
            className={styles.iconBtn}
            onClick={toggle}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          >
            {theme === 'light' ? (
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <circle cx="9" cy="9" r="4" stroke="currentColor" strokeWidth="1.6"/>
                <path d="M9 1v2M9 15v2M1 9h2M15 9h2M3.05 3.05l1.41 1.41M13.54 13.54l1.41 1.41M3.05 14.95l1.41-1.41M13.54 4.46l1.41-1.41" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
              </svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <path d="M15.5 10.5A6.5 6.5 0 017.5 2.5a6.5 6.5 0 100 13 6.5 6.5 0 008-5z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
              </svg>
            )}
          </button>

          {/* Auth button */}
          {isAuthenticated ? (
            <button className={`${styles.authBtn} ${styles.logout}`} onClick={handleLogout}>
              Logout
            </button>
          ) : (
            <NavLink to="/register" className={styles.authBtn}>
              Get Started
            </NavLink>
          )}

          {/* Hamburger */}
          <button
            className={styles.hamburger}
            onClick={() => setMenuOpen(o => !o)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            <span className={`${styles.bar} ${menuOpen ? styles.bar1Open : ''}`}/>
            <span className={`${styles.bar} ${menuOpen ? styles.bar2Open : ''}`}/>
            <span className={`${styles.bar} ${menuOpen ? styles.bar3Open : ''}`}/>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`${styles.mobileMenu} ${menuOpen ? styles.mobileMenuOpen : ''}`}>
        {navLinks.map(l => (
          <NavLink
            key={l.to}
            to={l.to}
            className={({ isActive }) => `${styles.mobileLink} ${isActive ? styles.active : ''}`}
            end={l.to === '/'}
            onClick={() => setMenuOpen(false)}
          >
            {l.label}
          </NavLink>
        ))}
        {isAuthenticated
          ? <button className={styles.mobileLogout} onClick={handleLogout}>Logout</button>
          : null
        }
      </div>
    </nav>
  );
}
