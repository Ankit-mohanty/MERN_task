import { Link } from 'react-router-dom';
import { Zap, Shield, CheckCircle, BarChart2, ArrowRight, Lock } from 'lucide-react';
import Navbar from '../components/layout/Navbar.jsx';
import useAuthStore from '../store/authStore.js';

const features = [
  { icon: Shield, title: 'Secure Authentication', desc: 'JWT-based auth with bcrypt hashing and HTTP-only cookies.' },
  { icon: CheckCircle, title: 'Task Management', desc: 'Full CRUD operations with status tracking and priorities.' },
  { icon: BarChart2, title: 'Dashboard Analytics', desc: 'Real-time stats and a beautiful dashboard overview.' },
  { icon: Lock, title: 'Role-Based Access', desc: 'Admin and user roles with fine-grained access control.' },
];

const HomePage = () => {
  const { isAuthenticated } = useAuthStore();

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      <Navbar />

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-4 py-24 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-400 rounded-full text-sm font-medium mb-6">
          <Zap size={14} className="fill-primary-600" />
          MERN Stack · Full Authentication System
        </div>
        <h1 className="text-5xl sm:text-6xl font-extrabold text-gray-900 dark:text-white mb-6 leading-tight">
          Manage Tasks with
          <span className="text-primary-600"> Confidence</span>
        </h1>
        <p className="text-xl text-gray-500 dark:text-gray-400 max-w-2xl mx-auto mb-10">
          A production-ready secure dashboard built with React, Node.js, Express, and MongoDB —
          featuring full JWT authentication, role-based access control, and CRUD operations.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          {isAuthenticated ? (
            <Link to="/dashboard" className="btn-primary text-base px-8 py-3">
              Go to Dashboard <ArrowRight size={18} />
            </Link>
          ) : (
            <>
              <Link to="/register" className="btn-primary text-base px-8 py-3">
                Get Started Free <ArrowRight size={18} />
              </Link>
              <Link to="/login" className="btn-secondary text-base px-8 py-3">
                Sign In
              </Link>
            </>
          )}
        </div>
      </section>

      {/* Features */}
      <section className="bg-gray-50 dark:bg-gray-900 py-20">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">
            Everything you need, built-in
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="card p-6 hover:shadow-md transition-shadow">
                <div className="p-3 bg-primary-50 dark:bg-primary-900/20 rounded-xl w-fit mb-4">
                  <Icon size={22} className="text-primary-600 dark:text-primary-400" />
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">{title}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-4xl mx-auto px-4 py-20 text-center">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Ready to get started?</h2>
        <p className="text-gray-500 dark:text-gray-400 mb-8">Create a free account and start managing your tasks today.</p>
        {!isAuthenticated && (
          <Link to="/register" className="btn-primary text-base px-8 py-3">
            Create Account <ArrowRight size={18} />
          </Link>
        )}
      </section>

      <footer className="border-t border-gray-200 dark:border-gray-800 py-8 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} TaskFlow — Built with ❤️ using the MERN Stack
      </footer>
    </div>
  );
};

export default HomePage;
