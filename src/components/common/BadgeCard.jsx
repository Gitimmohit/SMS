import React from 'react';
import Badge from './Badge';
import Card from './Card';

const BadgeCard = ({ 
  title,
  badges = [],
  variant = 'default',
  size = 'md',
  className = '' 
}) => {
  return (
    <Card className={className}>
      <Card.Body>
        {title && (
          <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
            {title}
          </h3>
        )}
        <div className="flex flex-wrap gap-2">
          {badges.map((badge, index) => (
            <Badge
              key={index}
              variant={badge.variant || variant}
              size={size}
            >
              {badge.label || badge}
            </Badge>
          ))}
        </div>
      </Card.Body>
    </Card>
  );
};

export default BadgeCard;