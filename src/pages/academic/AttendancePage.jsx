import React, { useState } from 'react';
import { CalendarIcon, CheckCircleIcon, XCircleIcon } from '@heroicons/react/24/outline';
import Table from '../../components/common/Table';
import Button from '../../components/common/Button';
import StatusBadge from '../../components/common/StatusBadge';
import SearchBar from '../../components/common/SearchBar';

const AttendancePage = () => {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedClass, setSelectedClass] = useState('10A');
  
  const attendance = [
    { id: 1, name: 'John Doe', class: '10A', rollNo: '101', status: 'present', time: '09:00 AM' },
    { id: 2, name: 'Alice Smith', class: '11B', rollNo: '201', status: 'absent', time: '-' },
    { id: 3, name: 'Bob Wilson', class: '10A', rollNo: '102', status: 'present', time: '09:05 AM' },
    { id: 4, name: 'Emma Davis', class: '9C', rollNo: '301', status: 'late', time: '09:30 AM' },
    { id: 5, name: 'Charlie Brown', class: '12A', rollNo: '401', status: 'present', time: '08:55 AM' },
    { id: 6, name: 'Sophia Lee', class: '10A', rollNo: '103', status: 'absent', time: '-' },
    { id: 7, name: 'James Wilson', class: '11B', rollNo: '202', status: 'present', time: '09:02 AM' },
  ];

  const columns = [
    { key: 'name', title: 'Student Name' },
    { key: 'class', title: 'Class' },
    { key: 'rollNo', title: 'Roll No' },
    { key: 'time', title: 'Time' },
    { 
      key: 'status', 
      title: 'Attendance',
      render: (status) => <StatusBadge status={status} />
    },
  ];

  const classes = ['9A', '9B', '9C', '10A', '10B', '11A', '11B', '12A', '12B'];

  // Calculate stats
  const totalStudents = attendance.length;
  const present = attendance.filter(a => a.status === 'present').length;
  const absent = attendance.filter(a => a.status === 'absent').length;
  const late = attendance.filter(a => a.status === 'late').length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Attendance
          </h1>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            Academic / Attendance Management
          </p>
        </div>
        <div className="flex gap-3">
          <select 
            value={selectedClass}
            onChange={(e) => setSelectedClass(e.target.value)}
            className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800"
          >
            {classes.map(cls => (
              <option key={cls} value={cls}>{cls}</option>
            ))}
          </select>
          <input 
            type="date" 
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800"
          />
          <Button>
            <CalendarIcon className="w-4 h-4 mr-2" />
            Mark Attendance
          </Button>
        </div>
      </div>

      {/* Summary Cards - Dosix Style */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700">
          <p className="text-sm text-gray-600 dark:text-gray-400">Total Students</p>
          <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">{totalStudents}</p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700">
          <p className="text-sm text-gray-600 dark:text-gray-400">Present</p>
          <p className="text-3xl font-bold text-green-600 mt-2">{present}</p>
          <p className="text-xs text-gray-500 mt-1">{Math.round((present/totalStudents)*100)}%</p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700">
          <p className="text-sm text-gray-600 dark:text-gray-400">Absent</p>
          <p className="text-3xl font-bold text-red-600 mt-2">{absent}</p>
          <p className="text-xs text-gray-500 mt-1">{Math.round((absent/totalStudents)*100)}%</p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700">
          <p className="text-sm text-gray-600 dark:text-gray-400">Late</p>
          <p className="text-3xl font-bold text-orange-600 mt-2">{late}</p>
          <p className="text-xs text-gray-500 mt-1">{Math.round((late/totalStudents)*100)}%</p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="flex gap-3">
        <Button variant="outline" size="sm">
          <CheckCircleIcon className="w-4 h-4 mr-2 text-green-600" />
          Mark All Present
        </Button>
        <Button variant="outline" size="sm">
          <XCircleIcon className="w-4 h-4 mr-2 text-red-600" />
          Mark All Absent
        </Button>
      </div>

      {/* Search */}
      <div className="max-w-md">
        <SearchBar placeholder="Search students..." />
      </div>

      {/* Attendance Table */}
      <Table columns={columns} data={attendance} />
    </div>
  );
};

export default AttendancePage;