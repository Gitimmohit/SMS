import React from 'react';
import Card from '../common/Card';
import { CalendarIcon } from '@heroicons/react/24/outline';

const WeeklySchedule = ({ data }) => {
  const days = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
  const defaultData = [
    { day: 'MON', classes: 8, present: 120, absent: 5 },
    { day: 'TUE', classes: 10, present: 145, absent: 8 },
    { day: 'WED', classes: 7, present: 98, absent: 4 },
    { day: 'THU', classes: 9, present: 132, absent: 6 },
    { day: 'FRI', classes: 6, present: 85, absent: 3 },
    { day: 'SAT', classes: 4, present: 52, absent: 2 },
  ];

  const scheduleData = data || defaultData;
  const maxClasses = Math.max(...scheduleData.map(d => d.classes));

  return (
    <Card>
      <Card.Header>
        <div className="flex justify-between items-center">
          <h3 className="font-semibold">Weekly Schedule</h3>
          <button className="text-sm text-primary-600 hover:text-primary-700 flex items-center gap-1">
            <CalendarIcon className="w-4 h-4" />
            View Full
          </button>
        </div>
      </Card.Header>
      <Card.Body>
        {/* Schedule Bars */}
        <div className="grid grid-cols-6 gap-2 mb-6">
          {scheduleData.map((day) => (
            <div key={day.day} className="text-center">
              <p className="text-xs font-medium text-gray-600 dark:text-gray-400 mb-2">{day.day}</p>
              <div className="h-32 bg-gray-100 dark:bg-gray-700 rounded-lg relative group">
                <div 
                  className="absolute bottom-0 w-full bg-primary-500 dark:bg-primary-600 rounded-lg transition-all group-hover:bg-primary-600"
                  style={{ height: `${(day.classes / maxClasses) * 100}%` }}
                >
                  <div className="opacity-0 group-hover:opacity-100 absolute -top-8 left-1/2 transform -translate-x-1/2 
                                bg-gray-900 text-white text-xs rounded py-1 px-2 whitespace-nowrap">
                    {day.classes} Classes
                  </div>
                </div>
              </div>
              <p className="text-xs mt-2 text-gray-600 dark:text-gray-400">{day.classes} classes</p>
            </div>
          ))}
        </div>

        {/* Today's Schedule */}
        <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4">
          <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-3">Today's Schedule</h4>
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600 dark:text-gray-400">8:00 - 9:00</span>
              <span className="text-gray-900 dark:text-white font-medium">Mathematics (10A)</span>
              <span className="text-xs text-green-600">Dr. Sarah</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600 dark:text-gray-400">9:00 - 10:00</span>
              <span className="text-gray-900 dark:text-white font-medium">Physics (11B)</span>
              <span className="text-xs text-green-600">Prof. Michael</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600 dark:text-gray-400">10:00 - 11:00</span>
              <span className="text-gray-900 dark:text-white font-medium">Chemistry (12A)</span>
              <span className="text-xs text-orange-600">Dr. Robert</span>
            </div>
          </div>
        </div>

        {/* Summary */}
        <div className="grid grid-cols-3 gap-4 mt-4">
          <div className="text-center">
            <p className="text-xs text-gray-600 dark:text-gray-400">Total Classes</p>
            <p className="text-lg font-bold text-gray-900 dark:text-white">44</p>
          </div>
          <div className="text-center">
            <p className="text-xs text-gray-600 dark:text-gray-400">Today</p>
            <p className="text-lg font-bold text-primary-600">8</p>
          </div>
          <div className="text-center">
            <p className="text-xs text-gray-600 dark:text-gray-400">Teachers</p>
            <p className="text-lg font-bold text-gray-900 dark:text-white">12</p>
          </div>
        </div>
      </Card.Body>
    </Card>
  );
};

export default WeeklySchedule;