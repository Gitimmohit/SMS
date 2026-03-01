import React from 'react';
import Card from '../common/Card';
import { CheckCircleIcon, XCircleIcon, ClockIcon } from '@heroicons/react/24/outline';

const AttendanceOverview = ({ data }) => {
  const defaultData = {
    total: 567,
    present: 523,
    absent: 44,
    late: 15,
    byClass: [
      { class: '10A', present: 32, absent: 3, late: 1 },
      { class: '10B', present: 30, absent: 2, late: 2 },
      { class: '11A', present: 28, absent: 4, late: 1 },
      { class: '11B', present: 29, absent: 3, late: 2 },
      { class: '12A', present: 26, absent: 2, late: 1 },
    ]
  };

  const attendanceData = data || defaultData;
  const presentPercent = (attendanceData.present / attendanceData.total) * 100;
  const absentPercent = (attendanceData.absent / attendanceData.total) * 100;

  return (
    <Card>
      <Card.Header>
        <h3 className="font-semibold">Today's Attendance</h3>
      </Card.Header>
      <Card.Body>
        {/* Circular Progress */}
        <div className="flex justify-center mb-6">
          <div className="relative w-40 h-40">
            <svg className="w-full h-full" viewBox="0 0 100 100">
              {/* Background circle */}
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="none"
                stroke="#e5e7eb"
                strokeWidth="10"
                className="dark:stroke-gray-700"
              />
              {/* Present circle */}
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="none"
                stroke="#10b981"
                strokeWidth="10"
                strokeLinecap="round"
                strokeDasharray={`${presentPercent * 2.51} 251`}
                strokeDashoffset="0"
                transform="rotate(-90 50 50)"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-2xl font-bold text-gray-900 dark:text-white">
                {presentPercent.toFixed(1)}%
              </span>
              <span className="text-xs text-gray-600 dark:text-gray-400">Present</span>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 text-green-600 mb-1">
              <CheckCircleIcon className="w-4 h-4" />
              <span className="text-xs">Present</span>
            </div>
            <p className="text-xl font-bold text-gray-900 dark:text-white">{attendanceData.present}</p>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 text-red-600 mb-1">
              <XCircleIcon className="w-4 h-4" />
              <span className="text-xs">Absent</span>
            </div>
            <p className="text-xl font-bold text-gray-900 dark:text-white">{attendanceData.absent}</p>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 text-orange-600 mb-1">
              <ClockIcon className="w-4 h-4" />
              <span className="text-xs">Late</span>
            </div>
            <p className="text-xl font-bold text-gray-900 dark:text-white">{attendanceData.late}</p>
          </div>
        </div>

        {/* By Class */}
        <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
          <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-3">By Class</h4>
          <div className="space-y-2">
            {attendanceData.byClass.map((cls) => (
              <div key={cls.class} className="flex items-center justify-between text-sm">
                <span className="text-gray-700 dark:text-gray-300">{cls.class}</span>
                <div className="flex items-center gap-3">
                  <span className="text-green-600">{cls.present}</span>
                  <span className="text-red-600">{cls.absent}</span>
                  <span className="text-orange-600">{cls.late}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Card.Body>
    </Card>
  );
};

export default AttendanceOverview;