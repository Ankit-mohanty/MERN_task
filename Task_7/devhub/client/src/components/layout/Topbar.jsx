import { Bell, Search, Menu } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import useAuthStore from '../../store/authStore.js';

const pageTitles = {
  '/dashboard': { title: 'Dashboard', subtitle: 'Welcome back' },
  '/items': { title: 'My Items', subtitle: 'Manage your collection' },
  '/explorer': { title: 'API Explorer', subtitle: 'Browse GitHub, Weather & News' },
  '/saved': { title: 'Saved Data', subtitle: 'Your saved API content' },
  '/profile': { title: 'Profile', subtitle: 'Manage your account' },
};

const Topbar = ({ onMenuClick }) => {
  const { user } = useAuthStore();
  const location = useLocation();
  const page = pageTitles[location.pathname] || { title: 'DevHub', subtitle: '' };

  return (
    <header className="h-16 flex items-center px-6 bg-dark-950/80 backdrop-blur-sm border-b border-dark-700/50 sticky top-0 z-20">
      {/* Mobile menu toggle */}
      <button
        onClick={onMenuClick}
        className="lg:hidden p-2 rounded-lg hover:bg-dark-800 text-dark-400 hover:text-dark-200 mr-3 transition-colors"
      >
        <Menu size={20} />
      </button>

      {/* Page title */}
      <div className="flex-1">
        <h1 className="font-semibold text-dark-100 text-sm sm:text-base">{page.title}</h1>
        {page.subtitle && (
          <p className="text-xs text-dark-500 hidden sm:block">
            {page.subtitle}
            {user?.name && page.title === 'Dashboard' && `, ${user.name}!`}
          </p>
        )}
      </div>

      {/* Right section */}
      <div className="flex items-center gap-2">
        <div className="relative hidden md:block">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-dark-500" />
          <input
            type="text"
            placeholder="Search..."
            className="pl-9 pr-4 py-1.5 rounded-xl bg-dark-800 border border-dark-700 text-dark-300 text-xs placeholder-dark-500 focus:outline-none focus:ring-1 focus:ring-brand-500/50 w-40 focus:w-56 transition-all duration-300"
          />
        </div>

        <button className="relative p-2 rounded-xl hover:bg-dark-800 text-dark-400 hover:text-dark-200 transition-colors">
          <Bell size={18} />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-brand-500" />
        </button>

        {user?.avatar ? (
          <img
            src={user.avatar}
            alt={user.name}
            className="w-8 h-8 rounded-full object-cover ring-2 ring-brand-500/30"
          />
        ) : (
          <div className="w-8 h-8 rounded-full bg-brand-600 flex items-center justify-center text-white text-xs font-bold ring-2 ring-brand-500/30">
            {user?.name?.[0]?.toUpperCase() || 'U'}
          </div>
        )}
      </div>
    </header>
  );
};

export default Topbar;
