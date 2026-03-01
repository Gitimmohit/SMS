import React from 'react';
import { Bars3Icon, BellIcon, MagnifyingGlassIcon, XMarkIcon } from '@heroicons/react/24/outline';
import ThemeToggle from './ThemeToggle';

const Navbar = ({ toggleSidebar, isMobile, sidebarOpen }) => {
  return (
    <nav className="fixed top-0 left-0 right-0 h-16 bg-white dark:bg-gray-900 z-50 px-4 sm:px-6"
         style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.05), 0 1px 2px rgba(0,0,0,0.1)' }}>
      <div className="flex items-center justify-between h-full">
        {/* Left Section */}
        <div className="flex items-center gap-2 sm:gap-4">
          <button 
            onClick={toggleSidebar}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
            aria-label="Toggle sidebar"
          >
            {isMobile && sidebarOpen ? (
              <XMarkIcon className="w-5 h-5 text-gray-600 dark:text-gray-400" />
            ) : (
              <Bars3Icon className="w-5 h-5 text-gray-600 dark:text-gray-400" />
            )}
          </button>
          <h1 className="text-xl font-bold text-primary-600 dark:text-primary-400">
            Dosix
          </h1>
        </div>

        {/* Search Bar - Hidden on mobile */}
        <div className="hidden md:block flex-1 max-w-md mx-4 lg:mx-8">
          <div className="relative">
            <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search patients name, email..."
              className="w-full pl-10 pr-4 py-2 text-sm border border-gray-200 dark:border-gray-700 rounded-lg bg-gray-50 dark:bg-gray-800 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-colors"
            />
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Mobile Search Icon */}
          <button className="md:hidden p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg">
            <MagnifyingGlassIcon className="w-5 h-5 text-gray-600 dark:text-gray-400" />
          </button>

          <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg relative">
            <BellIcon className="w-5 h-5 text-gray-600 dark:text-gray-400" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>

          <ThemeToggle />

          <div className="flex items-center gap-2 sm:gap-3 pl-1 sm:pl-2">
            <img
              src="https://ui-avatars.com/api/?name=Admin+User&background=0ea5e9&color=fff&size=32"
              alt="Profile"
              className="w-7 h-7 sm:w-8 sm:h-8 rounded-full ring-2 ring-white dark:ring-gray-700"
            />
            <span className="hidden lg:block text-sm font-medium text-gray-700 dark:text-gray-300">
              Admin User
            </span>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;