import React, { useState } from 'react';
import { PlusIcon } from '@heroicons/react/24/outline';
import Button from '../components/common/Button';
import Modal from '../components/common/Modal';
import Table from '../components/common/Table';
import Input from '../components/common/Input';
import Badge from '../components/common/Badge';
import { PencilIcon, TrashIcon } from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';

// Mock data for fees
const mockFees = [
  {
    id: '1',
    studentId: '1',
    studentName: 'John Doe',
    class: '10A',
    feeType: 'Tuition Fee',
    amount: 500,
    dueDate: '2024-02-10',
    status: 'paid',
    paidDate: '2024-02-05',
  },
  {
    id: '2',
    studentId: '2',
    studentName: 'Alice Smith',
    class: '11B',
    feeType: 'Tuition Fee',
    amount: 600,
    dueDate: '2024-02-10',
    status: 'unpaid',
  },
  {
    id: '3',
    studentId: '3',
    studentName: 'Bob Wilson',
    class: '10A',
    feeType: 'Library Fee',
    amount: 100,
    dueDate: '2024-02-15',
    status: 'partial',
  },
];

const Fees = () => {
  const [fees, setFees] = useState(mockFees);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingFee, setEditingFee] = useState(null);
  const [formData, setFormData] = useState({
    studentId: '',
    studentName: '',
    class: '',
    feeType: '',
    amount: '',
    dueDate: '',
    status: 'unpaid',
  });

  const columns = [
    { key: 'studentName', title: 'Student Name' },
    { key: 'class', title: 'Class' },
    { key: 'feeType', title: 'Fee Type' },
    { 
      key: 'amount', 
      title: 'Amount',
      render: (amount) => `$${amount}`
    },
    { key: 'dueDate', title: 'Due Date' },
    { 
      key: 'status', 
      title: 'Status',
      render: (status) => <Badge status={status} />
    },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingFee) {
      setFees(fees.map(f => 
        f.id === editingFee.id ? { ...formData, id: f.id } : f
      ));
      toast.success('Fee record updated successfully!');
    } else {
      const newFee = {
        ...formData,
        id: Date.now().toString(),
      };
      setFees([...fees, newFee]);
      toast.success('Fee record added successfully!');
    }
    setIsModalOpen(false);
    setEditingFee(null);
    setFormData({
      studentId: '',
      studentName: '',
      class: '',
      feeType: '',
      amount: '',
      dueDate: '',
      status: 'unpaid',
    });
  };

  const handleEdit = (fee) => {
    setEditingFee(fee);
    setFormData(fee);
    setIsModalOpen(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this fee record?')) {
      setFees(fees.filter(f => f.id !== id));
      toast.success('Fee record deleted successfully!');
    }
  };

  const actions = [
    {
      icon: <PencilIcon className="w-4 h-4" />,
      onClick: handleEdit,
      label: 'Edit',
    },
    {
      icon: <TrashIcon className="w-4 h-4 text-red-600" />,
      onClick: (row) => handleDelete(row.id),
      label: 'Delete',
    },
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Fee Management
          </h1>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            Manage student fees, payments, and dues
          </p>
        </div>
        <Button onClick={() => setIsModalOpen(true)}>
          <PlusIcon className="w-4 h-4 mr-2" />
          Add Fee Record
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
          <p className="text-sm text-gray-600 dark:text-gray-400">Total Collected</p>
          <p className="text-2xl font-bold text-green-600 mt-2">
            ${fees.filter(f => f.status === 'paid').reduce((sum, f) => sum + f.amount, 0)}
          </p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
          <p className="text-sm text-gray-600 dark:text-gray-400">Pending Amount</p>
          <p className="text-2xl font-bold text-red-600 mt-2">
            ${fees.filter(f => f.status === 'unpaid').reduce((sum, f) => sum + f.amount, 0)}
          </p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
          <p className="text-sm text-gray-600 dark:text-gray-400">Total Records</p>
          <p className="text-2xl font-bold text-blue-600 mt-2">{fees.length}</p>
        </div>
      </div>

      <Table
        columns={columns}
        data={fees}
        actions={actions}
      />

      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingFee(null);
        }}
        title={editingFee ? 'Edit Fee Record' : 'Add New Fee Record'}
        size="lg"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Student Name"
              name="studentName"
              value={formData.studentName}
              onChange={handleChange}
              required
            />
            <Input
              label="Class"
              name="class"
              value={formData.class}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Fee Type"
              name="feeType"
              value={formData.feeType}
              onChange={handleChange}
              required
              placeholder="e.g., Tuition Fee"
            />
            <Input
              label="Amount"
              name="amount"
              type="number"
              value={formData.amount}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Due Date"
              name="dueDate"
              type="date"
              value={formData.dueDate}
              onChange={handleChange}
              required
            />
            <div>
              <label className="input-label">Status</label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="input"
              >
                <option value="paid">Paid</option>
                <option value="unpaid">Unpaid</option>
                <option value="partial">Partial</option>
              </select>
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <Button type="submit" variant="primary">
              {editingFee ? 'Update Record' : 'Add Record'}
            </Button>
            <Button type="button" variant="secondary" onClick={() => {
              setIsModalOpen(false);
              setEditingFee(null);
            }}>
              Cancel
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Fees;