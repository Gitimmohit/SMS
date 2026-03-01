import React from 'react';
import Badge from './Badge';

const BadgeGroup = ({ 
  items = [], 
  variant = 'default',
  size = 'md',
  max = 0,
  onItemClick,
  className = '' 
}) => {
  const displayItems = max > 0 ? items.slice(0, max) : items;
  const remaining = max > 0 ? items.length - max : 0;

  return (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      {displayItems.map((item, index) => (
        <Badge
          key={index}
          variant={item.variant || variant}
          size={size}
          onClick={() => onItemClick?.(item)}
          className={onItemClick ? 'cursor-pointer hover:opacity-80' : ''}
        >
          {item.label || item}
        </Badge>
      ))}
      {remaining > 0 && (
        <Badge variant="default" size={size}>
          +{remaining} more
        </Badge>
      )}
    </div>
  );
};

export default BadgeGroup;