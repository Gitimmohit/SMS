import React from 'react';
import Card from '../common/Card';

const EarningsPieChart = ({ data }) => {
  const defaultData = {
    collected: 156000,
    pending: 28000,
    overdue: 12000
  };

  const chartData = data || defaultData;
  const total = chartData.collected + chartData.pending + chartData.overdue;
  
  const collectedPercent = (chartData.collected / total) * 100;
  const pendingPercent = (chartData.pending / total) * 100;
  const overduePercent = (chartData.overdue / total) * 100;

  return (
    <Card>
      <Card.Header>
        <h3 className="font-semibold">Fee Collection</h3>
      </Card.Header>
      <Card.Body>
        {/* Pie Chart Visualization */}
        <div className="flex justify-center mb-6">
          <div className="relative w-48 h-48">
            {/* Simple donut chart representation */}
            <div className="absolute inset-0 rounded-full border-8 border-green-500" 
                 style={{ clipPath: `inset(0 ${100 - collectedPercent}% 0 0)` }}></div>
            <div className="absolute inset-0 rounded-full border-8 border-orange-500" 
                 style={{ clipPath: `inset(0 ${100 - (collectedPercent + pendingPercent)}% 0 ${collectedPercent}%)` }}></div>
            <div className="absolute inset-0 rounded-full border-8 border-red-500" 
                 style={{ clipPath: `inset(0 0 0 ${collectedPercent + pendingPercent}%)` }}></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-24 h-24 bg-white dark:bg-gray-800 rounded-full flex items-center justify-center">
                <span className="text-2xl font-bold text-gray-900 dark:text-white">
                  ${(total/1000).toFixed(0)}K
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Legend */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-500 rounded"></div>
              <span className="text-sm text-gray-700 dark:text-gray-300">Collected</span>
            </div>
            <div className="text-right">
              <span className="text-sm font-semibold text-gray-900 dark:text-white">
                ${(chartData.collected/1000).toFixed(1)}K
              </span>
              <span className="text-xs text-gray-500 dark:text-gray-400 ml-2">
                ({collectedPercent.toFixed(1)}%)
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-orange-500 rounded"></div>
              <span className="text-sm text-gray-700 dark:text-gray-300">Pending</span>
            </div>
            <div className="text-right">
              <span className="text-sm font-semibold text-gray-900 dark:text-white">
                ${(chartData.pending/1000).toFixed(1)}K
              </span>
              <span className="text-xs text-gray-500 dark:text-gray-400 ml-2">
                ({pendingPercent.toFixed(1)}%)
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-red-500 rounded"></div>
              <span className="text-sm text-gray-700 dark:text-gray-300">Overdue</span>
            </div>
            <div className="text-right">
              <span className="text-sm font-semibold text-gray-900 dark:text-white">
                ${(chartData.overdue/1000).toFixed(1)}K
              </span>
              <span className="text-xs text-gray-500 dark:text-gray-400 ml-2">
                ({overduePercent.toFixed(1)}%)
              </span>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-3 mt-6">
          <button className="px-3 py-2 bg-primary-600 text-white text-sm rounded-lg hover:bg-primary-700 transition-colors">
            Send Reminders
          </button>
          <button className="px-3 py-2 border border-gray-300 dark:border-gray-600 text-sm rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
            View Details
          </button>
        </div>
      </Card.Body>
    </Card>
  );
};

export default EarningsPieChart;