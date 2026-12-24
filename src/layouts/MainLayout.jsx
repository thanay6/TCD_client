import { useState } from 'react';
import { Outlet } from 'react-router-dom';

import Navbar from './Navbar';
import Sidebar from './Sidebar';

const MainLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="app-layout">

      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      <div className="main-wrapper">

        <Navbar
          onMenuClick={() => setIsSidebarOpen(true)}
        />

        <main className="main-content">
          <Outlet />
        </main>

        <footer className="app-footer">
          © {new Date().getFullYear()} AdminPanel.
          All rights reserved.
        </footer>

      </div>

    </div>
  );
};

export default MainLayout;