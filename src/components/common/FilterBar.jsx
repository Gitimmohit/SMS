import React from 'react';
import { ChevronDownIcon } from '@heroicons/react/24/outline';

const FilterBar = ({ options, value, onChange, placeholder = 'Filter', className = "" }) => {
  return (
    <div className={`relative ${className}`}>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="block w-full pl-3 pr-8 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white dark:bg-gray-800 text-gray-900 dark:text-white appearance-none cursor-pointer"
      >
        <option value="all">{placeholder}</option>

        {options
          .filter((opt) => opt !== "All")
          .map((option) => (
            <option key={option} value={option.toLowerCase()}>
              {option}
            </option>
          ))}
      </select>

      <div className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
        <ChevronDownIcon className="h-4 w-4 text-gray-400" />
      </div>
    </div>
  );
};

export default FilterBar;