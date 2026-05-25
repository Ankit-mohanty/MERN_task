import { useState } from 'react';
import { useActivityLogs } from '../hooks/useAnalytics.js';
import LoadingSpinner from '../components/ui/LoadingSpinner.jsx';
import { ScrollText, Filter } from 'lucide-react';

const levelColors = {
  info: 'text-blue-600 bg-blue-50 dark:bg-blue-900/20 dark:text-blue-400',
  warn: 'text-yellow-600 bg-yellow-50 dark:bg-yellow-900/20 dark:text-yellow-400',
  error: 'text-red-600 bg-red-50 dark:bg-red-900/20 dark:text-red-400',
  debug: 'text-gray-600 bg-gray-50 dark:bg-gray-800 dark:text-gray-400',
};

const LogsPage = () => {
  const [level, setLevel] = useState('');
  const [resource, setResource] = useState('');
  const [page, setPage] = useState(1);

  const { data, isLoading } = useActivityLogs({ level: level || undefined, resource: resource || undefined, page, limit: 25 });
  const logs = data?.logs || [];
  const pagination = data?.pagination;

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Activity Logs</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1 text-sm">
            {pagination?.total ?? 0} total log entries
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="card p-4 flex flex-wrap gap-3">
        <select value={level} onChange={(e) => { setLevel(e.target.value); setPage(1); }} className="input-field w-36">
          <option value="">All Levels</option>
          <option value="info">Info</option>
          <option value="warn">Warning</option>
          <option value="error">Error</option>
          <option value="debug">Debug</option>
        </select>
        <select value={resource} onChange={(e) => { setResource(e.target.value); setPage(1); }} className="input-field w-40">
          <option value="">All Resources</option>
          <option value="task">Task</option>
          <option value="user">User</option>
          <option value="auth">Auth</option>
          <option value="system">System</option>
          <option value="job">Job</option>
          <option value="cache">Cache</option>
        </select>
      </div>

      {/* Logs table */}
      <div className="card overflow-hidden">
        <div className="p-4 border-b border-gray-100 dark:border-gray-800 flex items-center gap-2">
          <ScrollText size={16} className="text-gray-400" />
          <h3 className="font-semibold text-gray-900 dark:text-gray-100 text-sm">System Logs</h3>
        </div>

        {isLoading ? (
          <div className="p-12"><LoadingSpinner /></div>
        ) : logs.length === 0 ? (
          <div className="p-12 text-center">
            <Filter size={32} className="mx-auto text-gray-300 dark:text-gray-700 mb-3" />
            <p className="text-gray-400 text-sm">No logs found</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 dark:bg-gray-900">
                <tr>
                  {['Level', 'Action', 'Resource', 'User', 'Status', 'Duration', 'Time'].map((h) => (
                    <th key={h} className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50 dark:divide-gray-800">
                {logs.map((log) => (
                  <tr key={log._id} className="hover:bg-gray-50 dark:hover:bg-gray-900/50 transition-colors">
                    <td className="px-4 py-3">
                      <span className={`badge text-xs ${levelColors[log.level] || levelColors.info}`}>{log.level}</span>
                    </td>
                    <td className="px-4 py-3 text-gray-700 dark:text-gray-300 max-w-xs truncate">{log.action}</td>
                    <td className="px-4 py-3 text-gray-500 dark:text-gray-400">{log.resource}</td>
                    <td className="px-4 py-3 text-gray-500 dark:text-gray-400 text-xs">
                      {log.userId?.name || '—'}
                    </td>
                    <td className="px-4 py-3">
                      {log.statusCode ? (
                        <span className={`text-xs font-mono font-medium ${log.statusCode >= 400 ? 'text-red-500' : 'text-green-600'}`}>
                          {log.statusCode}
                        </span>
                      ) : '—'}
                    </td>
                    <td className="px-4 py-3 text-gray-400 text-xs tabular-nums">
                      {log.duration ? `${log.duration}ms` : '—'}
                    </td>
                    <td className="px-4 py-3 text-gray-400 text-xs tabular-nums whitespace-nowrap">
                      {new Date(log.createdAt).toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Pagination */}
      {pagination && pagination.totalPages > 1 && (
        <div className="flex items-center justify-center gap-2">
          <button disabled={!pagination.hasPrevPage} onClick={() => setPage((p) => p - 1)} className="btn-secondary text-sm disabled:opacity-40">Previous</button>
          <span className="text-sm text-gray-500 dark:text-gray-400 px-2">Page {pagination.page} of {pagination.totalPages}</span>
          <button disabled={!pagination.hasNextPage} onClick={() => setPage((p) => p + 1)} className="btn-secondary text-sm disabled:opacity-40">Next</button>
        </div>
      )}
    </div>
  );
};

export default LogsPage;
