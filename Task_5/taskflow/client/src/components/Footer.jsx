// client/src/components/Footer.jsx
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <span className={styles.brand}>
          Task<span>Flow</span>
        </span>
        <span className={styles.copy}>
          Built with React + Express + MongoDB
        </span>
        <span className={styles.copy}>
          MERN Stack Assignment — Task 5
        </span>
      </div>
    </footer>
  );
}
