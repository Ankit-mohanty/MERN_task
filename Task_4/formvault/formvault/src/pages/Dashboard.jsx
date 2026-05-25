// src/pages/Dashboard.jsx
import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useUsers } from '../context/UserContext';
import { useDebounce } from '../hooks/useDebounce';
import UserCard from '../components/ui/UserCard';
import Button from '../components/ui/Button';
import styles from './Dashboard.module.css';

const ROLES = ['all', 'developer', 'designer', 'manager', 'analyst', 'other'];

export default function Dashboard() {
  const { users, removeUser, clearUsers } = useUsers();
  const [search, setSearch]         = useState('');
  const [activeRole, setActiveRole] = useState('all');
  const [sortBy, setSortBy]         = useState('newest');
  const debouncedSearch             = useDebounce(search, 250);

  // Filter + search + sort
  const filtered = useMemo(() => {
    let result = [...users];

    // Role filter
    if (activeRole !== 'all') {
      result = result.filter(u => u.role === activeRole);
    }

    // Search
    if (debouncedSearch.trim()) {
      const q = debouncedSearch.toLowerCase();
      result = result.filter(u =>
        u.username.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q) ||
        u.bio?.toLowerCase().includes(q) ||
        u.skills?.some(s => s.toLowerCase().includes(q))
      );
    }

    // Sort
    result.sort((a, b) => {
      if (sortBy === 'newest') return new Date(b.createdAt) - new Date(a.createdAt);
      if (sortBy === 'oldest') return new Date(a.createdAt) - new Date(b.createdAt);
      if (sortBy === 'name')   return a.username.localeCompare(b.username);
      return 0;
    });

    return result;
  }, [users, activeRole, debouncedSearch, sortBy]);

  const handleRemove = (id) => {
    removeUser(id);
    toast.success('User removed.');
  };

  const handleClear = () => {
    if (window.confirm('Remove all users? This cannot be undone.')) {
      clearUsers();
      toast('All users cleared.', { icon: '🗑️' });
    }
  };

  return (
    <main className={`page-wrapper ${styles.page}`}>
      <div className="container">
        {/* Header */}
        <div className={`page-enter ${styles.header}`}>
          <div>
            <h1 className={styles.title}>User Dashboard</h1>
            <p className={styles.subtitle}>
              {users.length} registered user{users.length !== 1 ? 's' : ''}
              {filtered.length !== users.length && ` · ${filtered.length} shown`}
            </p>
          </div>
          <div className={styles.headerActions}>
            <Link to="/register">
              <Button variant="primary" size="sm">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M7 1v12M1 7h12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
                </svg>
                Add User
              </Button>
            </Link>
            {users.length > 0 && (
              <Button variant="danger" size="sm" onClick={handleClear}>
                Clear All
              </Button>
            )}
          </div>
        </div>

        {/* Controls */}
        {users.length > 0 && (
          <div className={`page-enter ${styles.controls}`}>
            {/* Search */}
            <div className={styles.searchWrapper}>
              <svg className={styles.searchIcon} width="16" height="16" viewBox="0 0 16 16" fill="none">
                <circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1.5"/>
                <path d="M11 11l3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
              <input
                className={styles.searchInput}
                type="search"
                placeholder="Search by name, email, skill…"
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
              {search && (
                <button
                  className={styles.clearSearch}
                  onClick={() => setSearch('')}
                  aria-label="Clear search"
                >
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M1 1l10 10M11 1L1 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                  </svg>
                </button>
              )}
            </div>

            {/* Filters row */}
            <div className={styles.filtersRow}>
              {/* Role tabs */}
              <div className={styles.roleTabs}>
                {ROLES.map(r => (
                  <button
                    key={r}
                    className={`${styles.roleTab} ${activeRole === r ? styles.roleTabActive : ''}`}
                    onClick={() => setActiveRole(r)}
                  >
                    {r === 'all' ? 'All' : r.charAt(0).toUpperCase() + r.slice(1)}
                    {r === 'all'
                      ? <span className={styles.tabCount}>{users.length}</span>
                      : <span className={styles.tabCount}>
                          {users.filter(u => u.role === r).length}
                        </span>
                    }
                  </button>
                ))}
              </div>

              {/* Sort */}
              <select
                className={styles.sortSelect}
                value={sortBy}
                onChange={e => setSortBy(e.target.value)}
              >
                <option value="newest">Newest first</option>
                <option value="oldest">Oldest first</option>
                <option value="name">A → Z</option>
              </select>
            </div>
          </div>
        )}

        {/* Content */}
        {users.length === 0 ? (
          <div className={styles.emptyState}>
            <div className={styles.emptyIcon}>
              <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                <circle cx="24" cy="18" r="10" stroke="currentColor" strokeWidth="2"/>
                <path d="M8 42c0-8.84 7.16-16 16-16s16 7.16 16 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </div>
            <h2>No users yet</h2>
            <p>Register someone to see them appear here.</p>
            <Link to="/register">
              <Button variant="primary" size="md">Register First User</Button>
            </Link>
          </div>
        ) : filtered.length === 0 ? (
          <div className={styles.emptyState}>
            <div className={styles.emptyIcon}>
              <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                <circle cx="22" cy="22" r="14" stroke="currentColor" strokeWidth="2"/>
                <path d="M32 32l10 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                <path d="M16 22h12M22 16v12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.4"/>
              </svg>
            </div>
            <h2>No results found</h2>
            <p>Try a different search or filter.</p>
            <Button variant="secondary" size="sm" onClick={() => { setSearch(''); setActiveRole('all'); }}>
              Clear Filters
            </Button>
          </div>
        ) : (
          <div className={styles.grid}>
            {filtered.map(user => (
              <UserCard key={user.id} user={user} onRemove={handleRemove} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
