import React, { useState } from 'react';
import { PlusIcon, PencilIcon, TrashIcon } from '@heroicons/react/24/outline';
import Table from '../../components/common/Table';
import Button from '../../components/common/Button';
import StatusBadge from '../../components/common/StatusBadge';
import SearchBar from '../../components/common/SearchBar';
import FilterBar from '../../components/common/FilterBar';
import Modal from '../../components/common/Modal';
import Input from '../../components/common/Input';

const TeachersPage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('all');

  // Mock data - Staff List jaisa
  const teachers = [
    { 
      id: 1, 
      name: 'Dr. Sarah Johnson', 
      department: 'Mathematics',
      qualification: 'Ph.D. in Mathematics',
      email: 'sarah.j@school.com',
      phone: '+1 234 567 890',
      experience: '10 years',
      classes: '10A, 11B',
      status: 'active'
    },
    { 
      id: 2, 
      name: 'Prof. Michael Chen', 
      department: 'Physics',
      qualification: 'M.Sc. Physics',
      email: 'michael.c@school.com',
      phone: '+1 234 567 891',
      experience: '8 years',
      classes: '11B, 12A',
      status: 'active'
    },
    { 
      id: 3, 
      name: 'Ms. Emily Brown', 
      department: 'English',
      qualification: 'M.A. English',
      email: 'emily.b@school.com',
      phone: '+1 234 567 892',
      experience: '5 years',
      classes: '9C, 10B',
      status: 'pending'
    },
    { 
      id: 4, 
      name: 'Dr. Robert Wilson', 
      department: 'Chemistry',
      qualification: 'Ph.D. Chemistry',
      email: 'robert.w@school.com',
      phone: '+1 234 567 893',
      experience: '12 years',
      classes: '11A, 12B',
      status: 'active'
    },
    { 
      id: 5, 
      name: 'Prof. Lisa Anderson', 
      department: 'Biology',
      qualification: 'M.Sc. Biology',
      email: 'lisa.a@school.com',
      phone: '+1 234 567 894',
      experience: '6 years',
      classes: '10B, 11A',
      status: 'inactive'
    },
  ];

  const columns = [
    { key: 'name', title: 'Teacher Name' },
    { key: 'department', title: 'Department' },
    { key: 'qualification', title: 'Qualification' },
    { key: 'email', title: 'Email' },
    { key: 'phone', title: 'Contact' },
    { 
      key: 'classes', 
      title: 'Classes',
      render: (classes) => <span className="text-sm">{classes}</span>
    },
    { 
      key: 'experience', 
      title: 'Experience',
      render: (exp) => <span className="text-sm">{exp}</span>
    },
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

  const departments = ['All', 'Mathematics', 'Physics', 'Chemistry', 'Biology', 'English'];

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
      {/* Header Section - Responsive */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
            Teachers
          </h1>
          <nav className="flex mt-1 text-sm text-gray-600 dark:text-gray-400">
            <span>Academic</span>
            <span className="mx-2">/</span>
            <span className="text-primary-600 dark:text-primary-400">Teachers List</span>
          </nav>
        </div>
        <Button 
          onClick={() => setIsModalOpen(true)}
          className="w-full sm:w-auto"
        >
          <PlusIcon className="w-4 h-4 mr-2" />
          Add Teacher
        </Button>
      </div>

      {/* Search and Filters - Fixed Responsive */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1 w-full">
          <SearchBar 
            placeholder="Search teachers by name, email, department..."
            value={searchTerm}
            onChange={setSearchTerm}
            className="w-full"
          />
        </div>
        <div className="w-full sm:w-64">
          <FilterBar 
            options={departments}
            value={selectedDepartment}
            onChange={setSelectedDepartment}
            placeholder="All Departments"
          />
        </div>
      </div>

      {/* Table Section - Horizontal Scroll on Mobile */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider whitespace-nowrap">
                  Teacher Name
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider whitespace-nowrap">
                  Department
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider whitespace-nowrap">
                  Qualification
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider whitespace-nowrap">
                  Email
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider whitespace-nowrap">
                  Contact
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider whitespace-nowrap">
                  Classes
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider whitespace-nowrap">
                  Experience
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider whitespace-nowrap">
                  Status
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider whitespace-nowrap">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
              {teachers.map((teacher) => (
                <tr key={teacher.id} className="hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">
                    {teacher.name}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-300">
                    {teacher.department}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-300">
                    {teacher.qualification}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-300">
                    {teacher.email}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-300">
                    {teacher.phone}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-300">
                    {teacher.classes}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-300">
                    {teacher.experience}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <StatusBadge status={teacher.status} />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-300">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => console.log('Edit', teacher)}
                        className="p-1 hover:bg-gray-100 dark:hover:bg-gray-600 rounded transition-colors"
                        title="Edit"
                      >
                        <PencilIcon className="w-4 h-4 text-blue-600" />
                      </button>
                      <button
                        onClick={() => console.log('Delete', teacher)}
                        className="p-1 hover:bg-gray-100 dark:hover:bg-gray-600 rounded transition-colors"
                        title="Delete"
                      >
                        <TrashIcon className="w-4 h-4 text-red-600" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {/* Empty State */}
        {teachers.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 dark:text-gray-400">No teachers found</p>
          </div>
        )}
      </div>

      {/* Pagination - Optional */}
      <div className="flex items-center justify-between border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-4 py-3 sm:px-6 rounded-lg">
        <div className="flex flex-1 justify-between sm:hidden">
          <button className="relative inline-flex items-center rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700">
            Previous
          </button>
          <button className="relative ml-3 inline-flex items-center rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700">
            Next
          </button>
        </div>
        <div className="hidden sm:flex sm:flex-1 sm:items-center sm:justify-between">
          <div>
            <p className="text-sm text-gray-700 dark:text-gray-300">
              Showing <span className="font-medium">1</span> to <span className="font-medium">5</span> of{' '}
              <span className="font-medium">{teachers.length}</span> results
            </p>
          </div>
          <div>
            <nav className="isolate inline-flex -space-x-px rounded-md shadow-sm" aria-label="Pagination">
              <button className="relative inline-flex items-center rounded-l-md px-2 py-2 text-gray-400 ring-1 ring-inset ring-gray-300 dark:ring-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700">
                <span className="sr-only">Previous</span>
                <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                  <path fillRule="evenodd" d="M12.79 5.23a.75.75 0 01-.02 1.06L8.832 10l3.938 3.71a.75.75 0 11-1.04 1.08l-4.5-4.25a.75.75 0 010-1.08l4.5-4.25a.75.75 0 011.06.02z" clipRule="evenodd" />
                </svg>
              </button>
              <button className="relative inline-flex items-center px-4 py-2 text-sm font-semibold text-gray-900 dark:text-white ring-1 ring-inset ring-gray-300 dark:ring-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700">
                1
              </button>
              <button className="relative inline-flex items-center rounded-r-md px-2 py-2 text-gray-400 ring-1 ring-inset ring-gray-300 dark:ring-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700">
                <span className="sr-only">Next</span>
                <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                  <path fillRule="evenodd" d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z" clipRule="evenodd" />
                </svg>
              </button>
            </nav>
          </div>
        </div>
      </div>

      {/* Add Teacher Modal */}
      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)}
        title="Add New Teacher"
        size="lg"
      >
        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input label="Full Name" required />
            <Input label="Email" type="email" required />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input label="Phone" required />
            <Input label="Department" required />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input label="Qualification" required />
            <Input label="Experience" required placeholder="e.g., 5 years" />
          </div>
          <Input label="Classes (comma separated)" placeholder="e.g., 10A, 11B" />
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Status
            </label>
            <select className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-primary-500">
              <option value="active">Active</option>
              <option value="pending">Pending</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 pt-4">
            <Button type="submit" className="w-full sm:w-auto">Save Teacher</Button>
            <Button variant="secondary" onClick={() => setIsModalOpen(false)} className="w-full sm:w-auto">
              Cancel
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default TeachersPage;