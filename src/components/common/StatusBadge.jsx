import React from 'react';

const statusStyles = {
  // General Status
  active: {
    light: 'bg-green-100 text-green-800',
    dark: 'dark:bg-green-900/30 dark:text-green-400',
    icon: '●'
  },
  inactive: {
    light: 'bg-gray-100 text-gray-800',
    dark: 'dark:bg-gray-700 dark:text-gray-400',
    icon: '○'
  },
  pending: {
    light: 'bg-yellow-100 text-yellow-800',
    dark: 'dark:bg-yellow-900/30 dark:text-yellow-400',
    icon: '◐'
  },
  
  // Attendance Status
  present: {
    light: 'bg-green-100 text-green-800',
    dark: 'dark:bg-green-900/30 dark:text-green-400',
    icon: '✓'
  },
  absent: {
    light: 'bg-red-100 text-red-800',
    dark: 'dark:bg-red-900/30 dark:text-red-400',
    icon: '✗'
  },
  late: {
    light: 'bg-orange-100 text-orange-800',
    dark: 'dark:bg-orange-900/30 dark:text-orange-400',
    icon: '⚠'
  },
  
  // Fee Status
  paid: {
    light: 'bg-green-100 text-green-800',
    dark: 'dark:bg-green-900/30 dark:text-green-400',
    icon: '💰'
  },
  unpaid: {
    light: 'bg-red-100 text-red-800',
    dark: 'dark:bg-red-900/30 dark:text-red-400',
    icon: '⏳'
  },
  partial: {
    light: 'bg-orange-100 text-orange-800',
    dark: 'dark:bg-orange-900/30 dark:text-orange-400',
    icon: '◑'
  },
  
  // Exam Status
  scheduled: {
    light: 'bg-blue-100 text-blue-800',
    dark: 'dark:bg-blue-900/30 dark:text-blue-400',
    icon: '📅'
  },
  completed: {
    light: 'bg-green-100 text-green-800',
    dark: 'dark:bg-green-900/30 dark:text-green-400',
    icon: '✅'
  },
  cancelled: {
    light: 'bg-red-100 text-red-800',
    dark: 'dark:bg-red-900/30 dark:text-red-400',
    icon: '❌'
  },
  
  // Dosix Status
  new: {
    light: 'bg-purple-100 text-purple-800',
    dark: 'dark:bg-purple-900/30 dark:text-purple-400',
    icon: '🆕'
  },
  confirmed: {
    light: 'bg-green-100 text-green-800',
    dark: 'dark:bg-green-900/30 dark:text-green-400',
    icon: '✓'
  },
  rejected: {
    light: 'bg-red-100 text-red-800',
    dark: 'dark:bg-red-900/30 dark:text-red-400',
    icon: '✗'
  },
  in_progress: {
    light: 'bg-blue-100 text-blue-800',
    dark: 'dark:bg-blue-900/30 dark:text-blue-400',
    icon: '⟳'
  },
  
  // Priority Levels
  high: {
    light: 'bg-red-100 text-red-800',
    dark: 'dark:bg-red-900/30 dark:text-red-400',
    icon: '🔴'
  },
  medium: {
    light: 'bg-yellow-100 text-yellow-800',
    dark: 'dark:bg-yellow-900/30 dark:text-yellow-400',
    icon: '🟡'
  },
  low: {
    light: 'bg-green-100 text-green-800',
    dark: 'dark:bg-green-900/30 dark:text-green-400',
    icon: '🟢'
  },
  
  // Approval Status
  approved: {
    light: 'bg-green-100 text-green-800',
    dark: 'dark:bg-green-900/30 dark:text-green-400',
    icon: '✓'
  },
  pending_approval: {
    light: 'bg-yellow-100 text-yellow-800',
    dark: 'dark:bg-yellow-900/30 dark:text-yellow-400',
    icon: '⏰'
  },
  rejected: {
    light: 'bg-red-100 text-red-800',
    dark: 'dark:bg-red-900/30 dark:text-red-400',
    icon: '✗'
  },
};

const StatusBadge = ({ 
  status, 
  children, 
  showIcon = true,
  size = 'md',
  rounded = 'full',
  className = '' 
}) => {
  const statusKey = status?.toLowerCase().replace(' ', '_') || '';
  const style = statusStyles[statusKey] || {
    light: 'bg-gray-100 text-gray-800',
    dark: 'dark:bg-gray-700 dark:text-gray-400',
    icon: '•'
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

  return (
    <span 
      className={`
        inline-flex items-center gap-1.5 font-medium
        ${style.light} ${style.dark}
        ${sizes[size]}
        ${roundedStyles[rounded]}
        ${className}
      `}
    >
      {showIcon && <span>{style.icon}</span>}
      <span>{children || status}</span>
    </span>
  );
};

export default StatusBadge;