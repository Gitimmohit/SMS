import React from 'react';
import Card from '../common/Card';
import Badge from '../common/Badge';
import { UserGroupIcon, AcademicCapIcon, ClockIcon } from '@heroicons/react/24/outline';

const TeacherStats = ({ data }) => {
  const defaultData = {
    total: 78,
    present: 72,
    absent: 6,
    byDepartment: [
      { dept: 'Mathematics', count: 12, present: 11 },
      { dept: 'Physics', count: 8, present: 7 },
      { dept: 'Chemistry', count: 7, present: 6 },
      { dept: 'Biology', count: 6, present: 6 },
      { dept: 'English', count: 10, present: 9 },
      { dept: 'History', count: 5, present: 5 },
    ],
    topTeachers: [
      { name: 'Dr. Sarah Johnson', dept: 'Mathematics', rating: 4.9, classes: 5 },
      { name: 'Prof. Michael Chen', dept: 'Physics', rating: 4.8, classes: 4 },
      { name: 'Ms. Emily Brown', dept: 'English', rating: 4.7, classes: 4 },
    ]
  };

  const teacherData = data || defaultData;

  return (
    <Card>
      <Card.Header>
        <h3 className="font-semibold">Teacher Statistics</h3>
      </Card.Header>
      <Card.Body>
        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 text-primary-600 mb-1">
              <UserGroupIcon className="w-4 h-4" />
            </div>
            <p className="text-xl font-bold text-gray-900 dark:text-white">{teacherData.total}</p>
            <p className="text-xs text-gray-600 dark:text-gray-400">Total</p>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 text-green-600 mb-1">
              <AcademicCapIcon className="w-4 h-4" />
            </div>
            <p className="text-xl font-bold text-gray-900 dark:text-white">{teacherData.present}</p>
            <p className="text-xs text-gray-600 dark:text-gray-400">Present</p>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 text-red-600 mb-1">
              <ClockIcon className="w-4 h-4" />
            </div>
            <p className="text-xl font-bold text-gray-900 dark:text-white">{teacherData.absent}</p>
            <p className="text-xs text-gray-600 dark:text-gray-400">Absent</p>
          </div>
        </div>

        {/* Department Distribution */}
        <div className="mb-6">
          <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-3">By Department</h4>
          <div className="space-y-2">
            {teacherData.byDepartment.map((dept) => (
              <div key={dept.dept} className="flex items-center gap-2">
                <span className="text-xs text-gray-700 dark:text-gray-300 w-20">{dept.dept}</span>
                <div className="flex-1 h-6 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-primary-500 dark:bg-primary-600 flex items-center justify-end px-2 text-xs text-white"
                    style={{ width: `${(dept.present / dept.count) * 100}%` }}
                  >
                    {dept.present}/{dept.count}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Teachers */}
        <div>
          <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-3">Top Rated Teachers</h4>
          <div className="space-y-3">
            {teacherData.topTeachers.map((teacher, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-gray-900 dark:text-white">{teacher.name}</span>
                  <Badge variant="primary" size="sm">{teacher.dept}</Badge>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-gray-600 dark:text-gray-400">{teacher.classes} classes</span>
                  <span className="text-sm font-semibold text-yellow-600">★ {teacher.rating}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Card.Body>
    </Card>
  );
};

export default TeacherStats;