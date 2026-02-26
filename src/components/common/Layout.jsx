import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Navbar from './Navbar';

const Layout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navbar toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
      <div className="flex">
        <Sidebar isOpen={sidebarOpen} />
        <main 
          className={`
            flex-1 p-6 transition-all duration-300 mt-16
            ${sidebarOpen ? 'ml-64' : 'ml-20'}
          `}
        >
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;