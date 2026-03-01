import React, { useState } from 'react';
import { DocumentDuplicateIcon, PlusIcon, PencilIcon, TrashIcon, PrinterIcon } from '@heroicons/react/24/outline';
import Table from '../../components/common/Table';
import Button from '../../components/common/Button';
import StatusBadge from '../../components/common/StatusBadge';
import SearchBar from '../../components/common/SearchBar';

const InvoicesPage = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const invoices = [
    { 
      id: 1, 
      invoiceNo: 'INV-2024-001',
      studentName: 'John Doe', 
      class: '10A',
      feeType: 'Tuition Fee',
      amount: '$500',
      issueDate: '2024-03-01',
      dueDate: '2024-03-10',
      status: 'paid'
    },
    { 
      id: 2, 
      invoiceNo: 'INV-2024-002',
      studentName: 'Alice Smith', 
      class: '11B',
      feeType: 'Tuition Fee',
      amount: '$600',
      issueDate: '2024-03-01',
      dueDate: '2024-03-10',
      status: 'unpaid'
    },
    { 
      id: 3, 
      invoiceNo: 'INV-2024-003',
      studentName: 'Bob Wilson', 
      class: '10A',
      feeType: 'Library Fee',
      amount: '$100',
      issueDate: '2024-03-05',
      dueDate: '2024-03-15',
      status: 'paid'
    },
    { 
      id: 4, 
      invoiceNo: 'INV-2024-004',
      studentName: 'Emma Davis', 
      class: '9C',
      feeType: 'Sports Fee',
      amount: '$200',
      issueDate: '2024-03-07',
      dueDate: '2024-03-20',
      status: 'pending'
    },
    { 
      id: 5, 
      invoiceNo: 'INV-2024-005',
      studentName: 'Charlie Brown', 
      class: '12A',
      feeType: 'Tuition Fee',
      amount: '$700',
      issueDate: '2024-03-01',
      dueDate: '2024-03-10',
      status: 'paid'
    },
  ];

  const columns = [
    { key: 'invoiceNo', title: 'Invoice No' },
    { key: 'studentName', title: 'Student' },
    { key: 'class', title: 'Class' },
    { key: 'feeType', title: 'Fee Type' },
    { key: 'amount', title: 'Amount' },
    { key: 'issueDate', title: 'Issue Date' },
    { key: 'dueDate', title: 'Due Date' },
    { 
      key: 'status', 
      title: 'Status',
      render: (status) => <StatusBadge status={status} />
    },
  ];

  const actions = [
    {
      icon: <PrinterIcon className="w-4 h-4" />,
      onClick: (row) => console.log('Print', row),
      label: 'Print'
    },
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
            Invoices
          </h1>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            Finance / Invoice Management
          </p>
        </div>
        <Button>
          <DocumentDuplicateIcon className="w-4 h-4 mr-2" />
          Generate Invoice
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-gray-800 p-4 rounded-xl border border-gray-200 dark:border-gray-700">
          <p className="text-sm text-gray-600 dark:text-gray-400">Total Invoices</p>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">5</p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-4 rounded-xl border border-gray-200 dark:border-gray-700">
          <p className="text-sm text-gray-600 dark:text-gray-400">Paid</p>
          <p className="text-2xl font-bold text-green-600">3</p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-4 rounded-xl border border-gray-200 dark:border-gray-700">
          <p className="text-sm text-gray-600 dark:text-gray-400">Pending/Unpaid</p>
          <p className="text-2xl font-bold text-orange-600">2</p>
        </div>
      </div>

      {/* Search */}
      <div className="max-w-md">
        <SearchBar 
          placeholder="Search by invoice no, student name..."
          value={searchTerm}
          onChange={setSearchTerm}
        />
      </div>

      {/* Invoices Table */}
      <Table columns={columns} data={invoices} actions={actions} />
    </div>
  );
};

export default InvoicesPage;