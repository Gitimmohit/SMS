import React from 'react';
import { 
  UserGroupIcon, 
  AcademicCapIcon, 
  BuildingLibraryIcon,
  CurrencyDollarIcon,
  CalendarIcon 
} from '@heroicons/react/24/outline';
import StatsCard from '../../components/common/StatsCard';
import WeeklySchedule from '../../components/dashboard/WeeklySchedule';
import RecentActivities from '../../components/dashboard/RecentActivities';
import StudentsChart from '../../components/dashboard/StudentsChart';
import EarningsPieChart from '../../components/dashboard/EarningsPieChart';
import Calendar from '../../components/common/Calendar';

const DashboardPage = () => {
  // Dosix jaisa data structure
  const stats = {
    date: "March 2024",
    day: "15 FR",
    totalStudents: "1,234",
    newStudents: "45",
    totalTeachers: "78",
    totalClasses: "24",
    monthlyFees: "$156K",
    pendingFees: "$28K",
    totalAppointments: "789",
    newPatients: "262",
    followUp: "922"
  };

  const weeklyData = [
    { day: "MON", count: 8, label: "Classes" },
    { day: "TUE", count: 10, label: "Classes" },
    { day: "WED", count: 7, label: "Classes" },
    { day: "THU", count: 9, label: "Classes" },
    { day: "FRI", count: 6, label: "Classes" },
    { day: "SAT", count: 4, label: "Classes" },
  ];

  return (
    <div className="space-y-6">
      {/* Header with Date - Dosix Style */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            School Dashboard
          </h1>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            Welcome back! Here's what's happening today.
          </p>
        </div>
        <div className="flex items-center gap-2 bg-white dark:bg-gray-800 px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700">
          <span className="text-primary-600 font-semibold">{stats.date}</span>
          <span className="text-gray-400">|</span>
          <span className="font-medium text-gray-700 dark:text-gray-300">{stats.day}</span>
        </div>
      </div>

      {/* Stats Cards - Dosix Style */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Total Students"
          value={stats.totalStudents}
          icon={UserGroupIcon}
          change="+12%"
          trend="up"
          bgColor="bg-blue-50 dark:bg-blue-900/20"
        />
        <StatsCard
          title="Total Teachers"
          value={stats.totalTeachers}
          icon={AcademicCapIcon}
          change="+2"
          trend="up"
          bgColor="bg-green-50 dark:bg-green-900/20"
        />
        <StatsCard
          title="Total Classes"
          value={stats.totalClasses}
          icon={BuildingLibraryIcon}
          change="0"
          trend="neutral"
          bgColor="bg-purple-50 dark:bg-purple-900/20"
        />
        <StatsCard
          title="Monthly Fees"
          value={stats.monthlyFees}
          icon={CurrencyDollarIcon}
          change="+15%"
          trend="up"
          bgColor="bg-orange-50 dark:bg-orange-900/20"
        />
      </div>

      {/* Quick Stats - Dosix Appointment Style */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 text-center">
          <p className="text-3xl font-bold text-primary-600">{stats.totalStudents}</p>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Total Students</p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 text-center">
          <p className="text-3xl font-bold text-green-600">{stats.newStudents}</p>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">New This Month</p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 text-center">
          <p className="text-3xl font-bold text-orange-600">{stats.pendingFees}</p>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Pending Fees</p>
        </div>
      </div>

      {/* Calendar and Schedule - Dosix Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Calendar */}
        <div className="lg:col-span-1">
          <Calendar />
        </div>

        {/* Weekly Schedule */}
        <div className="lg:col-span-2">
          <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Weekly Schedule
            </h2>
            <div className="grid grid-cols-6 gap-2">
              {weeklyData.map((day) => (
                <div key={day.day} className="text-center">
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">{day.day}</p>
                  <div className="mt-2 h-24 bg-gray-100 dark:bg-gray-700 rounded-lg relative">
                    <div 
                      className="absolute bottom-0 w-full bg-primary-500 rounded-lg transition-all duration-300"
                      style={{ height: `${(day.count/10)*100}%` }}
                    ></div>
                  </div>
                  <p className="text-xs mt-1 text-gray-600 dark:text-gray-400">
                    {day.count} {day.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Students Overview
          </h2>
          <StudentsChart />
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Fee Collection
          </h2>
          <div className="flex items-center justify-between mb-6">
            <div className="text-center flex-1">
              <p className="text-sm text-gray-600 dark:text-gray-400">Collected</p>
              <p className="text-2xl font-bold text-green-600">{stats.monthlyFees}</p>
            </div>
            <div className="text-center flex-1">
              <p className="text-sm text-gray-600 dark:text-gray-400">Pending</p>
              <p className="text-2xl font-bold text-red-600">{stats.pendingFees}</p>
            </div>
          </div>
          <EarningsPieChart />
        </div>
      </div>

      {/* Recent Activities */}
      <RecentActivities />
    </div>
  );
};

export default DashboardPage;