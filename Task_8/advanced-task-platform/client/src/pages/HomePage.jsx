import { Link } from 'react-router-dom';
import { Zap, CheckSquare, BarChart3, Server, Shield, Clock } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';

const features = [
  { icon: CheckSquare, title: 'Task Management', desc: 'Full CRUD with filtering, search, and priority management.' },
  { icon: BarChart3, title: 'Analytics Dashboard', desc: 'Real-time charts and platform-wide performance metrics.' },
  { icon: Server, title: 'Queue Processing', desc: 'BullMQ-powered background jobs with retry and delay support.' },
  { icon: Shield, title: 'Secure Auth', desc: 'JWT authentication with rate limiting and Helmet security.' },
  { icon: Clock, title: 'Scheduled Jobs', desc: 'Automated tasks with node-cron: cleanup, reminders, and more.' },
  { icon: Zap, title: 'Redis Caching', desc: 'API response caching with smart invalidation strategies.' },
];

const HomePage = () => {
  const { isAuthenticated } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-600 via-primary-800 to-gray-900">
      {/* Hero */}
      <div className="max-w-5xl mx-auto px-6 pt-24 pb-20 text-center">
        <div className="inline-flex items-center gap-2 bg-white/10 text-primary-200 px-4 py-1.5 rounded-full text-sm font-medium mb-8">
          <Zap size={14} /> Advanced MERN Stack Platform
        </div>
        <h1 className="text-5xl sm:text-6xl font-extrabold text-white leading-tight">
          TaskFlow <span className="text-primary-300">Pro</span>
        </h1>
        <p className="mt-6 text-xl text-primary-200 max-w-2xl mx-auto">
          Enterprise-grade task management with Redis caching, BullMQ job queues, real-time analytics, and robust background processing.
        </p>
        <div className="flex items-center justify-center gap-4 mt-10">
          {isAuthenticated ? (
            <Link to="/dashboard" className="px-8 py-3.5 bg-white text-primary-700 rounded-xl font-semibold hover:bg-primary-50 transition-colors shadow-lg">
              Go to Dashboard
            </Link>
          ) : (
            <>
              <Link to="/register" className="px-8 py-3.5 bg-white text-primary-700 rounded-xl font-semibold hover:bg-primary-50 transition-colors shadow-lg">
                Get Started Free
              </Link>
              <Link to="/login" className="px-8 py-3.5 bg-white/10 text-white rounded-xl font-semibold hover:bg-white/20 transition-colors border border-white/20">
                Sign In
              </Link>
            </>
          )}
        </div>
      </div>

      {/* Features */}
      <div className="max-w-5xl mx-auto px-6 pb-24">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:bg-white/15 transition-colors">
              <div className="w-10 h-10 bg-primary-500/30 rounded-xl flex items-center justify-center mb-4">
                <Icon size={20} className="text-primary-200" />
              </div>
              <h3 className="text-white font-semibold mb-2">{title}</h3>
              <p className="text-primary-300 text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HomePage;
