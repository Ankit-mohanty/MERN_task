import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useQueueStats, useRecentJobs, useSendEmail } from '../hooks/useAnalytics.js';
import { emailJobSchema } from '../validations/schemas.js';
import { StatusBadge } from '../components/ui/Badge.jsx';
import LoadingSpinner from '../components/ui/LoadingSpinner.jsx';
import { Server, Mail, RefreshCw, Send, Clock } from 'lucide-react';
import { useQueryClient } from '@tanstack/react-query';

const QueueStatCard = ({ queue }) => {
  const total = queue.waiting + queue.active + queue.completed + queue.failed + queue.delayed;
  return (
    <div className="card p-4">
      <div className="flex items-center justify-between mb-3">
        <h4 className="text-sm font-semibold text-gray-900 dark:text-gray-100 truncate">{queue.queueName}</h4>
        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" title="Active" />
      </div>
      <div className="grid grid-cols-3 gap-2 text-center">
        {[
          { label: 'Waiting', value: queue.waiting, color: 'text-yellow-600' },
          { label: 'Active', value: queue.active, color: 'text-blue-600' },
          { label: 'Done', value: queue.completed, color: 'text-green-600' },
          { label: 'Failed', value: queue.failed, color: 'text-red-500' },
          { label: 'Delayed', value: queue.delayed, color: 'text-purple-600' },
          { label: 'Total', value: total, color: 'text-gray-700 dark:text-gray-300' },
        ].map(({ label, value, color }) => (
          <div key={label} className="bg-gray-50 dark:bg-gray-900 rounded p-2">
            <p className={`text-base font-bold ${color}`}>{value}</p>
            <p className="text-xs text-gray-400">{label}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

const QueueMonitorPage = () => {
  const qc = useQueryClient();
  const { data: statsData, isLoading: statsLoading } = useQueueStats();
  const { data: jobsData, isLoading: jobsLoading } = useRecentJobs(30);
  const sendEmail = useSendEmail();
  const [activeTab, setActiveTab] = useState('queues');

  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(emailJobSchema),
    defaultValues: { to: '', subject: '', body: '', delay: 0 },
  });

  const onSendEmail = async (data) => {
    await sendEmail.mutateAsync({ ...data, delay: Number(data.delay) * 1000 });
    reset();
  };

  const queues = statsData?.stats || [];
  const jobs = jobsData?.jobs || [];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Queue Monitor</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1 text-sm">Real-time job queue management</p>
        </div>
        <button
          onClick={() => { qc.invalidateQueries({ queryKey: ['queue-stats'] }); qc.invalidateQueries({ queryKey: ['recent-jobs'] }); }}
          className="btn-secondary flex items-center gap-2 text-sm"
        >
          <RefreshCw size={14} /> Refresh
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-gray-100 dark:bg-gray-800 rounded-xl p-1 w-fit">
        {[
          { key: 'queues', label: 'Queue Stats', icon: Server },
          { key: 'jobs', label: 'Recent Jobs', icon: Clock },
          { key: 'email', label: 'Send Email Job', icon: Mail },
        ].map(({ key, label, icon: Icon }) => (
          <button
            key={key}
            onClick={() => setActiveTab(key)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              activeTab === key
                ? 'bg-white dark:bg-surface-dark text-gray-900 dark:text-gray-100 shadow-sm'
                : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
            }`}
          >
            <Icon size={15} />{label}
          </button>
        ))}
      </div>

      {/* Queue Stats */}
      {activeTab === 'queues' && (
        statsLoading ? <LoadingSpinner text="Loading queue stats..." /> : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {queues.map((q) => <QueueStatCard key={q.queueName} queue={q} />)}
          </div>
        )
      )}

      {/* Recent Jobs */}
      {activeTab === 'jobs' && (
        <div className="card overflow-hidden">
          <div className="p-4 border-b border-gray-100 dark:border-gray-800">
            <h3 className="font-semibold text-gray-900 dark:text-gray-100 text-sm">Recent Jobs ({jobs.length})</h3>
          </div>
          {jobsLoading ? (
            <div className="p-8"><LoadingSpinner /></div>
          ) : jobs.length === 0 ? (
            <div className="p-12 text-center text-gray-400 text-sm">No jobs recorded yet</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 dark:bg-gray-900">
                  <tr>
                    {['Job ID', 'Queue', 'Job Name', 'Status', 'Attempts', 'Created'].map((h) => (
                      <th key={h} className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50 dark:divide-gray-800">
                  {jobs.map((job) => (
                    <tr key={job._id} className="hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors">
                      <td className="px-4 py-3 font-mono text-xs text-gray-500 dark:text-gray-400">{job.jobId.slice(0, 12)}...</td>
                      <td className="px-4 py-3 text-gray-700 dark:text-gray-300">{job.queueName}</td>
                      <td className="px-4 py-3 text-gray-700 dark:text-gray-300">{job.jobName}</td>
                      <td className="px-4 py-3"><StatusBadge status={job.status} /></td>
                      <td className="px-4 py-3 text-gray-500 dark:text-gray-400">{job.attempts}/{job.maxAttempts}</td>
                      <td className="px-4 py-3 text-gray-400 tabular-nums text-xs">{new Date(job.createdAt).toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Send Email Form */}
      {activeTab === 'email' && (
        <div className="card p-6 max-w-lg">
          <div className="flex items-center gap-2 mb-5">
            <Mail size={18} className="text-primary-600" />
            <h3 className="font-semibold text-gray-900 dark:text-gray-100">Queue Email Job</h3>
          </div>
          <form onSubmit={handleSubmit(onSendEmail)} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Recipient Email *</label>
              <input {...register('to')} className="input-field" placeholder="recipient@example.com" />
              {errors.to && <p className="text-red-500 text-xs mt-1">{errors.to.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Subject *</label>
              <input {...register('subject')} className="input-field" placeholder="Email subject" />
              {errors.subject && <p className="text-red-500 text-xs mt-1">{errors.subject.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Body *</label>
              <textarea {...register('body')} rows={4} className="input-field resize-none" placeholder="Email content..." />
              {errors.body && <p className="text-red-500 text-xs mt-1">{errors.body.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Delay (seconds)</label>
              <input {...register('delay')} type="number" min="0" className="input-field" placeholder="0" />
              <p className="text-xs text-gray-400 mt-1">0 = immediate, otherwise delayed by N seconds</p>
            </div>
            <button type="submit" disabled={isSubmitting || sendEmail.isPending} className="btn-primary flex items-center gap-2">
              <Send size={15} />
              {sendEmail.isPending ? 'Queueing...' : 'Queue Email Job'}
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default QueueMonitorPage;
