// client/src/App.jsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { TaskProvider } from './context/TaskContext.jsx';
import ProtectedRoute  from './routes/ProtectedRoute.jsx';
import Navbar          from './components/Navbar.jsx';
import Footer          from './components/Footer.jsx';
import Home            from './pages/Home.jsx';
import Dashboard       from './pages/Dashboard.jsx';
import CreateTask      from './pages/CreateTask.jsx';
import EditTask        from './pages/EditTask.jsx';
import About           from './pages/About.jsx';
import NotFound        from './pages/NotFound.jsx';

export default function App() {
  return (
    <TaskProvider>
      <BrowserRouter>
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: 'var(--bg-card)',
              color:      'var(--text-primary)',
              border:     '1px solid var(--border)',
              borderRadius: '8px',
              fontSize:   '0.9rem',
              fontFamily: 'var(--font-body)',
            },
            success: { iconTheme: { primary: 'var(--green)', secondary: '#0d0f14' } },
            error:   { iconTheme: { primary: 'var(--red)',   secondary: '#0d0f14' } },
            duration: 3500,
          }}
        />

        <Navbar />

        <Routes>
          <Route path="/"          element={<Home />} />
          <Route path="/about"     element={<About />} />

          {/* Protected routes */}
          <Route path="/dashboard" element={
            <ProtectedRoute><Dashboard /></ProtectedRoute>
          }/>
          <Route path="/tasks/new" element={
            <ProtectedRoute><CreateTask /></ProtectedRoute>
          }/>
          <Route path="/tasks/:id/edit" element={
            <ProtectedRoute><EditTask /></ProtectedRoute>
          }/>

          {/* 404 */}
          <Route path="*" element={<NotFound />} />
        </Routes>

        <Footer />
      </BrowserRouter>
    </TaskProvider>
  );
}
