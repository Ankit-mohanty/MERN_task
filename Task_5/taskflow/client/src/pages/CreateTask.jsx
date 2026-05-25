// client/src/pages/CreateTask.jsx
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { taskService } from '../services/taskService.js';
import { useTaskContext } from '../context/TaskContext.jsx';
import TaskForm from '../components/TaskForm.jsx';
import styles from './FormPage.module.css';

export default function CreateTask() {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { refreshStats } = useTaskContext();

  const handleSubmit = async (payload) => {
    setLoading(true);
    try {
      await taskService.create(payload);
      toast.success('Task created!');
      refreshStats();
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className={styles.page}>
      <div className={`container ${styles.inner}`}>
        <div className={`page-enter ${styles.card}`}>
          <div className={styles.header}>
            <Link to="/dashboard" className={styles.back}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M10 3L5 8l5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Dashboard
            </Link>
            <h1 className={styles.title}>Create New Task</h1>
            <p className={styles.subtitle}>Fill in the details below and hit Save.</p>
          </div>
          <TaskForm onSubmit={handleSubmit} loading={loading} submitLabel="Create Task" />
        </div>
      </div>
    </main>
  );
}
