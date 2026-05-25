import { useEffect, useState } from 'react';
import { ShieldCheck, Users, CheckSquare, Clock, Activity, TrendingUp, UserCheck, UserX } from 'lucide-react';
import { format } from 'date-fns';
import toast from 'react-hot-toast';
import useTasks from '../hooks/useTasks.js';
import { adminAPI } from '../api/admin.api.js';
import StatCard from '../components/ui/StatCard.jsx';
import Badge from '../components/ui/Badge.jsx';
import Button from '../components/ui/Button.jsx';
import LoadingSpinner from '../components/ui/LoadingSpinner.jsx';
import TaskCard from '../components/ui/TaskCard.jsx';
import ConfirmDialog from '../components/ui/ConfirmDialog.jsx';
import Modal from '../components/ui/Modal.jsx';
import TaskForm from '../components/forms/TaskForm.jsx';

const AdminPage = () => {
  const { tasks, stats, pagination, isLoading, fetchTasks, fetchStats, updateTask, deleteTask } = useTasks();
  const [users, setUsers] = useState([]);
  const [usersLoading, setUsersLoading] = useState(true);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [editTask, setEditTask] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [activeTab, setActiveTab] = useState('tasks');

  useEffect(() => {
    fetchStats();
    fetchTasks({ limit: 20, sortBy: 'createdAt', order: 'desc' });
    loadUsers();
  }, []);

  const loadUsers = async () => {
    setUsersLoading(true);
    try {
      const res = await adminAPI.getUsers();
      setUsers(res.data.data.users);
    } catch {
      toast.error('Failed to load users');
    } finally {
      setUsersLoading(false);
    }
  };

  const handleToggleActive = async (userId) => {
    try {
      const res = await adminAPI.toggleActive(userId);
      setUsers(prev => prev.map(u => u._id === userId ? res.data.data.user : u));
      toast.success(res.data.message);
    } catch {
      toast.error('Failed to update user');
    }
  };

  const handleRoleChange = async (userId, role) => {
    try {
      const res = await adminAPI.updateRole(userId, role);
      setUsers(prev => prev.map(u => u._id === userId ? res.data.data.user : u));
      toast.success('Role updated');
    } catch {
      toast.error('Failed to update role');
    }
  };

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      await deleteTask(deleteTarget._id);
      setDeleteTarget(null);
    } finally {
      setIsDeleting(false);
    }
  };

  const handleEdit = async (data) => {
    setIsSaving(true);
    try {
      await updateTask(editTask._id, data);
      setEditTask(null);
      fetchTasks({ limit: 20 });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Update failed');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="p-2.5 bg-purple-100 dark:bg-purple-900/30 rounded-xl">
          <ShieldCheck size={22} className="text-purple-600 dark:text-purple-400" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Admin Panel</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">Full access to all system data</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Tasks" value={stats?.total} icon={CheckSquare} color="blue" subtitle="All users" />
        <StatCard title="Pending" value={stats?.pending} icon={Clock} color="yellow" />
        <StatCard title="In Progress" value={stats?.in_progress} icon={Activity} color="purple" />
        <StatCard title="Completed" value={stats?.completed} icon={TrendingUp} color="green" />
      </div>

      {/* Tabs */}
      <div className="flex gap-1 border-b border-gray-200 dark:border-gray-700">
        {['tasks', 'users'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2.5 text-sm font-medium capitalize transition-colors border-b-2 -mb-px ${
              activeTab === tab
                ? 'border-primary-600 text-primary-600 dark:text-primary-400'
                : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200'
            }`}
          >
            {tab === 'tasks' ? `All Tasks (${stats?.total ?? 0})` : `All Users (${users.length})`}
          </button>
        ))}
      </div>

      {/* Tasks Tab */}
      {activeTab === 'tasks' && (
        <div>
          {isLoading ? (
            <div className="flex justify-center py-16"><LoadingSpinner size="lg" /></div>
          ) : tasks.length === 0 ? (
            <p className="text-center text-gray-400 py-12">No tasks found.</p>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {tasks.map((task) => (
                <div key={task._id} className="relative">
                  {task.owner && (
                    <div className="absolute -top-2 left-3 z-10">
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-purple-100 dark:bg-purple-900/40 text-purple-700 dark:text-purple-300 text-xs rounded-full font-medium">
                        <Users size={10} />
                        {task.owner?.name || 'Unknown'}
                      </span>
                    </div>
                  )}
                  <div className="pt-3">
                    <TaskCard task={task} onEdit={setEditTask} onDelete={setDeleteTarget} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Users Tab */}
      {activeTab === 'users' && (
        <div className="card overflow-hidden">
          {usersLoading ? (
            <div className="flex justify-center py-12"><LoadingSpinner size="lg" /></div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 dark:bg-gray-700/50 border-b border-gray-200 dark:border-gray-700">
                  <tr>
                    {['User', 'Email', 'Role', 'Status', 'Joined', 'Actions'].map((h) => (
                      <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                  {users.map((user) => (
                    <tr key={user._id} className="hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-full bg-primary-600 flex items-center justify-center text-white text-xs font-bold shrink-0">
                            {user.name?.[0]?.toUpperCase()}
                          </div>
                          <span className="font-medium text-gray-900 dark:text-gray-100">{user.name}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-gray-500 dark:text-gray-400">{user.email}</td>
                      <td className="px-4 py-3">
                        <select
                          value={user.role}
                          onChange={(e) => handleRoleChange(user._id, e.target.value)}
                          className="text-xs border border-gray-300 dark:border-gray-600 rounded-md px-2 py-1 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-1 focus:ring-primary-500"
                        >
                          <option value="user">user</option>
                          <option value="admin">admin</option>
                        </select>
                      </td>
                      <td className="px-4 py-3">
                        <span className={`badge ${user.isActive ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'}`}>
                          {user.isActive ? 'Active' : 'Inactive'}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-gray-400 text-xs">
                        {user.createdAt ? format(new Date(user.createdAt), 'MMM d, yyyy') : '—'}
                      </td>
                      <td className="px-4 py-3">
                        <button
                          onClick={() => handleToggleActive(user._id)}
                          title={user.isActive ? 'Deactivate' : 'Activate'}
                          className={`p-1.5 rounded-md transition-colors ${user.isActive ? 'text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-600' : 'text-green-400 hover:bg-green-50 dark:hover:bg-green-900/20 hover:text-green-600'}`}
                        >
                          {user.isActive ? <UserX size={15} /> : <UserCheck size={15} />}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Edit Task Modal */}
      <Modal isOpen={!!editTask} onClose={() => setEditTask(null)} title="Edit Task (Admin)">
        {editTask && (
          <TaskForm
            defaultValues={{
              title: editTask.title,
              description: editTask.description || '',
              status: editTask.status,
              priority: editTask.priority,
              dueDate: editTask.dueDate ? new Date(editTask.dueDate).toISOString().slice(0, 16) : '',
              tags: editTask.tags?.join(', ') || '',
            }}
            onSubmit={handleEdit}
            isLoading={isSaving}
            submitLabel="Update Task"
          />
        )}
      </Modal>

      <ConfirmDialog
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        isLoading={isDeleting}
        title="Delete Task"
        message={`Delete "${deleteTarget?.title}"? This cannot be undone.`}
      />
    </div>
  );
};

export default AdminPage;
