// client/src/components/EmptyState.jsx
import { Link } from 'react-router-dom';
import styles from './EmptyState.module.css';

export default function EmptyState({ title = 'No tasks found', message, action }) {
  return (
    <div className={styles.wrap}>
      <div className={styles.icon}>
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
          <rect x="8" y="12" width="32" height="28" rx="4" stroke="currentColor" strokeWidth="1.5"/>
          <path d="M16 22h16M16 28h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          <circle cx="36" cy="12" r="7" fill="var(--bg-card)" stroke="currentColor" strokeWidth="1.5"/>
          <path d="M33 12h6M36 9v6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
      </div>
      <h3 className={styles.title}>{title}</h3>
      {message && <p className={styles.message}>{message}</p>}
      {action && (
        <Link to={action.to} className={styles.btn}>{action.label}</Link>
      )}
    </div>
  );
}
