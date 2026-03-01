import React from 'react';
import { EnvelopeIcon, PhoneIcon } from '@heroicons/react/24/outline';

const ProfileCard = ({ data }) => {
  const { name, role, department, description, phone, email, avatar } = data;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 hover:shadow-lg transition-shadow">
      <div className="flex items-start gap-4">
        <img 
          src={avatar}
          alt={name}
          className="w-16 h-16 rounded-full object-cover border-2 border-primary-100"
        />
        <div className="flex-1">
          <h3 className="font-semibold text-lg text-gray-900 dark:text-white">
            {name}
          </h3>
          <p className="text-sm text-primary-600 dark:text-primary-400 mb-1">{role}</p>
          <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">{department}</p>
          <p className="text-sm text-gray-600 dark:text-gray-300 mb-3 line-clamp-2">
            {description}
          </p>
          <div className="space-y-1 text-sm">
            <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
              <PhoneIcon className="w-4 h-4" />
              <span>{phone}</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
              <EnvelopeIcon className="w-4 h-4" />
              <span className="truncate">{email}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileCard;