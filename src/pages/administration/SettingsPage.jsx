import React from 'react';
import { 
  Cog6ToothIcon, 
  BuildingLibraryIcon,
  AcademicCapIcon,
  BellIcon,
  ShieldCheckIcon,
  UserGroupIcon,
  CurrencyDollarIcon,
  CalendarIcon
} from '@heroicons/react/24/outline';

const SettingsPage = () => {
  const settingsSections = [
    {
      title: 'General Settings',
      icon: Cog6ToothIcon,
      color: 'text-primary-600',
      bgColor: 'bg-primary-50 dark:bg-primary-900/20',
      items: ['School Name', 'Address', 'Contact Info', 'Logo', 'Time Zone']
    },
    {
      title: 'School Profile',
      icon: BuildingLibraryIcon,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
      items: ['School Details', 'Vision & Mission', 'Accreditation', 'Affiliations']
    },
    {
      title: 'Academic Settings',
      icon: AcademicCapIcon,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20',
      items: ['Class Structure', 'Subjects', 'Grading System', 'Academic Year']
    },
    {
      title: 'Notifications',
      icon: BellIcon,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20',
      items: ['Email Alerts', 'SMS Notifications', 'Push Notifications', 'Reminders']
    },
    {
      title: 'Security',
      icon: ShieldCheckIcon,
      color: 'text-red-600',
      bgColor: 'bg-red-50 dark:bg-red-900/20',
      items: ['Password Policy', 'Two-Factor Auth', 'Login Attempts', 'Session Timeout']
    },
    {
      title: 'User Management',
      icon: UserGroupIcon,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
      items: ['Roles & Permissions', 'User Roles', 'Access Control', 'User Activity']
    },
    {
      title: 'Fee Settings',
      icon: CurrencyDollarIcon,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-50 dark:bg-yellow-900/20',
      items: ['Fee Structure', 'Payment Methods', 'Due Dates', 'Late Fees']
    },
    {
      title: 'Calendar Settings',
      icon: CalendarIcon,
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-50 dark:bg-indigo-900/20',
      items: ['Holidays', 'Events', 'Exam Schedule', 'Vacations']
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Settings
        </h1>
        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
          Administration / System Settings
        </p>
      </div>

      {/* Settings Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {settingsSections.map((section, index) => {
          const Icon = section.icon;
          return (
            <div 
              key={index} 
              className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 hover:shadow-lg transition-shadow cursor-pointer"
            >
              <div className="flex items-start gap-4">
                <div className={`p-3 rounded-lg ${section.bgColor}`}>
                  <Icon className={`w-6 h-6 ${section.color}`} />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                    {section.title}
                  </h3>
                  <ul className="space-y-1">
                    {section.items.map((item, idx) => (
                      <li key={idx} className="text-sm text-gray-600 dark:text-gray-400">
                        • {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer Actions */}
      <div className="flex justify-end gap-3 pt-4">
        <button className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700">
          Save Changes
        </button>
        <button className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700">
          Reset
        </button>
      </div>
    </div>
  );
};

export default SettingsPage;