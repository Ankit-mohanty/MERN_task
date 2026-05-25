import { Link } from 'react-router-dom';
import { Home, ArrowLeft } from 'lucide-react';

const NotFoundPage = () => (
  <div className="min-h-screen bg-white dark:bg-gray-950 flex items-center justify-center px-4">
    <div className="text-center max-w-md">
      <h1 className="text-9xl font-extrabold text-primary-600 mb-4">404</h1>
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">Page Not Found</h2>
      <p className="text-gray-500 dark:text-gray-400 mb-8">
        Sorry, the page you're looking for doesn't exist or has been moved.
      </p>
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <Link to="/" className="btn-primary">
          <Home size={16} /> Go Home
        </Link>
        <button onClick={() => window.history.back()} className="btn-secondary">
          <ArrowLeft size={16} /> Go Back
        </button>
      </div>
    </div>
  </div>
);

export default NotFoundPage;
