// src/context/UserContext.jsx
import { createContext, useContext, useState, useEffect } from 'react';

const UserContext = createContext(null);

export function UserProvider({ children }) {
  const [users, setUsers] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('fv-users') || '[]');
    } catch {
      return [];
    }
  });

  // Persist to localStorage whenever users changes
  useEffect(() => {
    localStorage.setItem('fv-users', JSON.stringify(users));
  }, [users]);

  const addUser = (user) => {
    const newUser = {
      ...user,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      avatar: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(user.username)}&backgroundColor=e84545&textColor=ffffff`,
    };
    setUsers(prev => [newUser, ...prev]);
    return newUser;
  };

  const removeUser = (id) => {
    setUsers(prev => prev.filter(u => u.id !== id));
  };

  const clearUsers = () => setUsers([]);

  return (
    <UserContext.Provider value={{ users, addUser, removeUser, clearUsers }}>
      {children}
    </UserContext.Provider>
  );
}

export const useUsers = () => {
  const ctx = useContext(UserContext);
  if (!ctx) throw new Error('useUsers must be used inside UserProvider');
  return ctx;
};
