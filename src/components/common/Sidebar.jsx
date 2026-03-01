import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { 
  HomeIcon,
  CalendarIcon,
  UserGroupIcon,
  AcademicCapIcon,
  BuildingLibraryIcon,
  CurrencyDollarIcon,
  DocumentTextIcon,
  ChartBarIcon,
  Cog6ToothIcon,
  UserCircleIcon,
  BellIcon,
  BookOpenIcon,
  ClipboardDocumentListIcon,
  CreditCardIcon,
  ChevronDownIcon,
  ChevronRightIcon
} from '@heroicons/react/24/outline';

const Sidebar = ({ isOpen }) => {
  const [expandedSections, setExpandedSections] = useState({});

  const toggleSection = (sectionName) => {
    setExpandedSections(prev => ({
      ...prev,
      [sectionName]: !prev[sectionName]
    }));
  };

  // ✅ SCHOOL MANAGEMENT DATA WITH CORRECT ROUTES
  const menuItems = [
    { 
      title: 'Main',
      items: [
        { path: '/dashboard', name: 'Dashboard', icon: HomeIcon },
      ]
    },
    { 
      title: 'Academic',
      items: [
        { 
          name: 'Teachers', 
          icon: AcademicCapIcon,
          type: 'section',
          subItems: [
            { path: '/teachers', name: 'All Teachers' },
            { path: '/teachers/add', name: 'Add Teacher' },
            { path: '/teachers/departments', name: 'Departments' },
            { path: '/teachers/schedule', name: 'Schedule' },
            { path: '/teachers/attendance', name: 'Attendance' },
            { path: '/teachers/leave', name: 'Leave Requests' },
          ]
        },
        { 
          name: 'Students', 
          icon: UserGroupIcon,
          type: 'section',
          subItems: [
            { path: '/students', name: 'All Students' },
            { path: '/students/add', name: 'Add Student' },
            { path: '/students/classes', name: 'Classes' },
            { path: '/students/attendance', name: 'Attendance' },
            { path: '/students/fees', name: 'Fees' },
            { path: '/students/results', name: 'Results' },
          ]
        },
        { 
          name: 'Classes', 
          icon: BuildingLibraryIcon,
          type: 'section',
          subItems: [
            { path: '/classes', name: 'All Classes' },
            { path: '/classes/schedule', name: 'Schedule' },
            { path: '/classes/subjects', name: 'Subjects' },
            { path: '/classes/timetable', name: 'Timetable' },
          ]
        },
        { 
          name: 'Exams', 
          icon: DocumentTextIcon,
          type: 'section',
          subItems: [
            { path: '/exams', name: 'All Exams' },
            { path: '/exams/schedule', name: 'Schedule' },
            { path: '/exams/results', name: 'Results' },
            { path: '/exams/grading', name: 'Grading System' },
          ]
        },
        { 
          name: 'Attendance', 
          icon: ClipboardDocumentListIcon,
          type: 'section',
          subItems: [
            { path: '/attendance', name: 'Today\'s Attendance' },
            { path: '/attendance/report', name: 'Reports' },
            { path: '/attendance/summary', name: 'Summary' },
          ]
        },
      ]
    },
    {
      title: 'Finance',
      items: [
        { 
          name: 'Fees', 
          icon: CreditCardIcon,
          type: 'section',
          subItems: [
            { path: '/fees', name: 'Fee Collection' },
            { path: '/fees/pending', name: 'Pending Fees' },
            { path: '/fees/reports', name: 'Reports' },
            { path: '/fees/structure', name: 'Fee Structure' },
          ]
        },
        { 
          name: 'Invoices', 
          icon: CurrencyDollarIcon,
          type: 'section',
          subItems: [
            { path: '/invoices', name: 'All Invoices' },
            { path: '/invoices/create', name: 'Create Invoice' },
            { path: '/invoices/pending', name: 'Pending Invoices' },
          ]
        },
      ]
    },
    {
      title: 'Administration',
      items: [
        { 
          name: 'Staff', 
          icon: UserGroupIcon,
          type: 'section',
          subItems: [
            { path: '/staff', name: 'All Staff' },
            { path: '/staff/add', name: 'Add Staff' },
            { path: '/staff/attendance', name: 'Attendance' },
            { path: '/staff/salary', name: 'Salary' },
          ]
        },
        { 
          name: 'Departments', 
          icon: BuildingLibraryIcon,
          type: 'section',
          subItems: [
            { path: '/departments', name: 'All Departments' },
            { path: '/departments/add', name: 'Add Department' },
          ]
        },
        { 
          name: 'Reports', 
          icon: ChartBarIcon,
          type: 'section',
          subItems: [
            { path: '/reports/academic', name: 'Academic' },
            { path: '/reports/finance', name: 'Finance' },
            { path: '/reports/attendance', name: 'Attendance' },
          ]
        },
      ]
    },
    {
      title: 'Settings',
      items: [
        { 
          name: 'Settings', 
          icon: Cog6ToothIcon,
          type: 'section',
          subItems: [
            { path: '/settings', name: 'General Settings' },
            { path: '/settings/school', name: 'School Profile' },
            { path: '/settings/academic', name: 'Academic' },
            { path: '/settings/users', name: 'Users' },
            { path: '/settings/notifications', name: 'Notifications' },
          ]
        },
        { path: '/profile', name: 'Profile', icon: UserCircleIcon },
        { path: '/chat', name: 'Chat', icon: BellIcon },
        { path: '/email', name: 'Email', icon: BellIcon },
        { path: '/authentication', name: 'Authentication', icon: BellIcon },
      ]
    }
  ];

  return (
    <aside 
      className={`
        fixed left-0 top-16 h-[calc(100vh-4rem)] 
        bg-white dark:bg-gray-900
        shadow-sm
        transition-all duration-300 overflow-y-auto
        ${isOpen ? 'w-64' : 'w-20'}
      `}
      style={{ 
        boxShadow: '0 1px 3px rgba(0,0,0,0.05), 0 1px 2px rgba(0,0,0,0.1)'
      }}
    >
      <nav className="py-4">
        {menuItems.map((section, idx) => (
          <div key={idx} className="mb-6">
            {/* Section Title - Only show when sidebar is open */}
            {section.title && isOpen && (
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider px-6 mb-2">
                {section.title}
              </p>
            )}

            {/* Section Items */}
            {section.items.map((item) => {
              const Icon = item.icon;
              
              // If it's a section with subItems (expandable)
              if (item.type === 'section') {
                const isExpanded = expandedSections[item.name];
                
                return (
                  <div key={item.name}>
                    {/* Section Header Button */}
                    <button
                      onClick={() => toggleSection(item.name)}
                      className={`
                        flex items-center justify-between w-full px-6 py-3
                        text-gray-700 dark:text-gray-300
                        hover:bg-gray-50 dark:hover:bg-gray-800
                        transition-all duration-200
                        ${!isOpen && 'justify-center px-4'}
                      `}
                    >
                      <div className="flex items-center gap-3">
                        <Icon className="w-5 h-5 flex-shrink-0" />
                        {isOpen && <span className="text-sm font-medium">{item.name}</span>}
                      </div>
                      {isOpen && (
                        <span className="text-gray-400">
                          {isExpanded ? (
                            <ChevronDownIcon className="w-4 h-4" />
                          ) : (
                            <ChevronRightIcon className="w-4 h-4" />
                          )}
                        </span>
                      )}
                    </button>

                    {/* Sub Items - Show when expanded */}
                    {isOpen && isExpanded && (
                      <div className="ml-12 mt-1 space-y-1">
                        {item.subItems.map((subItem) => (
                          <NavLink
                            key={subItem.path}
                            to={subItem.path}
                            className={({ isActive }) => `
                              block py-2 px-3 text-sm rounded-lg
                              text-gray-600 dark:text-gray-400
                              hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white
                              transition-all duration-200
                              ${isActive ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-400 font-medium' : ''}
                            `}
                          >
                            {subItem.name}
                          </NavLink>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              // Normal menu item (no subItems)
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) => `
                    flex items-center gap-3 px-6 py-3
                    text-gray-700 dark:text-gray-300
                    hover:bg-gray-50 dark:hover:bg-gray-800
                    transition-all duration-200
                    ${isActive ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-400' : ''}
                    ${!isOpen && 'justify-center px-4'}
                  `}
                >
                  <Icon className={`w-5 h-5 flex-shrink-0 ${
                    isOpen ? '' : 'mx-auto'
                  }`} />
                  {isOpen && <span className="text-sm font-medium">{item.name}</span>}
                </NavLink>
              );
            })}
          </div>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;