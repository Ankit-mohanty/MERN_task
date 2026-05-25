// client/src/components/StatCard.jsx
import styles from './StatCard.module.css';

export default function StatCard({ label, value, color, icon }) {
  return (
    <div className={styles.card} style={{ '--c': color }}>
      <div className={styles.iconWrap}>{icon}</div>
      <div className={styles.info}>
        <span className={styles.value}>{value ?? '—'}</span>
        <span className={styles.label}>{label}</span>
      </div>
      <div className={styles.glow} />
    </div>
  );
}
