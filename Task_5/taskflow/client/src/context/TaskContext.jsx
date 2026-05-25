// client/src/context/TaskContext.jsx
import { createContext, useContext, useState, useCallback } from 'react';
import { taskService } from '../services/taskService.js';

const TaskContext = createContext(null);

export function TaskProvider({ children }) {
  const [stats, setStats] = useState(null);
  const [statsLoading, setStatsLoading] = useState(false);

  const refreshStats = useCallback(async () => {
    setStatsLoading(true);
    try {
      const data = await taskService.getStats();
      setStats(data);
    } catch {
      // stats failure is non-critical
    } finally {
      setStatsLoading(false);
    }
  }, []);

  return (
    <TaskContext.Provider value={{ stats, statsLoading, refreshStats }}>
      {children}
    </TaskContext.Provider>
  );
}

export const useTaskContext = () => {
  const ctx = useContext(TaskContext);
  if (!ctx) throw new Error('useTaskContext must be inside TaskProvider');
  return ctx;
};
