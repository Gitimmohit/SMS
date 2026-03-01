import React from 'react';
import Card from '../common/Card';
import { ArrowUpIcon, ArrowDownIcon } from '@heroicons/react/24/solid';

const FeeCollectionChart = ({ data }) => {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const defaultData = {
    collected: [120, 135, 142, 158, 165, 172, 180, 188, 195, 210, 225, 240],
    pending: [45, 42, 38, 35, 32, 28, 25, 22, 20, 18, 15, 12]
  };

  const chartData = data || defaultData;
  const maxValue = Math.max(...chartData.collected, ...chartData.pending);

  return (
    <Card>
      <Card.Header>
        <div className="flex justify-between items-center">
          <h3 className="font-semibold">Fee Collection Trend</h3>
          <select className="text-sm border rounded-lg px-2 py-1 dark:bg-gray-700 dark:border-gray-600">
            <option>2024</option>
            <option>2023</option>
          </select>
        </div>
      </Card.Header>
      <Card.Body>
        {/* Chart */}
        <div className="h-48 flex items-end gap-1 mb-4">
          {months.map((month, index) => (
            <div key={month} className="flex-1 flex flex-col items-center gap-1">
              <div className="w-full space-y-1">
                <div 
                  className="w-full bg-primary-500 dark:bg-primary-600 rounded-t"
                  style={{ height: `${(chartData.collected[index] / maxValue) * 120}px` }}
                ></div>
                <div 
                  className="w-full bg-orange-400 dark:bg-orange-500 rounded-t"
                  style={{ height: `${(chartData.pending[index] / maxValue) * 60}px` }}
                ></div>
              </div>
              <span className="text-xs text-gray-600 dark:text-gray-400 rotate-45 origin-left">
                {month}
              </span>
            </div>
          ))}
        </div>

        {/* Legend */}
        <div className="flex justify-center gap-6 mb-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-primary-500 rounded"></div>
            <span className="text-sm text-gray-700 dark:text-gray-300">Collected</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-orange-400 rounded"></div>
            <span className="text-sm text-gray-700 dark:text-gray-300">Pending</span>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-200 dark:border-gray-700">
          <div>
            <p className="text-xs text-gray-600 dark:text-gray-400">Total Collected</p>
            <p className="text-xl font-bold text-gray-900 dark:text-white">$2.15M</p>
            <div className="flex items-center mt-1 text-green-600">
              <ArrowUpIcon className="w-3 h-3" />
              <span className="text-xs">+18% from last year</span>
            </div>
          </div>
          <div>
            <p className="text-xs text-gray-600 dark:text-gray-400">Avg Collection Rate</p>
            <p className="text-xl font-bold text-gray-900 dark:text-white">92%</p>
            <div className="flex items-center mt-1 text-green-600">
              <ArrowUpIcon className="w-3 h-3" />
              <span className="text-xs">+5% from last month</span>
            </div>
          </div>
        </div>
      </Card.Body>
    </Card>
  );
};

export default FeeCollectionChart;