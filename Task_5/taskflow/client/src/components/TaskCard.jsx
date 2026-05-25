// client/src/components/TaskCard.jsx
import { Link } from 'react-router-dom';
import { STATUS_CONFIG, PRIORITY_CONFIG, formatDate, isOverdue, isDueSoon } from '../utils/helpers.js';
import styles from './TaskCard.module.css';

export default function TaskCard({ task, onDelete }) {
  const sc = STATUS_CONFIG[task.status]   || STATUS_CONFIG.todo;
  const pc = PRIORITY_CONFIG[task.priority] || PRIORITY_CONFIG.medium;
  const overdue = isOverdue(task.dueDate, task.status);
  const dueSoon = isDueSoon(task.dueDate, task.status);

  return (
    <article className={`${styles.card} ${overdue ? styles.overdue : ''}`}>
      {/* Priority stripe */}
      <span className={styles.stripe} style={{ background: pc.color }} />

      <div className={styles.body}>
        {/* Badges */}
        <div className={styles.badges}>
          <span className={styles.badge} style={{ color: sc.color, background: sc.bg }}>
            <span className={styles.dot} style={{ background: sc.dot }} />
            {sc.label}
          </span>
          <span className={styles.badge} style={{ color: pc.color, background: pc.bg }}>
            {pc.label}
          </span>
          {overdue && (
            <span className={`${styles.badge} ${styles.badgeOverdue}`}>Overdue</span>
          )}
          {dueSoon && !overdue && (
            <span className={`${styles.badge} ${styles.badgeDueSoon}`}>Due Soon</span>
          )}
        </div>

        {/* Title */}
        <h3 className={`${styles.title} ${task.status === 'done' ? styles.done : ''}`}>
          {task.title}
        </h3>

        {/* Description */}
        {task.description && (
          <p className={styles.desc}>{task.description}</p>
        )}

        {/* Tags */}
        {task.tags?.length > 0 && (
          <div className={styles.tags}>
            {task.tags.slice(0, 4).map(t => (
              <span key={t} className={styles.tag}>{t}</span>
            ))}
            {task.tags.length > 4 && (
              <span className={styles.tag}>+{task.tags.length - 4}</span>
            )}
          </div>
        )}

        {/* Footer */}
        <div className={styles.footer}>
          {task.dueDate ? (
            <span className={`${styles.due} ${overdue ? styles.dueOverdue : ''} ${dueSoon ? styles.dueSoon : ''}`}>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <circle cx="6" cy="6" r="5" stroke="currentColor" strokeWidth="1.2"/>
                <path d="M6 3.5v2.5l1.5 1.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
              </svg>
              {formatDate(task.dueDate)}
            </span>
          ) : (
            <span className={styles.noDate}>No due date</span>
          )}

          <div className={styles.actions}>
            <Link to={`/tasks/${task._id}/edit`} className={styles.editBtn} title="Edit">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M9.5 1.5l3 3L4 13H1v-3L9.5 1.5z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/>
              </svg>
            </Link>
            <button
              className={styles.deleteBtn}
              onClick={() => onDelete(task._id, task.title)}
              title="Delete"
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M2 3.5h10M5 3.5V2h4v1.5M5.5 6v4M8.5 6v4M3 3.5l.7 8h6.6l.7-8" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
