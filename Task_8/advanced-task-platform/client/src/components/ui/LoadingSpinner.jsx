import { Loader2 } from 'lucide-react';

const LoadingSpinner = ({ fullScreen = false, size = 'md', text = '' }) => {
  const sizes = { sm: 16, md: 24, lg: 36 };

  if (fullScreen) {
    return (
      <div className="fixed inset-0 flex flex-col items-center justify-center bg-bg-light dark:bg-bg-dark z-50">
        <Loader2 size={40} className="animate-spin text-primary-600" />
        {text && <p className="mt-3 text-gray-500 dark:text-gray-400 text-sm">{text}</p>}
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center gap-2">
      <Loader2 size={sizes[size]} className="animate-spin text-primary-600" />
      {text && <span className="text-gray-500 dark:text-gray-400 text-sm">{text}</span>}
    </div>
  );
};

export default LoadingSpinner;
