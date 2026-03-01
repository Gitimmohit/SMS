import React, { useState } from 'react';
import { PlusIcon, PencilIcon, TrashIcon } from '@heroicons/react/24/outline';
import Table from '../../components/common/Table';
import Button from '../../components/common/Button';
import StatusBadge from '../../components/common/StatusBadge';
import SearchBar from '../../components/common/SearchBar';
import Modal from '../../components/common/Modal';
import Input from '../../components/common/Input';

const ExamsPage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const exams = [
    { 
      id: 1, 
      name: 'Mid Term Examination', 
      class: '10A',
      subject: 'Mathematics',
      date: '2024-03-15',
      time: '10:00 AM',
      duration: '3 hours',
      totalMarks: 100,
      status: 'scheduled'
    },
    { 
      id: 2, 
      name: 'Final Examination', 
      class: '11B',
      subject: 'Physics',
      date: '2024-03-20',
      time: '09:00 AM',
      duration: '3 hours',
      totalMarks: 100,
      status: 'pending'
    },
    { 
      id: 3, 
      name: 'Weekly Test', 
      class: '9C',
      subject: 'English',
      date: '2024-03-10',
      time: '11:00 AM',
      duration: '1 hour',
      totalMarks: 25,
      status: 'completed'
    },
    { 
      id: 4, 
      name: 'Practical Exam', 
      class: '12A',
      subject: 'Chemistry',
      date: '2024-03-18',
      time: '02:00 PM',
      duration: '2 hours',
      totalMarks: 50,
      status: 'scheduled'
    },
    { 
      id: 5, 
      name: 'Quarterly Exam', 
      class: '8B',
      subject: 'Science',
      date: '2024-03-25',
      time: '10:00 AM',
      duration: '2 hours',
      totalMarks: 80,
      status: 'pending'
    },
  ];

  const columns = [
    { key: 'name', title: 'Exam Name' },
    { key: 'class', title: 'Class' },
    { key: 'subject', title: 'Subject' },
    { key: 'date', title: 'Date' },
    { key: 'time', title: 'Time' },
    { key: 'duration', title: 'Duration' },
    { key: 'totalMarks', title: 'Total Marks' },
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
            Exams
          </h1>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            Academic / Exam Schedule
          </p>
        </div>
        <Button onClick={() => setIsModalOpen(true)}>
          <PlusIcon className="w-4 h-4 mr-2" />
          Schedule Exam
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-gray-800 p-4 rounded-xl border border-gray-200 dark:border-gray-700">
          <p className="text-sm text-gray-600 dark:text-gray-400">Scheduled</p>
          <p className="text-2xl font-bold text-blue-600">3</p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-4 rounded-xl border border-gray-200 dark:border-gray-700">
          <p className="text-sm text-gray-600 dark:text-gray-400">Pending</p>
          <p className="text-2xl font-bold text-orange-600">2</p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-4 rounded-xl border border-gray-200 dark:border-gray-700">
          <p className="text-sm text-gray-600 dark:text-gray-400">Completed</p>
          <p className="text-2xl font-bold text-green-600">1</p>
        </div>
      </div>

      {/* Search */}
      <div className="max-w-md">
        <SearchBar 
          placeholder="Search exams..."
          value={searchTerm}
          onChange={setSearchTerm}
        />
      </div>

      {/* Exams Table */}
      <Table columns={columns} data={exams} actions={actions} />

      {/* Schedule Exam Modal */}
      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)}
        title="Schedule New Exam"
        size="lg"
      >
        <form className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Input label="Exam Name" required />
            <Input label="Class" required />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Input label="Subject" required />
            <Input label="Date" type="date" required />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Input label="Time" type="time" required />
            <Input label="Duration" required placeholder="e.g., 3 hours" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Input label="Total Marks" type="number" required />
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Status
              </label>
              <select className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800">
                <option value="scheduled">Scheduled</option>
                <option value="pending">Pending</option>
                <option value="completed">Completed</option>
              </select>
            </div>
          </div>
          <div className="flex gap-3 pt-4">
            <Button type="submit">Schedule Exam</Button>
            <Button variant="secondary" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default ExamsPage;