// client/src/pages/NotFound.jsx
import { Link, useNavigate } from 'react-router-dom';
import styles from './NotFound.module.css';

export default function NotFound() {
  const navigate = useNavigate();
  return (
    <main className={styles.page}>
      <div className={styles.content}>
        <div className={styles.code}>404</div>
        <h1 className={styles.title}>Page Not Found</h1>
        <p className={styles.sub}>The route you're looking for doesn't exist on this server.</p>
        <div className={styles.actions}>
          <Link to="/" className={styles.primary}>Go Home</Link>
          <button className={styles.secondary} onClick={() => navigate(-1)}>← Go Back</button>
        </div>
      </div>
    </main>
  );
}
