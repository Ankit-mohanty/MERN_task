import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, Package, Globe, BookMarked, User,
  LogOut, ChevronLeft, Zap, Moon, Sun, Settings
} from 'lucide-react';
import useAuthStore from '../../store/authStore.js';
import useThemeStore from '../../store/themeStore.js';
import { useAuth } from '../../hooks/useAuth.js';

const navItems = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/items', icon: Package, label: 'My Items' },
  { to: '/explorer', icon: Globe, label: 'API Explorer' },
  { to: '/saved', icon: BookMarked, label: 'Saved Data' },
  { to: '/profile', icon: User, label: 'Profile' },
];

const Sidebar = ({ collapsed, onToggle }) => {
  const { user } = useAuthStore();
  const { logout } = useAuth();
  const { theme, toggleTheme } = useThemeStore();

  return (
    <aside
      className={`${
        collapsed ? 'w-16' : 'w-64'
      } flex-shrink-0 h-screen sticky top-0 flex flex-col bg-dark-900 border-r border-dark-700/50 transition-all duration-300 z-30`}
    >
      {/* Logo */}
      <div className="h-16 flex items-center px-4 border-b border-dark-700/50">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-8 h-8 rounded-xl bg-brand-600 flex items-center justify-center flex-shrink-0">
            <Zap size={16} className="text-white" />
          </div>
          {!collapsed && (
            <span className="font-bold text-lg text-dark-100 truncate">DevHub</span>
          )}
        </div>
        <button
          onClick={onToggle}
          className="ml-auto p-1.5 rounded-lg hover:bg-dark-800 text-dark-400 hover:text-dark-200 transition-colors"
        >
          <ChevronLeft
            size={16}
            className={`transition-transform duration-300 ${collapsed ? 'rotate-180' : ''}`}
          />
        </button>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-4 px-2">
        <ul className="space-y-1">
          {navItems.map(({ to, icon: Icon, label }) => (
            <li key={to}>
              <NavLink
                to={to}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group
                  ${isActive
                    ? 'bg-brand-600/20 text-brand-400 border border-brand-500/20'
                    : 'text-dark-400 hover:text-dark-200 hover:bg-dark-800'
                  }`
                }
                title={collapsed ? label : undefined}
              >
                <Icon size={18} className="flex-shrink-0" />
                {!collapsed && <span className="truncate">{label}</span>}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      {/* Bottom section */}
      <div className="p-3 border-t border-dark-700/50 space-y-1">
        {/* Theme toggle */}
        <button
          onClick={toggleTheme}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-dark-400 hover:text-dark-200 hover:bg-dark-800 transition-colors"
          title={collapsed ? (theme === 'dark' ? 'Light mode' : 'Dark mode') : undefined}
        >
          {theme === 'dark' ? (
            <Sun size={18} className="flex-shrink-0" />
          ) : (
            <Moon size={18} className="flex-shrink-0" />
          )}
          {!collapsed && <span>{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>}
        </button>

        {/* User info */}
        {!collapsed && user && (
          <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-dark-800 border border-dark-700">
            {user.avatar ? (
              <img src={user.avatar} alt={user.name} className="w-7 h-7 rounded-full object-cover" />
            ) : (
              <div className="w-7 h-7 rounded-full bg-brand-600 flex items-center justify-center text-white text-xs font-bold">
                {user.name?.[0]?.toUpperCase()}
              </div>
            )}
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium text-dark-200 truncate">{user.name}</p>
              <p className="text-xs text-dark-500 truncate">{user.email}</p>
            </div>
          </div>
        )}

        {/* Logout */}
        <button
          onClick={() => logout()}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-dark-400 hover:text-red-400 hover:bg-red-500/10 transition-colors"
          title={collapsed ? 'Logout' : undefined}
        >
          <LogOut size={18} className="flex-shrink-0" />
          {!collapsed && <span>Logout</span>}
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
