import { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { PlusCircle, Search, Filter, X } from 'lucide-react';
import useTasks from '../hooks/useTasks.js';
import TaskCard from '../components/ui/TaskCard.jsx';
import Button from '../components/ui/Button.jsx';
import LoadingSpinner from '../components/ui/LoadingSpinner.jsx';
import EmptyState from '../components/ui/EmptyState.jsx';
import ConfirmDialog from '../components/ui/ConfirmDialog.jsx';
import Modal from '../components/ui/Modal.jsx';
import TaskForm from '../components/forms/TaskForm.jsx';
import toast from 'react-hot-toast';

const statusOptions = ['', 'pending', 'in_progress', 'completed'];
const priorityOptions = ['', 'low', 'medium', 'high'];

const TasksPage = () => {
  const { tasks, pagination, isLoading, fetchTasks, createTask, updateTask, deleteTask } = useTasks();
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [priority, setPriority] = useState('');
  const [page, setPage] = useState(1);
  const [editTask, setEditTask] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [showCreate, setShowCreate] = useState(false);

  const load = useCallback(() => {
    fetchTasks({ search, status, priority, page, limit: 9 });
  }, [search, status, priority, page]);

  useEffect(() => { load(); }, [load]);

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      await deleteTask(deleteTarget._id);
      setDeleteTarget(null);
      load();
    } finally {
      setIsDeleting(false);
    }
  };

  const handleEdit = async (data) => {
    setIsSaving(true);
    try {
      await updateTask(editTask._id, data);
      setEditTask(null);
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Update failed');
    } finally {
      setIsSaving(false);
    }
  };

  const handleCreate = async (data) => {
    setIsSaving(true);
    try {
      await createTask(data);
      setShowCreate(false);
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Create failed');
    } finally {
      setIsSaving(false);
    }
  };

  const clearFilters = () => { setSearch(''); setStatus(''); setPriority(''); setPage(1); };
  const hasFilters = search || status || priority;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">All Tasks</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
            {pagination?.total ?? '—'} total tasks
          </p>
        </div>
        <Button onClick={() => setShowCreate(true)}>
          <PlusCircle size={16} /> New Task
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            placeholder="Search tasks..."
            className="input-field pl-9"
          />
        </div>
        <select value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }} className="input-field sm:w-40">
          <option value="">All Status</option>
          {statusOptions.slice(1).map((s) => (
            <option key={s} value={s}>{s.replace('_', ' ')}</option>
          ))}
        </select>
        <select value={priority} onChange={(e) => { setPriority(e.target.value); setPage(1); }} className="input-field sm:w-36">
          <option value="">All Priority</option>
          {priorityOptions.slice(1).map((p) => (
            <option key={p} value={p}>{p}</option>
          ))}
        </select>
        {hasFilters && (
          <Button variant="ghost" onClick={clearFilters}>
            <X size={14} /> Clear
          </Button>
        )}
      </div>

      {/* Task Grid */}
      {isLoading ? (
        <div className="flex justify-center py-16">
          <LoadingSpinner size="lg" />
        </div>
      ) : tasks.length === 0 ? (
        <EmptyState
          title={hasFilters ? 'No tasks match your filters' : 'No tasks yet'}
          description={hasFilters ? 'Try adjusting your search or filters.' : 'Create your first task to get started.'}
          action={
            !hasFilters && (
              <Button size="sm" onClick={() => setShowCreate(true)}>
                <PlusCircle size={14} /> Create Task
              </Button>
            )
          }
        />
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {tasks.map((task) => (
            <TaskCard
              key={task._id}
              task={task}
              onEdit={setEditTask}
              onDelete={setDeleteTarget}
            />
          ))}
        </div>
      )}

      {/* Pagination */}
      {pagination && pagination.pages > 1 && (
        <div className="flex items-center justify-center gap-2 pt-4">
          <Button variant="outline" size="sm" disabled={page === 1} onClick={() => setPage(p => p - 1)}>
            Previous
          </Button>
          <span className="text-sm text-gray-500">Page {page} of {pagination.pages}</span>
          <Button variant="outline" size="sm" disabled={page === pagination.pages} onClick={() => setPage(p => p + 1)}>
            Next
          </Button>
        </div>
      )}

      {/* Create Modal */}
      <Modal isOpen={showCreate} onClose={() => setShowCreate(false)} title="Create New Task">
        <TaskForm onSubmit={handleCreate} isLoading={isSaving} submitLabel="Create Task" />
      </Modal>

      {/* Edit Modal */}
      <Modal isOpen={!!editTask} onClose={() => setEditTask(null)} title="Edit Task">
        {editTask && (
          <TaskForm
            defaultValues={{
              ...editTask,
              dueDate: editTask.dueDate ? new Date(editTask.dueDate).toISOString().slice(0, 16) : '',
              tags: editTask.tags?.join(', ') || '',
            }}
            onSubmit={handleEdit}
            isLoading={isSaving}
            submitLabel="Update Task"
          />
        )}
      </Modal>

      {/* Delete Confirm */}
      <ConfirmDialog
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        isLoading={isDeleting}
        title="Delete Task"
        message={`Are you sure you want to delete "${deleteTarget?.title}"? This action cannot be undone.`}
      />
    </div>
  );
};

export default TasksPage;
