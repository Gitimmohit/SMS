import React, { useState } from 'react';
import { PlusIcon, PencilIcon, TrashIcon } from '@heroicons/react/24/outline';
import Table from '../../components/common/Table';
import Button from '../../components/common/Button';
import StatusBadge from '../../components/common/StatusBadge';
import SearchBar from '../../components/common/SearchBar';
import Modal from '../../components/common/Modal';
import Input from '../../components/common/Input';

const DepartmentsPage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const departments = [
    { id: 1, name: 'Mathematics', head: 'Dr. Sarah Johnson', teachers: 8, students: 120, status: 'active' },
    { id: 2, name: 'Physics', head: 'Prof. Michael Chen', teachers: 6, students: 95, status: 'active' },
    { id: 3, name: 'Chemistry', head: 'Dr. Robert Wilson', teachers: 5, students: 88, status: 'active' },
    { id: 4, name: 'Biology', head: 'Prof. Lisa Anderson', teachers: 4, students: 76, status: 'active' },
    { id: 5, name: 'English', head: 'Ms. Emily Brown', teachers: 7, students: 110, status: 'pending' },
    { id: 6, name: 'History', head: 'Dr. James Taylor', teachers: 3, students: 65, status: 'active' },
    { id: 7, name: 'Computer Science', head: 'Prof. David Miller', teachers: 4, students: 70, status: 'inactive' },
  ];

  const columns = [
    { key: 'name', title: 'Department' },
    { key: 'head', title: 'Department Head' },
    { key: 'teachers', title: 'Teachers' },
    { key: 'students', title: 'Students' },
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
            Departments
          </h1>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            Administration / Department Management
          </p>
        </div>
        <Button onClick={() => setIsModalOpen(true)}>
          <PlusIcon className="w-4 h-4 mr-2" />
          Add Department
        </Button>
      </div>

      {/* Search */}
      <div className="max-w-md">
        <SearchBar 
          placeholder="Search departments..."
          value={searchTerm}
          onChange={setSearchTerm}
        />
      </div>

      {/* Departments Table */}
      <Table columns={columns} data={departments} actions={actions} />

      {/* Add Department Modal */}
      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)}
        title="Add New Department"
      >
        <form className="space-y-4">
          <Input label="Department Name" required />
          <Input label="Department Head" required />
          <div className="grid grid-cols-2 gap-4">
            <Input label="Number of Teachers" type="number" required />
            <Input label="Number of Students" type="number" required />
          </div>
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
            <Button type="submit">Save Department</Button>
            <Button variant="secondary" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default DepartmentsPage;