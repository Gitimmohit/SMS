import React, { useState } from 'react';
import { PlusIcon } from '@heroicons/react/24/outline';
import Button from '../components/common/Button';
import Modal from '../components/common/Modal';
import Table from '../components/common/Table';
import Input from '../components/common/Input';
import useClassStore from '../store/classStore';
import { PencilIcon, TrashIcon } from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';

const Classes = () => {
  const { classes, addClass, updateClass, deleteClass } = useClassStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingClass, setEditingClass] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    section: '',
    classTeacher: '',
    strength: '',
    roomNo: '',
    subjects: [],
  });

  const columns = [
    { key: 'name', title: 'Class Name' },
    { key: 'section', title: 'Section' },
    { key: 'classTeacher', title: 'Class Teacher' },
    { key: 'strength', title: 'Strength' },
    { key: 'roomNo', title: 'Room No' },
    { key: 'subjects', title: 'Subjects', render: (subjects) => subjects?.join(', ') },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingClass) {
      updateClass(editingClass.id, formData);
      toast.success('Class updated successfully!');
    } else {
      addClass(formData);
      toast.success('Class added successfully!');
    }
    setIsModalOpen(false);
    setEditingClass(null);
    setFormData({
      name: '',
      section: '',
      classTeacher: '',
      strength: '',
      roomNo: '',
      subjects: [],
    });
  };

  const handleEdit = (cls) => {
    setEditingClass(cls);
    setFormData(cls);
    setIsModalOpen(true);
  };

  const handleDelete = (cls) => {
    if (window.confirm(`Are you sure you want to delete ${cls.name}?`)) {
      deleteClass(cls.id);
      toast.success('Class deleted successfully!');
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
            Classes Management
          </h1>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            Manage all classes, sections, and assignments
          </p>
        </div>
        <Button onClick={() => setIsModalOpen(true)}>
          <PlusIcon className="w-4 h-4 mr-2" />
          Add New Class
        </Button>
      </div>

      <Table
        columns={columns}
        data={classes}
        actions={actions}
      />

      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingClass(null);
        }}
        title={editingClass ? 'Edit Class' : 'Add New Class'}
        size="lg"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Class Name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="e.g., Grade 10"
            />
            <Input
              label="Section"
              name="section"
              value={formData.section}
              onChange={handleChange}
              required
              placeholder="e.g., A"
            />
          </div>
          
          <Input
            label="Class Teacher"
            name="classTeacher"
            value={formData.classTeacher}
            onChange={handleChange}
            required
            placeholder="Enter class teacher name"
          />
          
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Total Strength"
              name="strength"
              type="number"
              value={formData.strength}
              onChange={handleChange}
              required
              placeholder="e.g., 35"
            />
            <Input
              label="Room Number"
              name="roomNo"
              value={formData.roomNo}
              onChange={handleChange}
              required
              placeholder="e.g., 101"
            />
          </div>
          
          <Input
            label="Subjects (comma separated)"
            name="subjects"
            value={formData.subjects?.join(', ')}
            onChange={(e) => setFormData({
              ...formData, 
              subjects: e.target.value.split(',').map(s => s.trim())
            })}
            required
            placeholder="e.g., Mathematics, Physics, Chemistry"
          />

          <div className="flex gap-3 pt-4">
            <Button type="submit" variant="primary">
              {editingClass ? 'Update Class' : 'Add Class'}
            </Button>
            <Button type="button" variant="secondary" onClick={() => {
              setIsModalOpen(false);
              setEditingClass(null);
            }}>
              Cancel
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Classes;