import React from 'react';
import { NavLink } from 'react-router-dom';
import PropTypes from 'prop-types';
import {
  HomeIcon,
  UserGroupIcon,
  AcademicCapIcon,
  BuildingLibraryIcon,
  CalendarIcon,
  DocumentTextIcon,
  CreditCardIcon,
} from '@heroicons/react/24/outline';

const Sidebar = ({ isOpen }) => {
  const menuItems = [
    { path: '/', name: 'Dashboard', icon: HomeIcon },
    { path: '/teachers', name: 'Teachers', icon: UserGroupIcon },
    { path: '/students', name: 'Students', icon: AcademicCapIcon },
    { path: '/classes', name: 'Classes', icon: BuildingLibraryIcon },
    { path: '/attendance', name: 'Attendance', icon: CalendarIcon },
    { path: '/exams', name: 'Exams', icon: DocumentTextIcon },
    { path: '/fees', name: 'Fees', icon: CreditCardIcon },
  ];

  return (
    <aside 
      className={`
        fixed left-0 top-16 h-[calc(100vh-4rem)] 
        bg-white dark:bg-gray-800 
        border-r border-gray-200 dark:border-gray-700 
        transition-all duration-300 overflow-y-auto
        ${isOpen ? 'w-64' : 'w-20'}
      `}
    >
      <nav className="p-4">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => `
              sidebar-item ${isActive ? 'active' : ''} 
              ${!isOpen && 'justify-center px-2'}
            `}
          >
            <item.icon className="w-5 h-5 flex-shrink-0" />
            {isOpen && <span className="ml-3">{item.name}</span>}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

Sidebar.propTypes = {
  isOpen: PropTypes.bool.isRequired,
};

export default Sidebar;