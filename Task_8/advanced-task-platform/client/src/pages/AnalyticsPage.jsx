import { useAnalyticsDashboard, useCacheStats, useClearCache } from '../hooks/useAnalytics.js';
import StatCard from '../components/dashboard/StatCard.jsx';
import LoadingSpinner from '../components/ui/LoadingSpinner.jsx';
import { Users, CheckSquare, Zap, TrendingUp, Database, RefreshCw, Trash2 } from 'lucide-react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';

const AnalyticsPage = () => {
  const { data, isLoading } = useAnalyticsDashboard();
  const { data: cacheData } = useCacheStats();
  const clearCache = useClearCache();

  if (isLoading) return <LoadingSpinner fullScreen text="Loading analytics..." />;

  const { overview = {}, taskTrend = [], recentActivity = [] } = data || {};
  const cache = cacheData?.cacheStats;

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Analytics</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1 text-sm">Platform-wide performance metrics</p>
        </div>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Users" value={overview.totalUsers ?? 0} icon={Users} color="blue" />
        <StatCard title="Total Tasks" value={overview.totalTasks ?? 0} icon={CheckSquare} color="purple" />
        <StatCard title="Completion Rate" value={`${overview.completionRate ?? 0}%`} icon={TrendingUp} color="green" />
        <StatCard title="Job Success Rate" value={`${overview.jobSuccessRate ?? 0}%`} icon={Zap} color="orange" />
      </div>

      {/* Task Trend Chart */}
      <div className="card p-6">
        <h3 className="text-base font-semibold text-gray-900 dark:text-gray-100 mb-4">Task Creation Trend (Last 30 Days)</h3>
        {taskTrend.length > 0 ? (
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart data={taskTrend}>
              <defs>
                <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="date" tick={{ fontSize: 11 }} tickFormatter={(v) => v.slice(5)} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip />
              <Area type="monotone" dataKey="count" stroke="#3b82f6" fill="url(#colorCount)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        ) : (
          <div className="flex items-center justify-center h-48 text-gray-400 text-sm">No trend data yet</div>
        )}
      </div>

      {/* Cache Stats */}
      {cache && (
        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Database size={18} className="text-primary-600" />
              <h3 className="text-base font-semibold text-gray-900 dark:text-gray-100">Redis Cache Stats</h3>
            </div>
            <button
              onClick={() => clearCache.mutate()}
              disabled={clearCache.isPending}
              className="btn-danger flex items-center gap-2 text-sm py-1.5"
            >
              <Trash2 size={14} />
              {clearCache.isPending ? 'Clearing...' : 'Clear Cache'}
            </button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              { label: 'Total Keys', value: cache.totalKeys },
              { label: 'Hit Rate', value: `${cache.hitRate}%` },
              { label: 'Cache Hits', value: cache.hits },
              { label: 'Cache Misses', value: cache.misses },
              { label: 'Memory Used', value: cache.usedMemory },
              { label: 'Clients', value: cache.connectedClients },
            ].map(({ label, value }) => (
              <div key={label} className="bg-gray-50 dark:bg-gray-900 rounded-lg p-3 text-center">
                <p className="text-lg font-bold text-gray-900 dark:text-gray-100">{value}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{label}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Recent Activity */}
      <div className="card p-6">
        <h3 className="text-base font-semibold text-gray-900 dark:text-gray-100 mb-4">Recent System Activity</h3>
        {recentActivity.length > 0 ? (
          <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
            {recentActivity.map((log) => (
              <div key={log._id} className="flex items-center gap-3 py-2.5 border-b border-gray-50 dark:border-gray-800 last:border-0">
                <div className={`w-2 h-2 rounded-full flex-shrink-0 ${log.level === 'error' ? 'bg-red-500' : log.level === 'warn' ? 'bg-yellow-500' : 'bg-green-500'}`} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-700 dark:text-gray-300 truncate">{log.action}</p>
                  {log.userId && <p className="text-xs text-gray-400">{log.userId.name || 'System'}</p>}
                </div>
                <span className="text-xs text-gray-400 flex-shrink-0 tabular-nums">
                  {new Date(log.createdAt).toLocaleTimeString()}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-400 text-sm text-center py-8">No activity recorded yet</p>
        )}
      </div>
    </div>
  );
};

export default AnalyticsPage;
