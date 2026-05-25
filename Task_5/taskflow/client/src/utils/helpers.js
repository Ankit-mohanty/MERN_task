// client/src/utils/helpers.js

export const STATUS_CONFIG = {
  'todo':        { label: 'To Do',       color: '#8b91a8', bg: 'rgba(139,145,168,0.1)', dot: '#8b91a8' },
  'in-progress': { label: 'In Progress', color: '#3b82f6', bg: 'rgba(59,130,246,0.1)',  dot: '#3b82f6' },
  'done':        { label: 'Done',        color: '#10b981', bg: 'rgba(16,185,129,0.1)',  dot: '#10b981' },
};

export const PRIORITY_CONFIG = {
  low:    { label: 'Low',    color: '#10b981', bg: 'rgba(16,185,129,0.1)'  },
  medium: { label: 'Medium', color: '#f59e0b', bg: 'rgba(245,158,11,0.1)' },
  high:   { label: 'High',   color: '#ef4444', bg: 'rgba(239,68,68,0.1)'  },
};

export const formatDate = (dateStr) => {
  if (!dateStr) return null;
  return new Intl.DateTimeFormat('en-IN', {
    day: '2-digit', month: 'short', year: 'numeric',
  }).format(new Date(dateStr));
};

export const isDueSoon = (dueDate, status) => {
  if (!dueDate || status === 'done') return false;
  const diff = new Date(dueDate) - new Date();
  return diff > 0 && diff < 2 * 24 * 60 * 60 * 1000; // within 48h
};

export const isOverdue = (dueDate, status) => {
  if (!dueDate || status === 'done') return false;
  return new Date(dueDate) < new Date();
};
