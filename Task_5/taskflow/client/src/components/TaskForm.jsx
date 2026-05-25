// client/src/components/TaskForm.jsx
import { useState } from 'react';
import styles from './TaskForm.module.css';

const STATUSES   = ['todo', 'in-progress', 'done'];
const PRIORITIES = ['low', 'medium', 'high'];

const EMPTY = {
  title: '', description: '', status: 'todo',
  priority: 'medium', dueDate: '', tags: '',
};

export default function TaskForm({ initialData = {}, onSubmit, loading, submitLabel = 'Save' }) {
  const [form, setForm]     = useState({ ...EMPTY, ...initialData });
  const [errors, setErrors] = useState({});

  const change = (e) => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
    if (errors[name]) setErrors(p => ({ ...p, [name]: '' }));
  };

  const validate = () => {
    const errs = {};
    if (!form.title.trim())              errs.title = 'Title is required';
    if (form.title.trim().length < 2)    errs.title = 'Title must be at least 2 characters';
    if (form.title.trim().length > 120)  errs.title = 'Title cannot exceed 120 characters';
    if (form.description.length > 1000)  errs.description = 'Description cannot exceed 1000 characters';
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }

    const payload = {
      title:       form.title.trim(),
      description: form.description.trim(),
      status:      form.status,
      priority:    form.priority,
      dueDate:     form.dueDate || null,
      tags:        form.tags
        ? form.tags.split(',').map(t => t.trim()).filter(Boolean)
        : [],
    };
    onSubmit(payload);
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>

      {/* Title */}
      <div className={styles.field}>
        <label className={styles.label} htmlFor="title">
          Title <span className={styles.req}>*</span>
        </label>
        <input
          id="title" name="title" type="text"
          className={`${styles.input} ${errors.title ? styles.inputErr : ''}`}
          placeholder="What needs to be done?"
          value={form.title} onChange={change} maxLength={120}
        />
        {errors.title && <p className={styles.err}>{errors.title}</p>}
        <p className={styles.hint}>{form.title.length}/120</p>
      </div>

      {/* Description */}
      <div className={styles.field}>
        <label className={styles.label} htmlFor="description">Description</label>
        <textarea
          id="description" name="description"
          className={`${styles.textarea} ${errors.description ? styles.inputErr : ''}`}
          placeholder="Optional details…"
          rows={4} maxLength={1000}
          value={form.description} onChange={change}
        />
        {errors.description && <p className={styles.err}>{errors.description}</p>}
        <p className={styles.hint}>{form.description.length}/1000</p>
      </div>

      {/* Status + Priority row */}
      <div className={styles.row}>
        <div className={styles.field}>
          <label className={styles.label} htmlFor="status">Status</label>
          <select id="status" name="status" className={styles.select} value={form.status} onChange={change}>
            {STATUSES.map(s => (
              <option key={s} value={s}>
                {s === 'in-progress' ? 'In Progress' : s.charAt(0).toUpperCase() + s.slice(1)}
              </option>
            ))}
          </select>
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="priority">Priority</label>
          <select id="priority" name="priority" className={styles.select} value={form.priority} onChange={change}>
            {PRIORITIES.map(p => (
              <option key={p} value={p}>{p.charAt(0).toUpperCase() + p.slice(1)}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Due date */}
      <div className={styles.field}>
        <label className={styles.label} htmlFor="dueDate">Due Date</label>
        <input
          id="dueDate" name="dueDate" type="date"
          className={styles.input}
          value={form.dueDate ? form.dueDate.slice(0, 10) : ''}
          onChange={change}
        />
      </div>

      {/* Tags */}
      <div className={styles.field}>
        <label className={styles.label} htmlFor="tags">Tags</label>
        <input
          id="tags" name="tags" type="text"
          className={styles.input}
          placeholder="react, backend, urgent  (comma-separated)"
          value={form.tags} onChange={change}
        />
        <p className={styles.hint}>Separate tags with commas. Max 10.</p>
      </div>

      {/* Submit */}
      <button type="submit" className={styles.submitBtn} disabled={loading}>
        {loading
          ? <><span className={styles.btnSpinner} />Saving…</>
          : submitLabel
        }
      </button>
    </form>
  );
}
