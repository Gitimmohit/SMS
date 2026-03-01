import React from 'react';
import Card from '../common/Card';

const StudentsChart = ({ data }) => {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const defaultData = [45, 52, 48, 55, 62, 58, 65, 70, 68, 72, 75, 80];

  const chartData = data || defaultData;
  const maxValue = Math.max(...chartData);

  return (
    <Card>
      <Card.Header>
        <div className="flex justify-between items-center">
          <h3 className="font-semibold">Students Overview</h3>
          <select className="text-sm border rounded-lg px-2 py-1 dark:bg-gray-700 dark:border-gray-600">
            <option>This Year</option>
            <option>Last Year</option>
            <option>Last 6 Months</option>
          </select>
        </div>
      </Card.Header>
      <Card.Body>
        <div className="h-64 flex items-end gap-2">
          {months.map((month, index) => (
            <div key={month} className="flex-1 flex flex-col items-center gap-2">
              <div 
                className="w-full bg-primary-500 dark:bg-primary-600 rounded-t-lg hover:bg-primary-600 transition-all"
                style={{ 
                  height: `${(chartData[index] / maxValue) * 180}px`,
                  minHeight: '20px'
                }}
              >
                <div className="opacity-0 hover:opacity-100 transition-opacity bg-gray-800 text-white text-xs rounded py-1 px-2 absolute -mt-8">
                  {chartData[index]} Students
                </div>
              </div>
              <span className="text-xs text-gray-600 dark:text-gray-400 rotate-45 origin-left">
                {month}
              </span>
            </div>
          ))}
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-3 gap-4 mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
          <div className="text-center">
            <p className="text-sm text-gray-600 dark:text-gray-400">Average</p>
            <p className="text-lg font-bold text-gray-900 dark:text-white">
              {Math.round(chartData.reduce((a, b) => a + b, 0) / chartData.length)}
            </p>
          </div>
          <div className="text-center">
            <p className="text-sm text-gray-600 dark:text-gray-400">Highest</p>
            <p className="text-lg font-bold text-green-600">{maxValue}</p>
          </div>
          <div className="text-center">
            <p className="text-sm text-gray-600 dark:text-gray-400">Growth</p>
            <p className="text-lg font-bold text-primary-600">+12%</p>
          </div>
        </div>
      </Card.Body>
    </Card>
  );
};

export default StudentsChart;