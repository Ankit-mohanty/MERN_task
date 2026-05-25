import { useState } from 'react';
import { Plus, Search, Filter, RefreshCw } from 'lucide-react';
import { useTasks } from '../hooks/useTasks.js';
import TaskCard from '../components/tasks/TaskCard.jsx';
import TaskForm from '../components/tasks/TaskForm.jsx';
import Modal from '../components/ui/Modal.jsx';
import LoadingSpinner from '../components/ui/LoadingSpinner.jsx';
import { useQueryClient } from '@tanstack/react-query';

const STATUSES = ['all', 'pending', 'in_progress', 'completed', 'cancelled'];
const PRIORITIES = ['all', 'low', 'medium', 'high', 'urgent'];

const TasksPage = () => {
  const qc = useQueryClient();
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('all');
  const [priority, setPriority] = useState('all');
  const [page, setPage] = useState(1);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  const params = { search: search || undefined, status, priority, page, limit: 12, sortBy: 'createdAt', sortOrder: 'desc' };
  const { data, isLoading, isFetching } = useTasks(params);

  const tasks = data?.data || [];
  const pagination = data?.pagination;

  const openCreate = () => { setEditingTask(null); setModalOpen(true); };
  const openEdit = (task) => { setEditingTask(task); setModalOpen(true); };
  const closeModal = () => { setModalOpen(false); setEditingTask(null); };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Task Manager</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1 text-sm">
            {pagination?.total ?? 0} total tasks
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => qc.invalidateQueries({ queryKey: ['tasks'] })} className="btn-secondary p-2" title="Refresh">
            <RefreshCw size={16} className={isFetching ? 'animate-spin' : ''} />
          </button>
          <button onClick={openCreate} className="btn-primary flex items-center gap-2 text-sm">
            <Plus size={16} /> New Task
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="card p-4 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search tasks..."
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            className="input-field pl-9"
          />
        </div>
        <div className="flex gap-2">
          <select
            value={status}
            onChange={(e) => { setStatus(e.target.value); setPage(1); }}
            className="input-field w-36"
          >
            {STATUSES.map((s) => <option key={s} value={s}>{s === 'all' ? 'All Statuses' : s.replace('_', ' ')}</option>)}
          </select>
          <select
            value={priority}
            onChange={(e) => { setPriority(e.target.value); setPage(1); }}
            className="input-field w-36"
          >
            {PRIORITIES.map((p) => <option key={p} value={p}>{p === 'all' ? 'All Priorities' : p}</option>)}
          </select>
        </div>
      </div>

      {/* Tasks Grid */}
      {isLoading ? (
        <div className="py-20"><LoadingSpinner text="Loading tasks..." /></div>
      ) : tasks.length === 0 ? (
        <div className="card p-16 text-center">
          <Filter size={40} className="mx-auto text-gray-300 dark:text-gray-700 mb-3" />
          <p className="text-gray-500 dark:text-gray-400 font-medium">No tasks found</p>
          <p className="text-gray-400 dark:text-gray-600 text-sm mt-1">Try adjusting filters or create a new task</p>
          <button onClick={openCreate} className="btn-primary mt-4 text-sm">Create Task</button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {tasks.map((task) => (
            <TaskCard key={task._id} task={task} onEdit={openEdit} />
          ))}
        </div>
      )}

      {/* Pagination */}
      {pagination && pagination.totalPages > 1 && (
        <div className="flex items-center justify-center gap-2">
          <button
            disabled={!pagination.hasPrevPage}
            onClick={() => setPage((p) => p - 1)}
            className="btn-secondary text-sm disabled:opacity-40"
          >
            Previous
          </button>
          <span className="text-sm text-gray-500 dark:text-gray-400 px-2">
            Page {pagination.page} of {pagination.totalPages}
          </span>
          <button
            disabled={!pagination.hasNextPage}
            onClick={() => setPage((p) => p + 1)}
            className="btn-secondary text-sm disabled:opacity-40"
          >
            Next
          </button>
        </div>
      )}

      {/* Task Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={closeModal}
        title={editingTask ? 'Edit Task' : 'Create New Task'}
        size="md"
      >
        <TaskForm task={editingTask} onSuccess={closeModal} />
      </Modal>
    </div>
  );
};

export default TasksPage;
