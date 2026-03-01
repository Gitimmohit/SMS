import React, { useState } from 'react';
import { PlusIcon, PencilIcon, TrashIcon } from '@heroicons/react/24/outline';
import Table from '../../components/common/Table';
import Button from '../../components/common/Button';
import StatusBadge from '../../components/common/StatusBadge';
import SearchBar from '../../components/common/SearchBar';
import Modal from '../../components/common/Modal';
import Input from '../../components/common/Input';

const ClassesPage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const classes = [
    { 
      id: 1, 
      name: 'Grade 10A', 
      classTeacher: 'Dr. Sarah Johnson',
      strength: 35,
      subjects: 'Mathematics, Physics, Chemistry, English',
      roomNo: '101',
      status: 'active'
    },
    { 
      id: 2, 
      name: 'Grade 11B', 
      classTeacher: 'Prof. Michael Chen',
      strength: 32,
      subjects: 'Physics, Chemistry, Mathematics, Biology',
      roomNo: '102',
      status: 'active'
    },
    { 
      id: 3, 
      name: 'Grade 9C', 
      classTeacher: 'Ms. Emily Brown',
      strength: 30,
      subjects: 'English, Mathematics, Science, Social Studies',
      roomNo: '103',
      status: 'active'
    },
    { 
      id: 4, 
      name: 'Grade 12A', 
      classTeacher: 'Dr. Robert Wilson',
      strength: 28,
      subjects: 'Chemistry, Physics, Mathematics, Biology',
      roomNo: '201',
      status: 'pending'
    },
    { 
      id: 5, 
      name: 'Grade 8B', 
      classTeacher: 'Prof. Lisa Anderson',
      strength: 33,
      subjects: 'English, Mathematics, Science, History',
      roomNo: '104',
      status: 'active'
    },
  ];

  const columns = [
    { key: 'name', title: 'Class' },
    { key: 'classTeacher', title: 'Class Teacher' },
    { key: 'strength', title: 'Students' },
    { key: 'subjects', title: 'Subjects' },
    { key: 'roomNo', title: 'Room No' },
    { 
      key: 'status', 
      title: 'Status',
      render: (status) => <StatusBadge status={status} />
    },
  ];

  const actions = [
    {
      icon: <PencilIcon className="w-4 h-4" />,
      onClick: (row) => console.log('Edit', row),
      label: 'Edit'
    },
    {
      icon: <TrashIcon className="w-4 h-4 text-red-600" />,
      onClick: (row) => console.log('Delete', row),
      label: 'Delete'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Classes
          </h1>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            Academic / Classes Management
          </p>
        </div>
        <Button onClick={() => setIsModalOpen(true)}>
          <PlusIcon className="w-4 h-4 mr-2" />
          Add Class
        </Button>
      </div>

      {/* Search */}
      <div className="max-w-md">
        <SearchBar 
          placeholder="Search classes..."
          value={searchTerm}
          onChange={setSearchTerm}
        />
      </div>

      {/* Classes Table */}
      <Table columns={columns} data={classes} actions={actions} />

      {/* Add Class Modal */}
      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)}
        title="Add New Class"
      >
        <form className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Input label="Class Name" required placeholder="e.g., Grade 10A" />
            <Input label="Section" required placeholder="e.g., A" />
          </div>
          <Input label="Class Teacher" required />
          <div className="grid grid-cols-2 gap-4">
            <Input label="Strength" type="number" required />
            <Input label="Room No" required />
          </div>
          <Input label="Subjects (comma separated)" required />
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Status
            </label>
            <select className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800">
              <option value="active">Active</option>
              <option value="pending">Pending</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>
          <div className="flex gap-3 pt-4">
            <Button type="submit">Save Class</Button>
            <Button variant="secondary" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default ClassesPage;