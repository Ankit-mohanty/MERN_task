// src/components/ui/UserCard.jsx
import { useState } from 'react';
import styles from './UserCard.module.css';

const ROLE_COLORS = {
  developer: { bg: '#e8f0fe', color: '#1a73e8' },
  designer:  { bg: '#fce8fd', color: '#9c27b0' },
  manager:   { bg: '#fff8e8', color: '#e09a1a' },
  analyst:   { bg: '#e8fdf0', color: '#2d9e6e' },
  other:     { bg: '#f0f0f0', color: '#666' },
};

export default function UserCard({ user, onRemove }) {
  const [removing, setRemoving] = useState(false);

  const roleStyle = ROLE_COLORS[user.role] || ROLE_COLORS.other;
  const date = new Date(user.createdAt).toLocaleDateString('en-IN', {
    day: '2-digit', month: 'short', year: 'numeric',
  });

  const handleRemove = () => {
    setRemoving(true);
    setTimeout(() => onRemove(user.id), 280);
  };

  return (
    <div className={`${styles.card} ${removing ? styles.removing : ''}`}>
      {/* Header */}
      <div className={styles.header}>
        <div className={styles.avatar}>
          <img src={user.avatar} alt={user.username} onError={(e) => { e.target.style.display='none'; }} />
          <span className={styles.avatarFallback}>
            {user.username?.[0]?.toUpperCase()}
          </span>
        </div>

        <div className={styles.headerInfo}>
          <h3 className={styles.name}>@{user.username}</h3>
          <p className={styles.email}>{user.email}</p>
        </div>

        <button
          className={styles.removeBtn}
          onClick={handleRemove}
          aria-label={`Remove ${user.username}`}
          title="Remove user"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
          </svg>
        </button>
      </div>

      {/* Role badge */}
      <span
        className={styles.role}
        style={{ background: roleStyle.bg, color: roleStyle.color }}
      >
        {user.role}
      </span>

      {/* Bio */}
      {user.bio && (
        <p className={styles.bio}>{user.bio}</p>
      )}

      {/* Skills */}
      {user.skills?.length > 0 && (
        <div className={styles.skills}>
          {user.skills.map(s => (
            <span key={s} className={styles.skill}>{s}</span>
          ))}
        </div>
      )}

      {/* Footer */}
      <div className={styles.footer}>
        <span className={styles.date}>Joined {date}</span>
        {user.website && (
          <a
            href={user.website}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.website}
          >
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M6 1.5a4.5 4.5 0 100 9 4.5 4.5 0 000-9zM1.5 6h9M6 1.5C4.5 3 3.75 4.5 3.75 6s.75 3 2.25 4.5M6 1.5C7.5 3 8.25 4.5 8.25 6S7.5 9 6 10.5" stroke="currentColor" strokeWidth="1.2"/>
            </svg>
            Website
          </a>
        )}
      </div>
    </div>
  );
}
