import React, { useState } from 'react';
import { 
  UserCircleIcon,
  EnvelopeIcon,
  PhoneIcon,
  MapPinIcon,
  CalendarIcon,
  PencilIcon
} from '@heroicons/react/24/outline';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import Card from '../../components/common/Card';

const ProfilePage = () => {
  const [isEditing, setIsEditing] = useState(false);

  const user = {
    name: 'Admin User',
    email: 'admin@school.com',
    phone: '+1 234 567 890',
    role: 'System Administrator',
    department: 'Administration',
    joinDate: 'January 15, 2023',
    location: 'New York, USA',
    avatar: 'https://ui-avatars.com/api/?name=Admin+User&background=0ea5e9&color=fff&size=128',
    bio: 'Experienced system administrator with 5+ years in educational technology. Passionate about improving school management through technology.'
  };

  const activityLog = [
    { id: 1, action: 'Updated school settings', time: '2 hours ago' },
    { id: 2, action: 'Added new teacher: Dr. Sarah Johnson', time: '5 hours ago' },
    { id: 3, action: 'Generated fee report for March', time: '1 day ago' },
    { id: 4, action: 'Modified class schedule for Grade 10', time: '2 days ago' },
    { id: 5, action: 'Updated profile information', time: '3 days ago' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Profile
        </h1>
        <Button onClick={() => setIsEditing(!isEditing)}>
          <PencilIcon className="w-4 h-4 mr-2" />
          {isEditing ? 'Cancel' : 'Edit Profile'}
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Card */}
        <div className="lg:col-span-1">
          <Card>
            <Card.Body>
              <div className="text-center">
                <img 
                  src={user.avatar}
                  alt={user.name}
                  className="w-32 h-32 rounded-full mx-auto border-4 border-primary-100"
                />
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-4">
                  {user.name}
                </h2>
                <p className="text-primary-600 font-medium">{user.role}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                  {user.department}
                </p>
              </div>

              <div className="mt-6 space-y-3">
                <div className="flex items-center gap-3 text-sm">
                  <EnvelopeIcon className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-600 dark:text-gray-300">{user.email}</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <PhoneIcon className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-600 dark:text-gray-300">{user.phone}</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <MapPinIcon className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-600 dark:text-gray-300">{user.location}</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <CalendarIcon className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-600 dark:text-gray-300">Joined {user.joinDate}</span>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Bio</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">{user.bio}</p>
              </div>
            </Card.Body>
          </Card>
        </div>

        {/* Edit Form / Activity Log */}
        <div className="lg:col-span-2">
          {isEditing ? (
            <Card>
              <Card.Header>Edit Profile</Card.Header>
              <Card.Body>
                <form className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <Input label="Full Name" defaultValue={user.name} />
                    <Input label="Email" type="email" defaultValue={user.email} />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <Input label="Phone" defaultValue={user.phone} />
                    <Input label="Role" defaultValue={user.role} />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <Input label="Department" defaultValue={user.department} />
                    <Input label="Location" defaultValue={user.location} />
                  </div>
                  <Input label="Bio" textarea rows={4} defaultValue={user.bio} />
                  <div className="flex gap-3 pt-4">
                    <Button type="submit">Save Changes</Button>
                    <Button variant="secondary" onClick={() => setIsEditing(false)}>
                      Cancel
                    </Button>
                  </div>
                </form>
              </Card.Body>
            </Card>
          ) : (
            <Card>
              <Card.Header>Recent Activity</Card.Header>
              <Card.Body>
                <div className="space-y-4">
                  {activityLog.map((activity) => (
                    <div key={activity.id} className="flex items-start gap-3 pb-3 border-b border-gray-100 dark:border-gray-700 last:border-0">
                      <div className="w-2 h-2 mt-2 bg-primary-500 rounded-full"></div>
                      <div className="flex-1">
                        <p className="text-sm text-gray-900 dark:text-white">{activity.action}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{activity.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </Card.Body>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;