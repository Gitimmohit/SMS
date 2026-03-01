import React, { useState } from 'react';
import { CurrencyDollarIcon, PlusIcon, PencilIcon, TrashIcon } from '@heroicons/react/24/outline';
import Table from '../../components/common/Table';
import Button from '../../components/common/Button';
import StatusBadge from '../../components/common/StatusBadge';
import SearchBar from '../../components/common/SearchBar';
import Modal from '../../components/common/Modal';
import Input from '../../components/common/Input';

const FeesPage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const fees = [
    { 
      id: 1, 
      studentName: 'John Doe', 
      class: '10A',
      rollNo: '101',
      feeType: 'Tuition Fee',
      amount: '$500',
      dueDate: '2024-03-10',
      paidDate: '2024-03-05',
      status: 'paid'
    },
    { 
      id: 2, 
      studentName: 'Alice Smith', 
      class: '11B',
      rollNo: '201',
      feeType: 'Tuition Fee',
      amount: '$600',
      dueDate: '2024-03-10',
      paidDate: '-',
      status: 'unpaid'
    },
    { 
      id: 3, 
      studentName: 'Bob Wilson', 
      class: '10A',
      rollNo: '102',
      feeType: 'Library Fee',
      amount: '$100',
      dueDate: '2024-03-15',
      paidDate: '2024-03-12',
      status: 'paid'
    },
    { 
      id: 4, 
      studentName: 'Emma Davis', 
      class: '9C',
      rollNo: '301',
      feeType: 'Sports Fee',
      amount: '$200',
      dueDate: '2024-03-20',
      paidDate: '-',
      status: 'pending'
    },
    { 
      id: 5, 
      studentName: 'Charlie Brown', 
      class: '12A',
      rollNo: '401',
      feeType: 'Tuition Fee',
      amount: '$700',
      dueDate: '2024-03-10',
      paidDate: '2024-03-08',
      status: 'paid'
    },
    { 
      id: 6, 
      studentName: 'Sophia Lee', 
      class: '10A',
      rollNo: '103',
      feeType: 'Tuition Fee',
      amount: '$500',
      dueDate: '2024-03-10',
      paidDate: '-',
      status: 'unpaid'
    },
  ];

  const columns = [
    { key: 'studentName', title: 'Student Name' },
    { key: 'class', title: 'Class' },
    { key: 'rollNo', title: 'Roll No' },
    { key: 'feeType', title: 'Fee Type' },
    { key: 'amount', title: 'Amount' },
    { key: 'dueDate', title: 'Due Date' },
    { key: 'paidDate', title: 'Paid Date' },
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

  // Calculate totals
  const totalCollected = fees.filter(f => f.status === 'paid').reduce((sum, f) => sum + parseInt(f.amount.replace('$', '')), 0);
  const totalPending = fees.filter(f => f.status === 'unpaid').reduce((sum, f) => sum + parseInt(f.amount.replace('$', '')), 0);
  const totalPartial = fees.filter(f => f.status === 'pending').reduce((sum, f) => sum + parseInt(f.amount.replace('$', '')), 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Fees Management
          </h1>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            Finance / Fee Collection
          </p>
        </div>
        <Button onClick={() => setIsModalOpen(true)}>
          <CurrencyDollarIcon className="w-4 h-4 mr-2" />
          Collect Fee
        </Button>
      </div>

      {/* Summary Cards - Dosix Style */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700">
          <p className="text-sm text-gray-600 dark:text-gray-400">Total Collected</p>
          <p className="text-2xl font-bold text-green-600 mt-2">${totalCollected}</p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700">
          <p className="text-sm text-gray-600 dark:text-gray-400">Pending</p>
          <p className="text-2xl font-bold text-orange-600 mt-2">${totalPending}</p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700">
          <p className="text-sm text-gray-600 dark:text-gray-400">Partial</p>
          <p className="text-2xl font-bold text-blue-600 mt-2">${totalPartial}</p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700">
          <p className="text-sm text-gray-600 dark:text-gray-400">Total Records</p>
          <p className="text-2xl font-bold text-gray-900 dark:text-white mt-2">{fees.length}</p>
        </div>
      </div>

      {/* Search */}
      <div className="max-w-md">
        <SearchBar 
          placeholder="Search by student name, class, roll no..."
          value={searchTerm}
          onChange={setSearchTerm}
        />
      </div>

      {/* Fees Table */}
      <Table columns={columns} data={fees} actions={actions} />

      {/* Collect Fee Modal */}
      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)}
        title="Collect Fee"
        size="lg"
      >
        <form className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Input label="Student Name" required />
            <Input label="Class" required />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Input label="Roll No" required />
            <Input label="Fee Type" required />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Input label="Amount" type="number" required />
            <Input label="Due Date" type="date" required />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Input label="Paid Date" type="date" />
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Status
              </label>
              <select className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800">
                <option value="paid">Paid</option>
                <option value="unpaid">Unpaid</option>
                <option value="pending">Pending</option>
              </select>
            </div>
          </div>
          <div className="flex gap-3 pt-4">
            <Button type="submit">Save Payment</Button>
            <Button variant="secondary" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default FeesPage;