import React, { useState } from 'react';
import { PlusIcon, PencilIcon, TrashIcon } from '@heroicons/react/24/outline';
import Table from '../../components/common/Table';
import Button from '../../components/common/Button';
import StatusBadge from '../../components/common/StatusBadge';
import SearchBar from '../../components/common/SearchBar';
import FilterBar from '../../components/common/FilterBar';
import Modal from '../../components/common/Modal';
import Input from '../../components/common/Input';

const StudentsPage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedClass, setSelectedClass] = useState('all');

  const students = [
    { 
      id: 1, 
      name: 'John Doe', 
      class: '10A',
      rollNo: '101',
      fatherName: 'Robert Doe',
      motherName: 'Jane Doe',
      email: 'john.d@student.com',
      phone: '+1 234 567 893',
      address: '123 Main St, City',
      status: 'active',
      feeStatus: 'paid'
    },
    { 
      id: 2, 
      name: 'Alice Smith', 
      class: '11B',
      rollNo: '201',
      fatherName: 'David Smith',
      motherName: 'Mary Smith',
      email: 'alice.s@student.com',
      phone: '+1 234 567 894',
      address: '456 Oak Ave, City',
      status: 'active',
      feeStatus: 'pending'
    },
    { 
      id: 3, 
      name: 'Bob Wilson', 
      class: '10A',
      rollNo: '102',
      fatherName: 'James Wilson',
      motherName: 'Sarah Wilson',
      email: 'bob.w@student.com',
      phone: '+1 234 567 895',
      address: '789 Pine St, City',
      status: 'pending',
      feeStatus: 'unpaid'
    },
    { 
      id: 4, 
      name: 'Emma Davis', 
      class: '9C',
      rollNo: '301',
      fatherName: 'Michael Davis',
      motherName: 'Patricia Davis',
      email: 'emma.d@student.com',
      phone: '+1 234 567 896',
      address: '321 Elm St, City',
      status: 'active',
      feeStatus: 'paid'
    },
    { 
      id: 5, 
      name: 'Charlie Brown', 
      class: '12A',
      rollNo: '401',
      fatherName: 'Richard Brown',
      motherName: 'Susan Brown',
      email: 'charlie.b@student.com',
      phone: '+1 234 567 897',
      address: '654 Maple Ave, City',
      status: 'inactive',
      feeStatus: 'paid'
    },
  ];

  const columns = [
    { key: 'name', title: 'Student Name' },
    { key: 'class', title: 'Class' },
    { key: 'rollNo', title: 'Roll No' },
    { key: 'fatherName', title: 'Father\'s Name' },
    { key: 'email', title: 'Email' },
    { key: 'phone', title: 'Contact' },
    { 
      key: 'status', 
      title: 'Status',
      render: (status) => <StatusBadge status={status} />
    },
    { 
      key: 'feeStatus', 
      title: 'Fee Status',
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

  const classes = ['All', '9A', '9B', '9C', '10A', '10B', '11A', '11B', '12A', '12B'];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Students
          </h1>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            Academic / Students List
          </p>
        </div>
        <Button onClick={() => setIsModalOpen(true)}>
          <PlusIcon className="w-4 h-4 mr-2" />
          Add Student
        </Button>
      </div>

      {/* Summary Cards - Dosix Style */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-gray-800 p-4 rounded-xl border border-gray-200 dark:border-gray-700">
          <p className="text-sm text-gray-600 dark:text-gray-400">Total Students</p>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">567</p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-4 rounded-xl border border-gray-200 dark:border-gray-700">
          <p className="text-sm text-gray-600 dark:text-gray-400">Active</p>
          <p className="text-2xl font-bold text-green-600">523</p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-4 rounded-xl border border-gray-200 dark:border-gray-700">
          <p className="text-sm text-gray-600 dark:text-gray-400">Pending</p>
          <p className="text-2xl font-bold text-orange-600">32</p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-4 rounded-xl border border-gray-200 dark:border-gray-700">
          <p className="text-sm text-gray-600 dark:text-gray-400">Inactive</p>
          <p className="text-2xl font-bold text-red-600">12</p>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <SearchBar 
            placeholder="Search students by name, email, roll no..."
            value={searchTerm}
            onChange={setSearchTerm}
          />
        </div>
        <FilterBar 
          options={classes}
          value={selectedClass}
          onChange={setSelectedClass}
          placeholder="Class"
        />
      </div>

      {/* Students Table */}
      <Table columns={columns} data={students} actions={actions} />

      {/* Add Student Modal */}
      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)}
        title="Add New Student"
        size="lg"
      >
        <form className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Input label="Full Name" required />
            <Input label="Email" type="email" required />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Input label="Phone" required />
            <Input label="Class" required />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Input label="Roll No" required />
            <Input label="Father's Name" required />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Input label="Mother's Name" required />
            <Input label="Address" required />
          </div>
          <div className="grid grid-cols-2 gap-4">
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
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Fee Status
              </label>
              <select className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800">
                <option value="paid">Paid</option>
                <option value="pending">Pending</option>
                <option value="unpaid">Unpaid</option>
              </select>
            </div>
          </div>
          <div className="flex gap-3 pt-4">
            <Button type="submit">Save Student</Button>
            <Button variant="secondary" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default StudentsPage;