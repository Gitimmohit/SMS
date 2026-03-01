import React from 'react';
import Badge from './Badge';

const BadgeList = ({ 
  items = [], 
  variant = 'default',
  size = 'md',
  showIcon = false,
  className = '' 
}) => {
  return (
    <div className={`space-y-2 ${className}`}>
      {items.map((item, index) => (
        <div key={index} className="flex items-center gap-2">
          {showIcon && (
            <span className="w-1.5 h-1.5 bg-gray-400 rounded-full"></span>
          )}
          <Badge variant={item.variant || variant} size={size}>
            {item.label || item}
          </Badge>
          {item.count && (
            <span className="text-xs text-gray-500 dark:text-gray-400">
              ({item.count})
            </span>
          )}
        </div>
      ))}
    </div>
  );
};

export default BadgeList;