// src/pages/Home.jsx
import { Link } from 'react-router-dom';
import { useUsers } from '../context/UserContext';
import styles from './Home.module.css';

export default function Home() {
  const { users } = useUsers();

  const features = [
    {
      icon: (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <path d="M11 2L2 7v8l9 5 9-5V7L11 2z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/>
          <path d="M11 12a1 1 0 100-2 1 1 0 000 2z" fill="currentColor"/>
        </svg>
      ),
      title: 'Advanced Validation',
      desc: 'Real-time rules via Yup + React Hook Form. Password strength, regex patterns, custom cross-field checks.',
    },
    {
      icon: (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <rect x="3" y="3" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.8"/>
          <rect x="12" y="3" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.8"/>
          <rect x="3" y="12" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.8"/>
          <rect x="12" y="12" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.8"/>
        </svg>
      ),
      title: 'Dynamic DOM',
      desc: 'Live previews, character counters, add/remove form fields, animated transitions.',
    },
    {
      icon: (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="1.8"/>
          <path d="M11 7v4l3 3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
        </svg>
      ),
      title: 'SPA Routing',
      desc: 'React Router v6 with protected routes, 404 handling, and smooth page transitions.',
    },
    {
      icon: (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <path d="M4 4h6v6H4zM12 4h6v6h-6zM4 12h6v6H4zM12 12h6v6h-6z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/>
        </svg>
      ),
      title: 'User Dashboard',
      desc: 'Filterable, searchable user cards. Persisted to localStorage so data survives refreshes.',
    },
    {
      icon: (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <circle cx="11" cy="8" r="4" stroke="currentColor" strokeWidth="1.8"/>
          <path d="M3 19c0-4 3.58-7 8-7s8 3 8 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
        </svg>
      ),
      title: 'Dark / Light Mode',
      desc: 'Full theme system with CSS variables. Preference saved to localStorage.',
    },
    {
      icon: (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <path d="M2 6h18M6 2v4M16 2v4M2 10h18v10a2 2 0 01-2 2H4a2 2 0 01-2-2V10z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      title: 'Toast Notifications',
      desc: 'react-hot-toast for success, error, and info feedback. Non-blocking and accessible.',
    },
  ];

  return (
    <main className={`page-wrapper ${styles.page}`}>
      {/* Hero */}
      <section className={styles.hero}>
        <div className={`container ${styles.heroInner}`}>
          <div className={`stagger ${styles.heroText}`}>
            <span className={styles.badge}>React + Vite + React Hook Form + Yup</span>
            <h1 className={styles.headline}>
              The Complete<br />
              <span className={styles.accent}>Form System</span>
            </h1>
            <p className={styles.sub}>
              Production-grade form validation, dynamic DOM manipulation,
              and SPA routing — all in one assignment.
            </p>
            <div className={styles.heroCta}>
              <Link to="/register" className={styles.ctaPrimary}>
                Try the Form
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </Link>
              <Link to="/dashboard" className={styles.ctaSecondary}>
                View Dashboard ({users.length})
              </Link>
            </div>
          </div>

          {/* Stats strip */}
          <div className={styles.stats}>
            {[
              { val: '9+', label: 'Validation Rules' },
              { val: '5',  label: 'Pages + Routes' },
              { val: `${users.length}`, label: 'Registered Users' },
              { val: '∞',  label: 'LocalStorage' },
            ].map(s => (
              <div key={s.label} className={styles.stat}>
                <strong>{s.val}</strong>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className={styles.features}>
        <div className="container">
          <h2 className={styles.sectionTitle}>What's Inside</h2>
          <div className={`stagger ${styles.grid}`}>
            {features.map(f => (
              <div key={f.title} className={styles.featureCard}>
                <span className={styles.featureIcon}>{f.icon}</span>
                <h3 className={styles.featureTitle}>{f.title}</h3>
                <p className={styles.featureDesc}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
