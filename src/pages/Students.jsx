import React, { useState } from 'react';
import { PlusIcon } from '@heroicons/react/24/outline';
import Button from '../components/common/Button';
import Modal from '../components/common/Modal';
import Table from '../components/common/Table';
import Input from '../components/common/Input';
import useStudentStore from '../store/studentStore';
import { PencilIcon, TrashIcon } from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';

const Students = () => {
  const { students, addStudent, updateStudent, deleteStudent } = useStudentStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    class: '',
    rollNo: '',
    fatherName: '',
    motherName: '',
    address: '',
    status: 'active',
  });

  const columns = [
    { key: 'name', title: 'Name' },
    { key: 'email', title: 'Email' },
    { key: 'phone', title: 'Phone' },
    { key: 'class', title: 'Class' },
    { key: 'rollNo', title: 'Roll No' },
    { key: 'status', title: 'Status' },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingStudent) {
      updateStudent(editingStudent.id, formData);
      toast.success('Student updated successfully!');
    } else {
      addStudent(formData);
      toast.success('Student added successfully!');
    }
    setIsModalOpen(false);
    setEditingStudent(null);
    setFormData({
      name: '',
      email: '',
      phone: '',
      class: '',
      rollNo: '',
      fatherName: '',
      motherName: '',
      address: '',
      status: 'active',
    });
  };

  const handleEdit = (student) => {
    setEditingStudent(student);
    setFormData(student);
    setIsModalOpen(true);
  };

  const handleDelete = (student) => {
    if (window.confirm(`Are you sure you want to delete ${student.name}?`)) {
      deleteStudent(student.id);
      toast.success('Student deleted successfully!');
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
      onClick: handleDelete,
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
            Students Management
          </h1>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            Manage all students, their details, and records
          </p>
        </div>
        <Button onClick={() => setIsModalOpen(true)}>
          <PlusIcon className="w-4 h-4 mr-2" />
          Add New Student
        </Button>
      </div>

      <Table
        columns={columns}
        data={students}
        actions={actions}
      />

      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingStudent(null);
        }}
        title={editingStudent ? 'Edit Student' : 'Add New Student'}
        size="lg"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Full Name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
            <Input
              label="Email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Phone"
              name="phone"
              value={formData.phone}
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
              label="Roll No"
              name="rollNo"
              value={formData.rollNo}
              onChange={handleChange}
              required
            />
            <Input
              label="Father's Name"
              name="fatherName"
              value={formData.fatherName}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Mother's Name"
              name="motherName"
              value={formData.motherName}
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
                <option value="active">Active</option>
                <option value="pending">Pending</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
          </div>
          
          <Input
            label="Address"
            name="address"
            value={formData.address}
            onChange={handleChange}
            required
          />

          <div className="flex gap-3 pt-4">
            <Button type="submit" variant="primary">
              {editingStudent ? 'Update Student' : 'Add Student'}
            </Button>
            <Button type="button" variant="secondary" onClick={() => {
              setIsModalOpen(false);
              setEditingStudent(null);
            }}>
              Cancel
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Students;