import { useAuth } from '../context/AuthContext.jsx';
import { useTheme } from '../context/ThemeContext.jsx';
import { User, Mail, Shield, Calendar, Moon, Sun, RefreshCw } from 'lucide-react';

const ProfilePage = () => {
  const { user, refreshUser } = useAuth();
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="space-y-6 animate-fade-in max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Profile</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1 text-sm">Your account information</p>
      </div>

      {/* Avatar & name */}
      <div className="card p-6">
        <div className="flex items-center gap-5">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center text-white text-3xl font-bold flex-shrink-0">
            {user?.name?.[0]?.toUpperCase()}
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">{user?.name}</h2>
            <p className="text-gray-500 dark:text-gray-400 text-sm">{user?.email}</p>
            <span className="inline-flex items-center mt-2 px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-400 capitalize">
              {user?.role}
            </span>
          </div>
        </div>
      </div>

      {/* Details */}
      <div className="card p-6 space-y-4">
        <h3 className="font-semibold text-gray-900 dark:text-gray-100 text-sm">Account Details</h3>
        {[
          { icon: User, label: 'Full Name', value: user?.name },
          { icon: Mail, label: 'Email Address', value: user?.email },
          { icon: Shield, label: 'Role', value: user?.role },
          { icon: Calendar, label: 'Member Since', value: user?.createdAt ? new Date(user.createdAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) : '—' },
          { icon: Calendar, label: 'Last Login', value: user?.lastLogin ? new Date(user.lastLogin).toLocaleString() : 'N/A' },
        ].map(({ icon: Icon, label, value }) => (
          <div key={label} className="flex items-center gap-4 py-2 border-b border-gray-50 dark:border-gray-800 last:border-0">
            <div className="p-2 rounded-lg bg-gray-50 dark:bg-gray-900">
              <Icon size={15} className="text-gray-400" />
            </div>
            <div className="flex-1">
              <p className="text-xs text-gray-400">{label}</p>
              <p className="text-sm font-medium text-gray-900 dark:text-gray-100 mt-0.5">{value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Preferences */}
      <div className="card p-6">
        <h3 className="font-semibold text-gray-900 dark:text-gray-100 text-sm mb-4">Preferences</h3>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-700 dark:text-gray-300">Theme</p>
            <p className="text-xs text-gray-400 mt-0.5">Toggle between light and dark mode</p>
          </div>
          <button
            onClick={toggleTheme}
            className="flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors text-sm font-medium text-gray-700 dark:text-gray-300"
          >
            {theme === 'dark' ? <><Sun size={15} /> Light</> : <><Moon size={15} /> Dark</>}
          </button>
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-3">
        <button onClick={refreshUser} className="btn-secondary flex items-center gap-2 text-sm">
          <RefreshCw size={14} /> Refresh Profile
        </button>
      </div>
    </div>
  );
};

export default ProfilePage;
