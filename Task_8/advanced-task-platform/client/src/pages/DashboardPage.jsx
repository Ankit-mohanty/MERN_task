import { CheckSquare, Clock, AlertTriangle, TrendingUp, Activity, Zap, BarChart2, ListTodo } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import { useTaskStats } from '../hooks/useTasks.js';
import { useAnalyticsDashboard } from '../hooks/useAnalytics.js';
import StatCard from '../components/dashboard/StatCard.jsx';
import { StatusBadge, PriorityBadge } from '../components/ui/Badge.jsx';
import LoadingSpinner from '../components/ui/LoadingSpinner.jsx';
import { Link } from 'react-router-dom';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend,
} from 'recharts';

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444'];

const DashboardPage = () => {
  const { user } = useAuth();
  const { data: taskData, isLoading: taskLoading } = useTaskStats();
  const { data: analyticsData, isLoading: analyticsLoading } = useAnalyticsDashboard();

  const stats = taskData?.stats;
  const overview = analyticsData?.overview;

  const pieData = stats
    ? Object.entries(stats.statusBreakdown || {}).map(([name, value]) => ({ name: name.replace('_', ' '), value }))
    : [];

  const priorityData = stats
    ? Object.entries(stats.priorityBreakdown || {}).map(([name, value]) => ({ name, value }))
    : [];

  if (taskLoading || analyticsLoading) return <LoadingSpinner fullScreen text="Loading dashboard..." />;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Welcome back, {user?.name?.split(' ')[0]} 👋
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1 text-sm">
            {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
          </p>
        </div>
        <Link to="/tasks" className="btn-primary flex items-center gap-2 text-sm">
          <ListTodo size={16} />
          New Task
        </Link>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Tasks" value={stats?.totalTasks ?? 0} icon={CheckSquare} color="blue" />
        <StatCard title="Completed" value={stats?.statusBreakdown?.completed ?? 0} icon={TrendingUp} color="green" />
        <StatCard title="In Progress" value={stats?.statusBreakdown?.in_progress ?? 0} icon={Activity} color="purple" />
        <StatCard title="Overdue" value={stats?.overdueCount ?? 0} icon={AlertTriangle} color="red" />
      </div>

      {/* Global overview */}
      {overview && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard title="Total Users" value={overview.totalUsers ?? 0} icon={Activity} color="blue" />
          <StatCard title="Completion Rate" value={`${overview.completionRate ?? 0}%`} icon={TrendingUp} color="green" />
          <StatCard title="Total Jobs" value={overview.totalJobs ?? 0} icon={Zap} color="purple" />
          <StatCard title="Job Success Rate" value={`${overview.jobSuccessRate ?? 0}%`} icon={BarChart2} color="orange" />
        </div>
      )}

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Status Pie Chart */}
        <div className="card p-6">
          <h3 className="text-base font-semibold text-gray-900 dark:text-gray-100 mb-4">Tasks by Status</h3>
          {pieData.length > 0 ? (
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={4} dataKey="value">
                  {pieData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex items-center justify-center h-48 text-gray-400 text-sm">No task data yet</div>
          )}
        </div>

        {/* Priority Bar Chart */}
        <div className="card p-6">
          <h3 className="text-base font-semibold text-gray-900 dark:text-gray-100 mb-4">Tasks by Priority</h3>
          {priorityData.length > 0 ? (
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={priorityData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="value" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex items-center justify-center h-48 text-gray-400 text-sm">No task data yet</div>
          )}
        </div>
      </div>

      {/* Recent Tasks */}
      {stats?.recentTasks?.length > 0 && (
        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-semibold text-gray-900 dark:text-gray-100">Recent Tasks</h3>
            <Link to="/tasks" className="text-primary-600 dark:text-primary-400 text-sm font-medium hover:underline">View all</Link>
          </div>
          <div className="space-y-3">
            {stats.recentTasks.map((task) => (
              <div key={task._id} className="flex items-center justify-between p-3 rounded-lg bg-gray-50 dark:bg-gray-900">
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">{task.title}</p>
                  {task.dueDate && (
                    <p className="text-xs text-gray-400 mt-0.5">Due: {new Date(task.dueDate).toLocaleDateString()}</p>
                  )}
                </div>
                <div className="flex items-center gap-2 ml-3 flex-shrink-0">
                  <PriorityBadge priority={task.priority} />
                  <StatusBadge status={task.status} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Recent Activity */}
      {analyticsData?.recentActivity?.length > 0 && (
        <div className="card p-6">
          <h3 className="text-base font-semibold text-gray-900 dark:text-gray-100 mb-4">Recent Activity</h3>
          <div className="space-y-2">
            {analyticsData.recentActivity.slice(0, 5).map((log) => (
              <div key={log._id} className="flex items-center gap-3 py-2 border-b border-gray-50 dark:border-gray-800 last:border-0">
                <div className={`w-2 h-2 rounded-full flex-shrink-0 ${log.level === 'error' ? 'bg-red-500' : 'bg-green-500'}`} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-700 dark:text-gray-300 truncate">{log.action}</p>
                  <p className="text-xs text-gray-400">{new Date(log.createdAt).toLocaleString()}</p>
                </div>
                <span className="text-xs text-gray-400 flex-shrink-0">{log.resource}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default DashboardPage;
