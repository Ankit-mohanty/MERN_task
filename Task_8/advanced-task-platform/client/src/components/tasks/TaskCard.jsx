import { Calendar, Edit2, Trash2, AlertCircle } from 'lucide-react';
import { StatusBadge, PriorityBadge } from '../ui/Badge.jsx';
import { useDeleteTask } from '../../hooks/useTasks.js';

const TaskCard = ({ task, onEdit }) => {
  const deleteTask = useDeleteTask();

  const isOverdue =
    task.dueDate &&
    new Date(task.dueDate) < new Date() &&
    task.status !== 'completed' &&
    task.status !== 'cancelled';

  const handleDelete = () => {
    if (window.confirm('Delete this task?')) {
      deleteTask.mutate(task._id);
    }
  };

  return (
    <div className="card p-4 hover:shadow-md transition-shadow duration-200 animate-fade-in">
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            {isOverdue && <AlertCircle size={14} className="text-red-500 flex-shrink-0" />}
            <h3 className="font-semibold text-gray-900 dark:text-gray-100 truncate text-sm">
              {task.title}
            </h3>
          </div>
          {task.description && (
            <p className="text-gray-500 dark:text-gray-400 text-xs line-clamp-2 mb-3">
              {task.description}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-2">
            <StatusBadge status={task.status} />
            <PriorityBadge priority={task.priority} />
            {task.tags?.map((tag) => (
              <span
                key={tag}
                className="px-2 py-0.5 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 text-xs"
              >
                {tag}
              </span>
            ))}
          </div>

          {task.dueDate && (
            <div className={`flex items-center gap-1 mt-2 text-xs ${isOverdue ? 'text-red-500' : 'text-gray-400'}`}>
              <Calendar size={12} />
              {new Date(task.dueDate).toLocaleDateString('en-US', {
                month: 'short', day: 'numeric', year: 'numeric',
              })}
              {isOverdue && ' · Overdue'}
            </div>
          )}
        </div>

        <div className="flex items-center gap-1 flex-shrink-0">
          <button
            onClick={() => onEdit(task)}
            className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-400 hover:text-primary-600 transition-colors"
          >
            <Edit2 size={15} />
          </button>
          <button
            onClick={handleDelete}
            disabled={deleteTask.isPending}
            className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-gray-400 hover:text-red-500 transition-colors"
          >
            <Trash2 size={15} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;
