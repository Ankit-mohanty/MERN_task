import { Outlet, Link } from 'react-router-dom';
import { Zap, Sun, Moon } from 'lucide-react';
import useThemeStore from '../store/themeStore.js';

const AuthLayout = () => {
  const { isDark, toggle } = useThemeStore();

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-blue-100 dark:from-gray-950 dark:to-gray-900 flex flex-col">
      <nav className="flex items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center gap-2 font-bold text-primary-600 text-xl">
          <Zap size={22} className="fill-primary-600" />
          TaskFlow
        </Link>
        <button
          onClick={toggle}
          className="p-2 rounded-lg text-gray-500 hover:bg-white/60 dark:hover:bg-gray-800 transition-colors"
        >
          {isDark ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </nav>
      <div className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
