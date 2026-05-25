import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CheckSquare, Clock, Activity, PlusCircle, TrendingUp, AlertTriangle } from 'lucide-react';
import useAuthStore from '../store/authStore.js';
import useTasks from '../hooks/useTasks.js';
import StatCard from '../components/ui/StatCard.jsx';
import TaskCard from '../components/ui/TaskCard.jsx';
import Button from '../components/ui/Button.jsx';
import LoadingSpinner from '../components/ui/LoadingSpinner.jsx';
import EmptyState from '../components/ui/EmptyState.jsx';

const DashboardPage = () => {
  const { user } = useAuthStore();
  const navigate = useNavigate();
  const { tasks, stats, isLoading, fetchTasks, fetchStats } = useTasks();

  useEffect(() => {
    fetchStats();
    fetchTasks({ limit: 6, sortBy: 'createdAt', order: 'desc' });
  }, []);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Welcome back, {user?.name?.split(' ')[0]} 👋
          </h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
            Here's what's happening with your tasks today.
          </p>
        </div>
        <Link to="/tasks/new">
          <Button>
            <PlusCircle size={16} /> New Task
          </Button>
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Tasks" value={stats?.total} icon={CheckSquare} color="blue" />
        <StatCard title="Pending" value={stats?.pending} icon={Clock} color="yellow" />
        <StatCard title="In Progress" value={stats?.in_progress} icon={Activity} color="purple" />
        <StatCard title="Completed" value={stats?.completed} icon={TrendingUp} color="green" />
      </div>

      {/* Recent Tasks */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Recent Tasks</h2>
          <Link to="/tasks" className="text-sm text-primary-600 hover:text-primary-700 font-medium">
            View all →
          </Link>
        </div>

        {isLoading ? (
          <div className="flex justify-center py-12">
            <LoadingSpinner size="lg" />
          </div>
        ) : tasks.length === 0 ? (
          <EmptyState
            title="No tasks yet"
            description="Create your first task to get started."
            action={
              <Link to="/tasks/new">
                <Button size="sm"><PlusCircle size={14} /> Create Task</Button>
              </Link>
            }
          />
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {tasks.map((task) => (
              <TaskCard
                key={task._id}
                task={task}
                onEdit={(t) => navigate(`/tasks/${t._id}/edit`)}
                onDelete={() => {}}
              />
            ))}
          </div>
        )}
      </div>

      {/* Pending alert */}
      {stats?.pending > 0 && (
        <div className="flex items-center gap-3 p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-xl">
          <AlertTriangle size={18} className="text-yellow-600 dark:text-yellow-400 shrink-0" />
          <p className="text-sm text-yellow-800 dark:text-yellow-300">
            You have <strong>{stats.pending}</strong> pending task{stats.pending !== 1 ? 's' : ''} waiting for action.
          </p>
          <Link to="/tasks?status=pending" className="ml-auto text-sm font-medium text-yellow-700 dark:text-yellow-400 hover:underline shrink-0">
            View →
          </Link>
        </div>
      )}
    </div>
  );
};

export default DashboardPage;
