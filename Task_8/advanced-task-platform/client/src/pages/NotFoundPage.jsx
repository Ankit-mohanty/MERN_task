import { Link } from 'react-router-dom';
import { Home, ArrowLeft } from 'lucide-react';

const NotFoundPage = () => (
  <div className="min-h-screen bg-bg-light dark:bg-bg-dark flex items-center justify-center p-6">
    <div className="text-center max-w-md">
      <p className="text-8xl font-extrabold text-primary-600 mb-4">404</p>
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">Page Not Found</h1>
      <p className="text-gray-500 dark:text-gray-400 mb-8">
        The page you're looking for doesn't exist or has been moved.
      </p>
      <div className="flex items-center justify-center gap-3">
        <button onClick={() => window.history.back()} className="btn-secondary flex items-center gap-2 text-sm">
          <ArrowLeft size={15} /> Go Back
        </button>
        <Link to="/" className="btn-primary flex items-center gap-2 text-sm">
          <Home size={15} /> Home
        </Link>
      </div>
    </div>
  </div>
);

export default NotFoundPage;
