// client/src/pages/Home.jsx
import { Link } from 'react-router-dom';
import { useEffect } from 'react';
import { useTaskContext } from '../context/TaskContext.jsx';
import styles from './Home.module.css';

export default function Home() {
  const { stats, refreshStats } = useTaskContext();

  useEffect(() => { refreshStats(); }, [refreshStats]);

  const features = [
    { icon: '⚡', title: 'RESTful API',     desc: 'Full CRUD over Express.js with proper HTTP status codes, error handling, and Joi validation.' },
    { icon: '🍃', title: 'MongoDB Backend', desc: 'Mongoose schemas with timestamps, virtual fields, and compound indexes for performant queries.' },
    { icon: '⚛️',  title: 'React Frontend', desc: 'Vite-powered SPA with custom hooks, Axios service layer, and real-time UI updates.' },
    { icon: '🔒', title: 'Secure by Design', desc: 'Helmet headers, CORS policy, input sanitisation, and environment variable protection.' },
  ];

  return (
    <main className={styles.page}>
      {/* Hero */}
      <section className={styles.hero}>
        <div className={`container ${styles.heroInner}`}>
          <div className={`page-enter ${styles.heroText}`}>
            <span className={styles.badge}>MERN Stack · Task 5 · API Integration</span>
            <h1 className={styles.headline}>
              Manage Tasks.<br />
              <span className={styles.accent}>Ship Faster.</span>
            </h1>
            <p className={styles.sub}>
              A full-stack task management system with a RESTful API,
              real-time CRUD operations, and a professional React dashboard.
            </p>
            <div className={styles.cta}>
              <Link to="/dashboard" className={styles.ctaPrimary}>Go to Dashboard</Link>
              <Link to="/tasks/new" className={styles.ctaSecondary}>
                <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
                  <path d="M7.5 1v13M1 7.5h13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
                </svg>
                New Task
              </Link>
            </div>
          </div>

          {/* Live stats */}
          {stats && (
            <div className={`page-enter ${styles.statsGrid}`}>
              {[
                { label: 'Total',       val: stats.total,       color: '#f59e0b' },
                { label: 'To Do',       val: stats.todo,        color: '#8b91a8' },
                { label: 'In Progress', val: stats.inProgress,  color: '#3b82f6' },
                { label: 'Done',        val: stats.done,        color: '#10b981' },
              ].map(s => (
                <div key={s.label} className={styles.statBox} style={{ '--c': s.color }}>
                  <strong>{s.val}</strong>
                  <span>{s.label}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Features */}
      <section className={styles.features}>
        <div className="container">
          <h2 className={styles.secTitle}>What's Under the Hood</h2>
          <div className={styles.featureGrid}>
            {features.map(f => (
              <div key={f.title} className={styles.featureCard}>
                <span className={styles.featureIcon}>{f.icon}</span>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </main>
  );
}
