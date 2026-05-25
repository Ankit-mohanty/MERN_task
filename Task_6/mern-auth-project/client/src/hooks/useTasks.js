import { useState, useCallback } from 'react';
import toast from 'react-hot-toast';
import { tasksAPI } from '../api/tasks.api.js';

const useTasks = () => {
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState(null);
  const [pagination, setPagination] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchTasks = useCallback(async (params = {}) => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await tasksAPI.getAll(params);
      setTasks(res.data.data.tasks);
      setPagination(res.data.data.pagination);
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to fetch tasks';
      setError(msg);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const fetchStats = useCallback(async () => {
    try {
      const res = await tasksAPI.getStats();
      setStats(res.data.data.stats);
    } catch {
      // silently fail
    }
  }, []);

  const createTask = useCallback(async (data) => {
    const res = await tasksAPI.create(data);
    toast.success('Task created!');
    return res.data.data.task;
  }, []);

  const updateTask = useCallback(async (id, data) => {
    const res = await tasksAPI.update(id, data);
    toast.success('Task updated!');
    return res.data.data.task;
  }, []);

  const deleteTask = useCallback(async (id) => {
    await tasksAPI.delete(id);
    setTasks((prev) => prev.filter((t) => t._id !== id));
    toast.success('Task deleted!');
  }, []);

  return {
    tasks, stats, pagination, isLoading, error,
    fetchTasks, fetchStats, createTask, updateTask, deleteTask,
  };
};

export default useTasks;
