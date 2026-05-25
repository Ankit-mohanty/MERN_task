import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { analyticsApi, jobsApi } from '../api/index.js';
import toast from 'react-hot-toast';

export const useAnalyticsDashboard = () => {
  return useQuery({
    queryKey: ['analytics-dashboard'],
    queryFn: () => analyticsApi.getDashboard().then((r) => r.data),
    staleTime: 30_000,
    refetchInterval: 60_000,
  });
};

export const useActivityLogs = (params = {}) => {
  return useQuery({
    queryKey: ['activity-logs', params],
    queryFn: () => analyticsApi.getLogs(params).then((r) => r.data),
    staleTime: 15_000,
    placeholderData: (prev) => prev,
  });
};

export const useCacheStats = () => {
  return useQuery({
    queryKey: ['cache-stats'],
    queryFn: () => analyticsApi.getCacheStats().then((r) => r.data),
    refetchInterval: 10_000,
  });
};

export const useClearCache = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: () => analyticsApi.clearCache(),
    onSuccess: () => {
      qc.invalidateQueries();
      toast.success('Cache cleared successfully!');
    },
    onError: () => toast.error('Failed to clear cache'),
  });
};

export const useQueueStats = () => {
  return useQuery({
    queryKey: ['queue-stats'],
    queryFn: () => jobsApi.getQueueStats().then((r) => r.data),
    refetchInterval: 5_000,
  });
};

export const useRecentJobs = (limit = 20) => {
  return useQuery({
    queryKey: ['recent-jobs', limit],
    queryFn: () => jobsApi.getRecent(limit).then((r) => r.data),
    refetchInterval: 5_000,
  });
};

export const useSendEmail = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data) => jobsApi.sendEmail(data).then((r) => r.data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['recent-jobs'] });
      qc.invalidateQueries({ queryKey: ['queue-stats'] });
      toast.success('Email job queued!');
    },
    onError: (err) => {
      toast.error(err.response?.data?.message || 'Failed to queue email');
    },
  });
};
