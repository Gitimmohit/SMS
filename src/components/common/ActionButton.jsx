import React from 'react';
import { PencilIcon, TrashIcon, PlusIcon, EyeIcon } from '@heroicons/react/24/outline';

const ActionButton = ({ type = 'edit', onClick, size = 'md' }) => {
  const icons = {
    edit: PencilIcon,
    delete: TrashIcon,
    add: PlusIcon,
    view: EyeIcon,
  };

  const colors = {
    edit: 'text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20',
    delete: 'text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20',
    add: 'text-green-600 hover:bg-green-50 dark:hover:bg-green-900/20',
    view: 'text-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700',
  };

  const sizes = {
    sm: 'p-1',
    md: 'p-2',
    lg: 'p-3',
  };

  const Icon = icons[type];

  return (
    <button
      onClick={onClick}
      className={`${sizes[size]} rounded-lg transition-colors ${colors[type]}`}
    >
      <Icon className="w-4 h-4" />
    </button>
  );
};

export default ActionButton;