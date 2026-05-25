// client/src/pages/EditTask.jsx
import { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { taskService } from '../services/taskService.js';
import { useTaskContext } from '../context/TaskContext.jsx';
import TaskForm from '../components/TaskForm.jsx';
import LoadingSpinner from '../components/LoadingSpinner.jsx';
import ErrorBanner from '../components/ErrorBanner.jsx';
import styles from './FormPage.module.css';

export default function EditTask() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { refreshStats } = useTaskContext();

  const [task,         setTask]         = useState(null);
  const [fetchLoading, setFetchLoading] = useState(true);
  const [fetchError,   setFetchError]   = useState(null);
  const [saveLoading,  setSaveLoading]  = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await taskService.getById(id);
        // Pre-format tags array → comma string for the form
        setTask({ ...data, tags: data.tags?.join(', ') || '' });
      } catch (err) {
        setFetchError(err.message);
      } finally {
        setFetchLoading(false);
      }
    };
    load();
  }, [id]);

  const handleSubmit = async (payload) => {
    setSaveLoading(true);
    try {
      await taskService.update(id, payload);
      toast.success('Task updated!');
      refreshStats();
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSaveLoading(false);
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
            <h1 className={styles.title}>Edit Task</h1>
            <p className={styles.subtitle}>Update the fields below and save.</p>
          </div>

          {fetchLoading && <LoadingSpinner text="Loading task…" />}
          {fetchError   && <ErrorBanner message={fetchError} />}
          {task && !fetchLoading && (
            <TaskForm
              initialData={task}
              onSubmit={handleSubmit}
              loading={saveLoading}
              submitLabel="Save Changes"
            />
          )}
        </div>
      </div>
    </main>
  );
}
