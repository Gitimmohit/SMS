import React from 'react';

const BadgeIcon = ({ 
  icon: Icon,
  variant = 'default',
  size = 'md',
  position = 'top-right',
  className = '' 
}) => {
  const variants = {
    default: 'bg-gray-500',
    primary: 'bg-primary-500',
    success: 'bg-green-500',
    warning: 'bg-yellow-500',
    danger: 'bg-red-500',
    info: 'bg-blue-500',
  };

  const sizes = {
    sm: 'w-3 h-3',
    md: 'w-4 h-4',
    lg: 'w-5 h-5',
  };

  const positions = {
    'top-right': '-top-1 -right-1',
    'top-left': '-top-1 -left-1',
    'bottom-right': '-bottom-1 -right-1',
    'bottom-left': '-bottom-1 -left-1',
  };

  return (
    <span className="relative inline-flex">
      {Icon && <Icon className="w-6 h-6" />}
      <span 
        className={`
          absolute rounded-full border-2 border-white dark:border-gray-800
          ${variants[variant]}
          ${sizes[size]}
          ${positions[position]}
          ${className}
        `}
      ></span>
    </span>
  );
};

export default BadgeIcon;