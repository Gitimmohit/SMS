import React, { useState } from 'react';
import { PlusIcon, PencilIcon, TrashIcon } from '@heroicons/react/24/outline';
import Button from '../../components/common/Button';
import ProfileCard from '../../components/common/ProfileCard';
import SearchBar from '../../components/common/SearchBar';
import FilterBar from '../../components/common/FilterBar';
import Modal from '../../components/common/Modal';
import Input from '../../components/common/Input';

const StaffPage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('all');

  const staff = [
    {
      id: 1,
      name: 'Robert Young',
      role: 'Admin & Manager',
      department: 'Administration',
      description: 'Operates and maintains custodial functions. Ensures security and emergency preparedness procedures are implemented properly.',
      phone: '03774 13 83 20',
      email: 'robert@school.com',
      avatar: 'https://ui-avatars.com/api/?name=Robert+Young&background=0ea5e9&color=fff'
    },
    {
      id: 2,
      name: 'Emily Dickinson',
      role: 'Receptionist',
      department: 'Front Office',
      description: 'Friendly person with five years of experience working as a receptionist, handling phone calls and messages.',
      phone: '04353 89 15 30',
      email: 'emily@school.com',
      avatar: 'https://ui-avatars.com/api/?name=Emily+Dickinson&background=10b981&color=fff'
    },
    {
      id: 3,
      name: 'Dr. Nicholas Ryan',
      role: 'Cardiologist',
      department: 'Cardiology',
      description: 'Cardiologists provide the continuing care of patients with cardiovascular disease, performing basic studies.',
      phone: '08664 33 67 46',
      email: 'nicholas@school.com',
      avatar: 'https://ui-avatars.com/api/?name=Nicholas+Ryan&background=8b5cf6&color=fff'
    },
    {
      id: 4,
      name: 'Dr. Matthew Shepherd',
      role: 'Dermatologist',
      department: 'Dermatology',
      description: 'Dermatology focuses on health issues affecting the skin, hair, nails, and mucous membranes.',
      phone: '040 15 45 80',
      email: 'mshepherd@school.com',
      avatar: 'https://ui-avatars.com/api/?name=Matthew+Shepherd&background=ec4899&color=fff'
    },
    {
      id: 5,
      name: 'Dr. Georgina Webster',
      role: 'Gynecologist',
      department: 'Gynecology',
      description: 'Specializes in the mother and fetus during pregnancy, childbirth and the immediate postpartum period.',
      phone: '02685 18 90 83',
      email: 'georgina@school.com',
      avatar: 'https://ui-avatars.com/api/?name=Georgina+Webster&background=f59e0b&color=fff'
    },
    {
      id: 6,
      name: 'Dr. Kiera Barnett',
      role: 'Orthopedics',
      department: 'Orthopedics',
      description: 'Orthopaedics focuses on injuries and diseases of the musculoskeletal system.',
      phone: '06806 40 88 18',
      email: 'drkiera@school.com',
      avatar: 'https://ui-avatars.com/api/?name=Kiera+Barnett&background=ef4444&color=fff'
    },
  ];

  const departments = ['All', 'Administration', 'Front Office', 'Cardiology', 'Dermatology', 'Gynecology', 'Orthopedics'];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Staff List
          </h1>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            Administration / Staff Management
          </p>
        </div>
        <Button onClick={() => setIsModalOpen(true)}>
          <PlusIcon className="w-4 h-4 mr-2" />
          Add Staff
        </Button>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <SearchBar 
            placeholder="Search staff by name, email, role..."
            value={searchTerm}
            onChange={setSearchTerm}
          />
        </div>
        <FilterBar 
          options={departments}
          value={selectedDepartment}
          onChange={setSelectedDepartment}
          placeholder="Department"
        />
      </div>

      {/* Staff Cards Grid - Exactly like Dosix */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {staff.map((member) => (
          <ProfileCard key={member.id} data={member} />
        ))}
      </div>

      {/* Add Staff Modal */}
      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)}
        title="Add New Staff"
        size="lg"
      >
        <form className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Input label="Full Name" required />
            <Input label="Role" required />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Input label="Department" required />
            <Input label="Email" type="email" required />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Input label="Phone" required />
            <Input label="Avatar URL" />
          </div>
          <Input label="Description" textarea rows={3} required />
          <div className="flex gap-3 pt-4">
            <Button type="submit">Save Staff</Button>
            <Button variant="secondary" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default StaffPage;