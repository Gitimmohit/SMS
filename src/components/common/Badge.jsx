import React from 'react';

const Badge = ({ 
  children, 
  variant = 'default',
  size = 'md',
  rounded = 'full',
  outline = false,
  dot = false,
  removable = false,
  onRemove,
  className = '' 
}) => {
  const variants = {
    default: {
      solid: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300',
      outline: 'border border-gray-300 text-gray-700 dark:border-gray-600 dark:text-gray-300',
      dot: 'bg-gray-500'
    },
    primary: {
      solid: 'bg-primary-100 text-primary-800 dark:bg-primary-900/30 dark:text-primary-400',
      outline: 'border border-primary-300 text-primary-700 dark:border-primary-700 dark:text-primary-400',
      dot: 'bg-primary-500'
    },
    success: {
      solid: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
      outline: 'border border-green-300 text-green-700 dark:border-green-700 dark:text-green-400',
      dot: 'bg-green-500'
    },
    warning: {
      solid: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400',
      outline: 'border border-yellow-300 text-yellow-700 dark:border-yellow-700 dark:text-yellow-400',
      dot: 'bg-yellow-500'
    },
    danger: {
      solid: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
      outline: 'border border-red-300 text-red-700 dark:border-red-700 dark:text-red-400',
      dot: 'bg-red-500'
    },
    info: {
      solid: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
      outline: 'border border-blue-300 text-blue-700 dark:border-blue-700 dark:text-blue-400',
      dot: 'bg-blue-500'
    },
    purple: {
      solid: 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400',
      outline: 'border border-purple-300 text-purple-700 dark:border-purple-700 dark:text-purple-400',
      dot: 'bg-purple-500'
    },
    pink: {
      solid: 'bg-pink-100 text-pink-800 dark:bg-pink-900/30 dark:text-pink-400',
      outline: 'border border-pink-300 text-pink-700 dark:border-pink-700 dark:text-pink-400',
      dot: 'bg-pink-500'
    },
    indigo: {
      solid: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-400',
      outline: 'border border-indigo-300 text-indigo-700 dark:border-indigo-700 dark:text-indigo-400',
      dot: 'bg-indigo-500'
    },
  };

  const sizes = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-2.5 py-1 text-sm',
    lg: 'px-3 py-1.5 text-base',
  };

  const roundedStyles = {
    none: 'rounded-none',
    sm: 'rounded',
    md: 'rounded-md',
    lg: 'rounded-lg',
    full: 'rounded-full',
  };

  const variantStyle = variants[variant] || variants.default;
  const bgStyle = outline ? variantStyle.outline : variantStyle.solid;

  if (dot) {
    return (
      <span className="inline-flex items-center gap-1.5">
        <span className={`w-2 h-2 rounded-full ${variantStyle.dot}`}></span>
        <span className="text-sm text-gray-700 dark:text-gray-300">{children}</span>
      </span>
    );
  }

  return (
    <span 
      className={`
        inline-flex items-center gap-1.5 font-medium
        ${bgStyle}
        ${sizes[size]}
        ${roundedStyles[rounded]}
        ${className}
      `}
    >
      {children}
      {removable && (
        <button
          onClick={onRemove}
          className="ml-1 hover:bg-black/10 rounded-full p-0.5 transition-colors"
        >
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      )}
    </span>
  );
};

export default Badge;