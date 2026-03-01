import React from 'react';
import { 
  UserGroupIcon, 
  AcademicCapIcon, 
  BuildingLibraryIcon,
  CurrencyDollarIcon,
  CalendarIcon,
  ChartBarIcon
} from '@heroicons/react/24/outline';
import Card from '../common/Card';

const StatsCards = ({ data }) => {
  const stats = [
    {
      title: 'Total Students',
      value: data?.totalStudents || '1,234',
      icon: UserGroupIcon,
      change: '+12%',
      trend: 'up',
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
      textColor: 'text-blue-600 dark:text-blue-400'
    },
    {
      title: 'Total Teachers',
      value: data?.totalTeachers || '78',
      icon: AcademicCapIcon,
      change: '+2',
      trend: 'up',
      color: 'from-green-500 to-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
      textColor: 'text-green-600 dark:text-green-400'
    },
    {
      title: 'Total Classes',
      value: data?.totalClasses || '24',
      icon: BuildingLibraryIcon,
      change: '0',
      trend: 'neutral',
      color: 'from-purple-500 to-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20',
      textColor: 'text-purple-600 dark:text-purple-400'
    },
    {
      title: 'Monthly Fees',
      value: data?.monthlyFees || '$156K',
      icon: CurrencyDollarIcon,
      change: '+15%',
      trend: 'up',
      color: 'from-orange-500 to-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20',
      textColor: 'text-orange-600 dark:text-orange-400'
    },
    {
      title: 'Today Present',
      value: data?.todayPresent || '523',
      icon: CalendarIcon,
      change: '92%',
      trend: 'up',
      color: 'from-teal-500 to-teal-600',
      bgColor: 'bg-teal-50 dark:bg-teal-900/20',
      textColor: 'text-teal-600 dark:text-teal-400'
    },
    {
      title: 'Pending Fees',
      value: data?.pendingFees || '$28K',
      icon: ChartBarIcon,
      change: '-5%',
      trend: 'down',
      color: 'from-red-500 to-red-600',
      bgColor: 'bg-red-50 dark:bg-red-900/20',
      textColor: 'text-red-600 dark:text-red-400'
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <Card key={index} className="hover:shadow-lg transition-shadow">
            <Card.Body className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">{stat.title}</p>
                  <p className="text-lg font-bold text-gray-900 dark:text-white">{stat.value}</p>
                  {stat.change && (
                    <div className="flex items-center mt-1">
                      {stat.trend === 'up' && (
                        <span className="text-xs text-green-600 dark:text-green-400">↑</span>
                      )}
                      {stat.trend === 'down' && (
                        <span className="text-xs text-red-600 dark:text-red-400">↓</span>
                      )}
                      <span className={`text-xs ml-1 ${
                        stat.trend === 'up' ? 'text-green-600 dark:text-green-400' : 
                        stat.trend === 'down' ? 'text-red-600 dark:text-red-400' : 
                        'text-gray-600 dark:text-gray-400'
                      }`}>
                        {stat.change}
                      </span>
                    </div>
                  )}
                </div>
                <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                  <Icon className={`w-5 h-5 ${stat.textColor}`} />
                </div>
              </div>
            </Card.Body>
          </Card>
        );
      })}
    </div>
  );
};

export default StatsCards;