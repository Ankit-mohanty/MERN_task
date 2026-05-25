// client/src/components/ErrorBanner.jsx
import styles from './ErrorBanner.module.css';

export default function ErrorBanner({ message, onRetry }) {
  return (
    <div className={styles.banner} role="alert">
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <circle cx="10" cy="10" r="9" stroke="var(--red)" strokeWidth="1.5"/>
        <path d="M10 6v5M10 14v.5" stroke="var(--red)" strokeWidth="1.8" strokeLinecap="round"/>
      </svg>
      <span className={styles.msg}>{message}</span>
      {onRetry && (
        <button className={styles.retry} onClick={onRetry}>Retry</button>
      )}
    </div>
  );
}
