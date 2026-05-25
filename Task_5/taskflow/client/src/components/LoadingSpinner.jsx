// client/src/components/LoadingSpinner.jsx
import styles from './LoadingSpinner.module.css';

export default function LoadingSpinner({ size = 40, text = 'Loading…' }) {
  return (
    <div className={styles.wrap}>
      <div className={styles.spinner} style={{ width: size, height: size }} />
      {text && <p className={styles.text}>{text}</p>}
    </div>
  );
}
