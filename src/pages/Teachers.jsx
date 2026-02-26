import React, { useState } from 'react';
import { PlusIcon } from '@heroicons/react/24/outline';
import Button from '../components/common/Button';
import Modal from '../components/common/Modal';
import TeacherTable from '../components/features/teachers/TeacherTable';
import TeacherForm from '../components/features/teachers/TeacherForm';
import useTeacherStore from '../store/teacherStore';
import toast from 'react-hot-toast';

const Teachers = () => {
  const { teachers, addTeacher, updateTeacher, deleteTeacher } = useTeacherStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTeacher, setEditingTeacher] = useState(null);

  const handleAddTeacher = (data) => {
    addTeacher(data);
    setIsModalOpen(false);
    toast.success('Teacher added successfully!');
  };

  const handleEditTeacher = (teacher) => {
    setEditingTeacher(teacher);
    setIsModalOpen(true);
  };

  const handleUpdateTeacher = (data) => {
    updateTeacher(editingTeacher.id, data);
    setIsModalOpen(false);
    setEditingTeacher(null);
    toast.success('Teacher updated successfully!');
  };

  const handleDeleteTeacher = (teacher) => {
    if (window.confirm(`Are you sure you want to delete ${teacher.name}?`)) {
      deleteTeacher(teacher.id);
      toast.success('Teacher deleted successfully!');
    }
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    setEditingTeacher(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Teachers Management
          </h1>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            Manage all teachers, their details, and assignments
          </p>
        </div>
        <Button onClick={() => setIsModalOpen(true)}>
          <PlusIcon className="w-4 h-4 mr-2" />
          Add New Teacher
        </Button>
      </div>

      <TeacherTable
        teachers={teachers}
        onEdit={handleEditTeacher}
        onDelete={handleDeleteTeacher}
      />

      <Modal
        isOpen={isModalOpen}
        onClose={handleModalClose}
        title={editingTeacher ? 'Edit Teacher' : 'Add New Teacher'}
        size="lg"
      >
        <TeacherForm
          initialData={editingTeacher}
          onSubmit={editingTeacher ? handleUpdateTeacher : handleAddTeacher}
          onCancel={handleModalClose}
        />
      </Modal>
    </div>
  );
};

export default Teachers;