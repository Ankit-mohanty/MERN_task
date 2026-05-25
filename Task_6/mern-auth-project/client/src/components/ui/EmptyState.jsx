import { ClipboardList } from 'lucide-react';

const EmptyState = ({ title = 'No items found', description = '', action }) => (
  <div className="flex flex-col items-center justify-center py-16 text-center">
    <div className="p-4 bg-gray-100 dark:bg-gray-800 rounded-full mb-4">
      <ClipboardList size={32} className="text-gray-400" />
    </div>
    <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-1">{title}</h3>
    {description && <p className="text-sm text-gray-400 mb-4 max-w-xs">{description}</p>}
    {action}
  </div>
);

export default EmptyState;
