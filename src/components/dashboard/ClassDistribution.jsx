import React from 'react';
import Card from '../common/Card';

const ClassDistribution = ({ data }) => {
  const defaultData = [
    { class: '9A', students: 45, teachers: 5 },
    { class: '9B', students: 42, teachers: 5 },
    { class: '10A', students: 48, teachers: 6 },
    { class: '10B', students: 44, teachers: 6 },
    { class: '11A', students: 38, teachers: 7 },
    { class: '11B', students: 36, teachers: 7 },
    { class: '12A', students: 32, teachers: 8 },
    { class: '12B', students: 30, teachers: 8 },
  ];

  const classData = data || defaultData;
  const maxStudents = Math.max(...classData.map(c => c.students));

  return (
    <Card>
      <Card.Header>
        <h3 className="font-semibold">Class Distribution</h3>
      </Card.Header>
      <Card.Body>
        <div className="space-y-3">
          {classData.map((cls) => (
            <div key={cls.class} className="flex items-center gap-3">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300 w-12">
                {cls.class}
              </span>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <div className="flex-1 h-8 bg-gray-100 dark:bg-gray-700 rounded-lg overflow-hidden">
                    <div 
                      className="h-full bg-primary-500 dark:bg-primary-600 flex items-center justify-end px-2 text-xs text-white"
                      style={{ width: `${(cls.students / maxStudents) * 100}%` }}
                    >
                      {cls.students}
                    </div>
                  </div>
                  <span className="text-xs text-gray-600 dark:text-gray-400 w-12">
                    {cls.teachers} teachers
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="grid grid-cols-3 gap-4 mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
          <div className="text-center">
            <p className="text-xs text-gray-600 dark:text-gray-400">Total Classes</p>
            <p className="text-lg font-bold text-gray-900 dark:text-white">{classData.length}</p>
          </div>
          <div className="text-center">
            <p className="text-xs text-gray-600 dark:text-gray-400">Avg Students</p>
            <p className="text-lg font-bold text-gray-900 dark:text-white">
              {Math.round(classData.reduce((a, b) => a + b.students, 0) / classData.length)}
            </p>
          </div>
          <div className="text-center">
            <p className="text-xs text-gray-600 dark:text-gray-400">Total Students</p>
            <p className="text-lg font-bold text-gray-900 dark:text-white">
              {classData.reduce((a, b) => a + b.students, 0)}
            </p>
          </div>
        </div>
      </Card.Body>
    </Card>
  );
};

export default ClassDistribution;