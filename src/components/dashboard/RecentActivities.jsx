import React from 'react';
import Card from '../common/Card';
import Badge from '../common/Badge';
import { 
  UserPlusIcon, 
  CurrencyDollarIcon, 
  AcademicCapIcon,
  CalendarIcon,
  CheckCircleIcon,
  ClockIcon 
} from '@heroicons/react/24/outline';

const RecentActivities = ({ activities }) => {
  const defaultActivities = [
    {
      id: 1,
      type: 'student',
      action: 'New student admitted',
      user: 'John Doe',
      details: 'Class 10A, Roll No: 101',
      time: '5 minutes ago',
      icon: UserPlusIcon,
      color: 'text-green-600',
      bgColor: 'bg-green-100 dark:bg-green-900/20'
    },
    {
      id: 2,
      type: 'fee',
      action: 'Fee payment received',
      user: 'Alice Smith',
      details: '$600 - Tuition Fee',
      time: '25 minutes ago',
      icon: CurrencyDollarIcon,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100 dark:bg-blue-900/20'
    },
    {
      id: 3,
      type: 'teacher',
      action: 'New teacher added',
      user: 'Dr. Sarah Johnson',
      details: 'Mathematics Department',
      time: '1 hour ago',
      icon: AcademicCapIcon,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100 dark:bg-purple-900/20'
    },
    {
      id: 4,
      type: 'attendance',
      action: 'Attendance marked',
      user: 'Class 10A',
      details: 'Present: 32, Absent: 3',
      time: '2 hours ago',
      icon: CalendarIcon,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100 dark:bg-orange-900/20'
    },
    {
      id: 5,
      type: 'exam',
      action: 'Exam schedule updated',
      user: 'Mid Term Exams',
      details: 'Mathematics - March 15',
      time: '3 hours ago',
      icon: CheckCircleIcon,
      color: 'text-teal-600',
      bgColor: 'bg-teal-100 dark:bg-teal-900/20'
    },
    {
      id: 6,
      type: 'class',
      action: 'Class rescheduled',
      user: 'Physics (11B)',
      details: 'New time: 10:00 AM',
      time: '5 hours ago',
      icon: ClockIcon,
      color: 'text-red-600',
      bgColor: 'bg-red-100 dark:bg-red-900/20'
    }
  ];

  const activityData = activities || defaultActivities;

  const getTypeBadge = (type) => {
    const badges = {
      student: <Badge variant="success" size="sm">Student</Badge>,
      teacher: <Badge variant="primary" size="sm">Teacher</Badge>,
      fee: <Badge variant="warning" size="sm">Fee</Badge>,
      attendance: <Badge variant="info" size="sm">Attendance</Badge>,
      exam: <Badge variant="purple" size="sm">Exam</Badge>,
      class: <Badge variant="pink" size="sm">Class</Badge>,
    };
    return badges[type] || <Badge size="sm">Other</Badge>;
  };

  return (
    <Card>
      <Card.Header>
        <div className="flex justify-between items-center">
          <h3 className="font-semibold">Recent Activities</h3>
          <button className="text-sm text-primary-600 hover:text-primary-700">
            View All
          </button>
        </div>
      </Card.Header>
      <Card.Body>
        <div className="space-y-4">
          {activityData.map((activity) => {
            const Icon = activity.icon;
            return (
              <div key={activity.id} className="flex gap-4 p-3 hover:bg-gray-50 dark:hover:bg-gray-700/50 rounded-lg transition-colors">
                {/* Icon */}
                <div className={`p-2 rounded-lg ${activity.bgColor} flex-shrink-0`}>
                  <Icon className={`w-5 h-5 ${activity.color}`} />
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-sm font-medium text-gray-900 dark:text-white">
                        {activity.action}
                      </p>
                      <p className="text-xs text-gray-600 dark:text-gray-400 mt-0.5">
                        {activity.user}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                        {activity.details}
                      </p>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      {getTypeBadge(activity.type)}
                      <span className="text-xs text-gray-500 dark:text-gray-500">
                        {activity.time}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Load More */}
        <div className="mt-4 text-center">
          <button className="text-sm text-primary-600 hover:text-primary-700 font-medium">
            Load More Activities
          </button>
        </div>
      </Card.Body>
    </Card>
  );
};

export default RecentActivities;