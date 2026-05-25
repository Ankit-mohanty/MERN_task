// client/src/pages/Dashboard.jsx
import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { useTasks } from '../hooks/useTasks.js';
import { useDebounce } from '../hooks/useDebounce.js';
import { useTaskContext } from '../context/TaskContext.jsx';
import TaskCard from '../components/TaskCard.jsx';
import StatCard from '../components/StatCard.jsx';
import Modal from '../components/Modal.jsx';
import LoadingSpinner from '../components/LoadingSpinner.jsx';
import EmptyState from '../components/EmptyState.jsx';
import ErrorBanner from '../components/ErrorBanner.jsx';
import styles from './Dashboard.module.css';

const STATUSES   = ['all', 'todo', 'in-progress', 'done'];
const PRIORITIES = ['all', 'low', 'medium', 'high'];

export default function Dashboard() {
  const [search,        setSearch]        = useState('');
  const [statusFilter,  setStatusFilter]  = useState('all');
  const [priorityFilter,setPriorityFilter]= useState('all');
  const [sortBy,        setSortBy]        = useState('-createdAt');
  const [deleteTarget,  setDeleteTarget]  = useState(null); // { id, title }
  const [deleteLoading, setDeleteLoading] = useState(false);

  const debouncedSearch = useDebounce(search, 350);
  const { refreshStats, stats } = useTaskContext();

  const filters = {
    ...(statusFilter   !== 'all' && { status:   statusFilter   }),
    ...(priorityFilter !== 'all' && { priority: priorityFilter }),
    ...(debouncedSearch            && { search:   debouncedSearch }),
    sort: sortBy,
  };

  const { tasks, loading, error, refetch, deleteTask } = useTasks(filters);

  useEffect(() => { refreshStats(); }, [refreshStats]);

  const handleDeleteRequest = (id, title) => setDeleteTarget({ id, title });

  const handleDeleteConfirm = async () => {
    if (!deleteTarget) return;
    setDeleteLoading(true);
    try {
      await deleteTask(deleteTarget.id);
      toast.success(`"${deleteTarget.title}" deleted`);
      setDeleteTarget(null);
      refreshStats();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setDeleteLoading(false);
    }
  };

  return (
    <main className={styles.page}>
      <div className="container">
        {/* Header */}
        <div className={`page-enter ${styles.header}`}>
          <div>
            <h1 className={styles.title}>Dashboard</h1>
            <p className={styles.subtitle}>{tasks.length} task{tasks.length !== 1 ? 's' : ''} shown</p>
          </div>
        </div>

        {/* Stats */}
        {stats && (
          <div className={`page-enter ${styles.statsRow}`}>
            <StatCard label="Total Tasks"  value={stats.total}      color="var(--accent)" icon={<Icon type="total"/>}   />
            <StatCard label="To Do"        value={stats.todo}       color="#8b91a8"       icon={<Icon type="todo"/>}    />
            <StatCard label="In Progress"  value={stats.inProgress} color="var(--blue)"   icon={<Icon type="progress"/>}/>
            <StatCard label="Done"         value={stats.done}       color="var(--green)"  icon={<Icon type="done"/>}   />
            <StatCard label="High Priority"value={stats.highPriority}color="var(--red)"   icon={<Icon type="high"/>}   />
          </div>
        )}

        {/* Filters */}
        <div className={`page-enter ${styles.controls}`}>
          {/* Search */}
          <div className={styles.searchWrap}>
            <svg className={styles.searchIcon} width="15" height="15" viewBox="0 0 15 15" fill="none">
              <circle cx="6.5" cy="6.5" r="5" stroke="currentColor" strokeWidth="1.4"/>
              <path d="M10.5 10.5l3 3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
            </svg>
            <input
              className={styles.searchInput}
              type="search" placeholder="Search tasks…"
              value={search} onChange={e => setSearch(e.target.value)}
            />
          </div>

          {/* Status */}
          <div className={styles.filterGroup}>
            {STATUSES.map(s => (
              <button
                key={s}
                className={`${styles.filterBtn} ${statusFilter === s ? styles.filterActive : ''}`}
                onClick={() => setStatusFilter(s)}
              >
                {s === 'all' ? 'All' : s === 'in-progress' ? 'In Progress' : s.charAt(0).toUpperCase() + s.slice(1)}
              </button>
            ))}
          </div>

          {/* Priority + Sort */}
          <div className={styles.rightControls}>
            <select className={styles.select} value={priorityFilter} onChange={e => setPriorityFilter(e.target.value)}>
              <option value="all">All Priorities</option>
              {PRIORITIES.slice(1).map(p => <option key={p} value={p}>{p.charAt(0).toUpperCase()+p.slice(1)}</option>)}
            </select>
            <select className={styles.select} value={sortBy} onChange={e => setSortBy(e.target.value)}>
              <option value="-createdAt">Newest First</option>
              <option value="createdAt">Oldest First</option>
              <option value="-dueDate">Due Date ↑</option>
              <option value="title">Title A→Z</option>
            </select>
          </div>
        </div>

        {/* Content */}
        {loading ? (
          <LoadingSpinner text="Fetching tasks from API…" />
        ) : error ? (
          <ErrorBanner message={error} onRetry={refetch} />
        ) : tasks.length === 0 ? (
          <EmptyState
            title="No tasks yet"
            message="Create your first task to get started."
            action={{ to: '/tasks/new', label: '+ Create Task' }}
          />
        ) : (
          <div className={styles.grid}>
            {tasks.map((task, i) => (
              <div key={task._id} style={{ animationDelay: `${i * 0.04}s` }}>
                <TaskCard task={task} onDelete={handleDeleteRequest} />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Delete confirmation modal */}
      <Modal
        isOpen={Boolean(deleteTarget)}
        title="Delete Task"
        message={`Are you sure you want to delete "${deleteTarget?.title}"? This cannot be undone.`}
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteTarget(null)}
        loading={deleteLoading}
      />
    </main>
  );
}

// Inline icon component to keep imports minimal
function Icon({ type }) {
  const icons = {
    total:    <path d="M4 6h8M4 9h8M4 12h5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>,
    todo:     <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.5"/>,
    progress: <path d="M4 8h4M8 4v8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>,
    done:     <path d="M3 8l4 4 6-7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>,
    high:     <path d="M8 3v6M8 12v1" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>,
  };
  return (
    <svg width="20" height="20" viewBox="0 0 16 16" fill="none">
      {icons[type]}
    </svg>
  );
}
