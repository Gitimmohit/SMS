import React from 'react';

const BadgeCounter = ({ 
  count, 
  variant = 'primary',
  size = 'md',
  max = 99,
  dot = false,
  className = '' 
}) => {
  const variants = {
    primary: 'bg-primary-600 text-white',
    success: 'bg-green-600 text-white',
    warning: 'bg-yellow-600 text-white',
    danger: 'bg-red-600 text-white',
    info: 'bg-blue-600 text-white',
    gray: 'bg-gray-600 text-white',
  };

  const sizes = {
    sm: 'min-w-[1.25rem] h-5 text-xs',
    md: 'min-w-[1.5rem] h-6 text-sm',
    lg: 'min-w-[1.75rem] h-7 text-base',
  };

  const displayCount = count > max ? `${max}+` : count;

  if (dot) {
    return (
      <span className="relative inline-flex">
        <span className={`absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full ${variants[variant]}`}></span>
      </span>
    );
  }

  return (
    <span 
      className={`
        inline-flex items-center justify-center
        rounded-full px-1.5 font-medium
        ${variants[variant]}
        ${sizes[size]}
        ${className}
      `}
    >
      {displayCount}
    </span>
  );
};

export default BadgeCounter;