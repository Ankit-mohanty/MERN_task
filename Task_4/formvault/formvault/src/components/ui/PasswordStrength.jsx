// src/components/ui/PasswordStrength.jsx
import { getPasswordStrength } from '../../utils/validationSchema';
import styles from './PasswordStrength.module.css';

export default function PasswordStrength({ password }) {
  const { label, color, percent, score } = getPasswordStrength(password);

  if (!password) return null;

  const checks = [
    { label: 'Min. 8 characters',       met: password.length >= 8 },
    { label: 'Uppercase letter',         met: /[A-Z]/.test(password) },
    { label: 'Lowercase letter',         met: /[a-z]/.test(password) },
    { label: 'Number',                   met: /[0-9]/.test(password) },
    { label: 'Special character',        met: /[^A-Za-z0-9]/.test(password) },
  ];

  return (
    <div className={styles.container}>
      {/* Strength bar */}
      <div className={styles.barRow}>
        <div className={styles.barTrack}>
          <div
            className={styles.barFill}
            style={{ width: `${percent}%`, backgroundColor: color }}
          />
        </div>
        <span className={styles.label} style={{ color }}>
          {label}
        </span>
      </div>

      {/* Checklist */}
      <ul className={styles.checks}>
        {checks.map((c) => (
          <li key={c.label} className={`${styles.check} ${c.met ? styles.met : ''}`}>
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              {c.met
                ? <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                : <circle cx="6" cy="6" r="4" stroke="currentColor" strokeWidth="1.5"/>
              }
            </svg>
            {c.label}
          </li>
        ))}
      </ul>
    </div>
  );
}
