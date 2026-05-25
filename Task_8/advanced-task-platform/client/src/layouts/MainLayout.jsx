import { Outlet } from 'react-router-dom';
import Sidebar from '../components/layout/Sidebar.jsx';

const MainLayout = () => (
  <div className="min-h-screen bg-bg-light dark:bg-bg-dark">
    <Sidebar />
    <main className="lg:pl-60 pt-0 lg:pt-0">
      <div className="lg:hidden h-14" /> {/* Mobile top bar spacer */}
      <div className="p-4 lg:p-8 max-w-7xl mx-auto">
        <Outlet />
      </div>
    </main>
  </div>
);

export default MainLayout;
