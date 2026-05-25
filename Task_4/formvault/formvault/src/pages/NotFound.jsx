// src/pages/NotFound.jsx
import { Link, useNavigate } from 'react-router-dom';
import styles from './NotFound.module.css';

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <main className={`page-wrapper ${styles.page}`}>
      <div className={styles.content}>
        <div className={styles.code}>404</div>
        <h1 className={styles.title}>Page Not Found</h1>
        <p className={styles.sub}>
          That URL doesn't exist. Check the address or go back to safety.
        </p>
        <div className={styles.actions}>
          <Link to="/" className={styles.btnPrimary}>Go Home</Link>
          <button className={styles.btnSecondary} onClick={() => navigate(-1)}>
            ← Go Back
          </button>
        </div>
      </div>
    </main>
  );
}
