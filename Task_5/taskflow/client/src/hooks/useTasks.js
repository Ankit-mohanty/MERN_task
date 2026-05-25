// client/src/hooks/useTasks.js
import { useState, useEffect, useCallback } from 'react';
import { taskService } from '../services/taskService.js';
import toast from 'react-hot-toast';

export function useTasks(filters = {}) {
  const [tasks,   setTasks]   = useState([]);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState(null);

  const fetchTasks = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await taskService.getAll(filters);
      setTasks(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [JSON.stringify(filters)]);

  useEffect(() => { fetchTasks(); }, [fetchTasks]);

  const createTask = async (payload) => {
    const task = await taskService.create(payload);
    setTasks(prev => [task, ...prev]);
    return task;
  };

  const updateTask = async (id, payload) => {
    const updated = await taskService.update(id, payload);
    setTasks(prev => prev.map(t => (t._id === id ? updated : t)));
    return updated;
  };

  const deleteTask = async (id) => {
    await taskService.remove(id);
    setTasks(prev => prev.filter(t => t._id !== id));
  };

  return { tasks, loading, error, refetch: fetchTasks, createTask, updateTask, deleteTask };
}
