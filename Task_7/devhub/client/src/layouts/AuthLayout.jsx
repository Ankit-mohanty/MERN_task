import { Outlet, Link } from 'react-router-dom';
import { Zap } from 'lucide-react';

const AuthLayout = () => (
  <div className="min-h-screen bg-dark-950 flex flex-col">
    {/* Header */}
    <header className="p-6">
      <Link to="/" className="flex items-center gap-2 w-fit">
        <div className="w-8 h-8 rounded-xl bg-brand-600 flex items-center justify-center">
          <Zap size={16} className="text-white" />
        </div>
        <span className="font-bold text-lg text-dark-100">DevHub</span>
      </Link>
    </header>

    {/* Content */}
    <div className="flex-1 flex items-center justify-center p-4">
      {/* Background blobs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-brand-600/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 w-full">
        <Outlet />
      </div>
    </div>

    {/* Footer */}
    <footer className="p-6 text-center">
      <p className="text-dark-600 text-xs">
        &copy; {new Date().getFullYear()} DevHub. Built with ♥ using MERN Stack.
      </p>
    </footer>
  </div>
);

export default AuthLayout;
