const LoadingSpinner = ({ size = 'md', className = '' }) => {
  const sizes = {
    sm: 'w-4 h-4 border-2',
    md: 'w-6 h-6 border-2',
    lg: 'w-10 h-10 border-3',
    xl: 'w-16 h-16 border-4',
  };

  return (
    <div
      className={`${sizes[size]} rounded-full border-dark-600 border-t-brand-500 animate-spin ${className}`}
      role="status"
      aria-label="Loading"
    />
  );
};

export const PageLoader = () => (
  <div className="min-h-screen flex flex-col items-center justify-center bg-dark-950 gap-4">
    <LoadingSpinner size="xl" />
    <p className="text-dark-400 text-sm animate-pulse">Loading...</p>
  </div>
);

export const InlineLoader = ({ text = 'Loading...' }) => (
  <div className="flex items-center gap-3 py-8 justify-center">
    <LoadingSpinner size="md" />
    <span className="text-dark-400 text-sm">{text}</span>
  </div>
);

export default LoadingSpinner;
