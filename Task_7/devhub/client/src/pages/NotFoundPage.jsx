import { Link } from 'react-router-dom';
import { Home, AlertCircle } from 'lucide-react';

const NotFoundPage = () => (
  <div className="min-h-screen flex items-center justify-center bg-dark-950 p-4">
    <div className="text-center max-w-md">
      <div className="w-24 h-24 rounded-3xl bg-dark-800 border border-dark-700 flex items-center justify-center mx-auto mb-6">
        <AlertCircle size={40} className="text-dark-500" />
      </div>
      <h1 className="text-7xl font-black text-dark-800 mb-4">404</h1>
      <h2 className="text-2xl font-bold text-dark-200 mb-3">Page not found</h2>
      <p className="text-dark-500 mb-8 text-sm">The page you're looking for doesn't exist or has been moved.</p>
      <Link to="/dashboard" className="btn-primary mx-auto w-fit"><Home size={16}/> Back to Dashboard</Link>
    </div>
  </div>
);

export default NotFoundPage;
