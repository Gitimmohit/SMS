import React from 'react';

const Chart = ({ type = 'line', data = [], height = 200 }) => {
  // This is a placeholder - in real app, use recharts or similar
  return (
    <div className="w-full bg-gray-50 dark:bg-gray-700 rounded-lg p-4" style={{ height }}>
      <div className="h-full flex items-center justify-center text-gray-500 dark:text-gray-400">
        <p>Chart Component ({type})</p>
      </div>
    </div>
  );
};

export default Chart;