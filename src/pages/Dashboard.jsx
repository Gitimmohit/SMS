import React from 'react';
import {
  UserGroupIcon,
  AcademicCapIcon,
  BuildingLibraryIcon,
  CurrencyDollarIcon,
  CalendarIcon,
  DocumentTextIcon,
} from '@heroicons/react/24/outline';
import StatsCard from '../components/features/dashboard/StatsCard';
import Card from '../components/common/Card';
import { dashboardStats } from '../data/mockData';

const Dashboard = () => {
  const recentActivities = [
    { id: 1, action: 'New teacher added', user: 'Dr. Sarah Johnson', time: '2 min ago', type: 'teacher' },
    { id: 2, action: 'Student attendance updated', user: 'John Doe', time: '15 min ago', type: 'attendance' },
    { id: 3, action: 'Fee payment received', user: 'Alice Smith', time: '1 hour ago', type: 'fee' },
    { id: 4, action: 'Exam schedule published', user: 'Admin', time: '3 hours ago', type: 'exam' },
  ];

  const getActivityIcon = (type) => {
    switch(type) {
      case 'teacher': return <UserGroupIcon className="w-4 h-4" />;
      case 'attendance': return <CalendarIcon className="w-4 h-4" />;
      case 'fee': return <CurrencyDollarIcon className="w-4 h-4" />;
      case 'exam': return <DocumentTextIcon className="w-4 h-4" />;
      default: return null;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Dashboard Overview
        </h1>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          {new Date().toLocaleDateString('en-US', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
          })}
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Total Students"
          value={dashboardStats.totalStudents}
          icon={UserGroupIcon}
          change="+12% from last month"
          trend="up"
        />
        <StatsCard
          title="Total Teachers"
          value={dashboardStats.totalTeachers}
          icon={AcademicCapIcon}
          change="+2 this month"
          trend="up"
        />
        <StatsCard
          title="Total Classes"
          value={dashboardStats.totalClasses}
          icon={BuildingLibraryIcon}
          change="Same as last month"
          trend="neutral"
        />
        <StatsCard
          title="Monthly Revenue"
          value={`$${dashboardStats.monthlyRevenue.toLocaleString()}`}
          icon={CurrencyDollarIcon}
          change="+8% from last month"
          trend="up"
        />
      </div>

      {/* Second Row Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <StatsCard
          title="Today's Present"
          value={dashboardStats.todayPresent}
          icon={CalendarIcon}
          change={`${Math.round(dashboardStats.todayPresent / dashboardStats.totalStudents * 100)}% attendance`}
          trend="up"
        />
        <StatsCard
          title="Pending Fees"
          value={`$${dashboardStats.pendingFees.toLocaleString()}`}
          icon={CurrencyDollarIcon}
          change="From 45 students"
          trend="down"
        />
        <StatsCard
          title="Upcoming Exams"
          value={dashboardStats.upcomingExams}
          icon={DocumentTextIcon}
          change="Next week: 2 exams"
          trend="neutral"
        />
      </div>

      {/* Recent Activities */}
      <Card>
        <Card.Header>Recent Activities</Card.Header>
        <Card.Body>
          <div className="space-y-4">
            {recentActivities.map((activity) => (
              <div key={activity.id} className="flex items-center gap-4 p-3 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition-colors">
                <div className="p-2 bg-primary-100 dark:bg-primary-900/30 rounded-lg text-primary-600">
                  {getActivityIcon(activity.type)}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900 dark:text-white">
                    {activity.action}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {activity.user} • {activity.time}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Card.Body>
      </Card>
    </div>
  );
};

export default Dashboard;