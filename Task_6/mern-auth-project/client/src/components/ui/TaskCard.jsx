import { Pencil, Trash2, Calendar, Tag } from 'lucide-react';
import { format } from 'date-fns';
import Badge from '../ui/Badge.jsx';
import Button from '../ui/Button.jsx';

const TaskCard = ({ task, onEdit, onDelete }) => {
  return (
    <div className="card p-5 hover:shadow-md transition-all duration-200 group animate-fade-in">
      <div className="flex items-start justify-between gap-3 mb-3">
        <h3 className="font-semibold text-gray-900 dark:text-gray-100 text-sm leading-snug line-clamp-2 flex-1">
          {task.title}
        </h3>
        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
          <button
            onClick={() => onEdit(task)}
            className="p-1.5 rounded-md text-gray-400 hover:text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-colors"
          >
            <Pencil size={14} />
          </button>
          <button
            onClick={() => onDelete(task)}
            className="p-1.5 rounded-md text-gray-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>

      {task.description && (
        <p className="text-xs text-gray-500 dark:text-gray-400 mb-3 line-clamp-2">{task.description}</p>
      )}

      <div className="flex flex-wrap gap-2 mb-3">
        <Badge value={task.status} />
        <Badge value={task.priority} />
      </div>

      {task.tags?.length > 0 && (
        <div className="flex items-center gap-1 mb-3 flex-wrap">
          <Tag size={12} className="text-gray-400" />
          {task.tags.map((tag) => (
            <span key={tag} className="text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 px-2 py-0.5 rounded-full">
              {tag}
            </span>
          ))}
        </div>
      )}

      <div className="flex items-center justify-between text-xs text-gray-400 border-t border-gray-100 dark:border-gray-700 pt-3 mt-1">
        {task.dueDate ? (
          <span className="flex items-center gap-1">
            <Calendar size={11} />
            {format(new Date(task.dueDate), 'MMM d, yyyy')}
          </span>
        ) : (
          <span>No due date</span>
        )}
        <span>{format(new Date(task.createdAt), 'MMM d')}</span>
      </div>
    </div>
  );
};

export default TaskCard;
