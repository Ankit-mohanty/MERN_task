// src/App.jsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { ThemeProvider } from './context/ThemeContext';
import { UserProvider }  from './context/UserContext';
import { AuthProvider }  from './context/AuthContext';
import ProtectedRoute    from './routes/ProtectedRoute';
import Navbar            from './components/layout/Navbar';
import Home              from './pages/Home';
import Register          from './pages/Register';
import Dashboard         from './pages/Dashboard';
import About             from './pages/About';
import Login             from './pages/Login';
import NotFound          from './pages/NotFound';

export default function App() {
  return (
    <ThemeProvider>
      <UserProvider>
        <AuthProvider>
          <BrowserRouter>
            {/* Toast notifications */}
            <Toaster
              position="top-right"
              toastOptions={{
                style: {
                  fontFamily: 'var(--font-body)',
                  background: 'var(--bg-card)',
                  color: 'var(--text-primary)',
                  border: '1.5px solid var(--border)',
                  borderRadius: '8px',
                  fontSize: '0.9rem',
                },
                success: { iconTheme: { primary: 'var(--success)', secondary: 'white' } },
                error:   { iconTheme: { primary: 'var(--error)',   secondary: 'white' } },
              }}
            />

            {/* Persistent navbar */}
            <Navbar />

            {/* Page routes */}
            <Routes>
              <Route path="/"          element={<Home />} />
              <Route path="/register"  element={<Register />} />
              <Route path="/about"     element={<About />} />
              <Route path="/login"     element={<Login />} />

              {/* Protected route — requires isAuthenticated */}
              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute>
                    <Dashboard />
                  </ProtectedRoute>
                }
              />

              {/* 404 catch-all */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </AuthProvider>
      </UserProvider>
    </ThemeProvider>
  );
}
