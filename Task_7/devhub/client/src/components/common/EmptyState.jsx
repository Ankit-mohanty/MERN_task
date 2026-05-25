import { Inbox } from 'lucide-react';

const EmptyState = ({
  icon: Icon = Inbox,
  title = 'Nothing here yet',
  description = 'Get started by creating your first item.',
  action,
}) => (
  <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
    <div className="w-16 h-16 rounded-2xl bg-dark-800 border border-dark-700 flex items-center justify-center mb-4">
      <Icon size={28} className="text-dark-500" />
    </div>
    <h3 className="text-dark-200 font-semibold text-lg mb-2">{title}</h3>
    <p className="text-dark-500 text-sm max-w-xs mb-6">{description}</p>
    {action && action}
  </div>
);

export default EmptyState;
