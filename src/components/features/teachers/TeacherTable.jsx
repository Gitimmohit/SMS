import React from 'react';
import PropTypes from 'prop-types';
import Table from '../../common/Table';
import { PencilIcon, TrashIcon } from '@heroicons/react/24/outline';

const TeacherTable = ({ teachers, onEdit, onDelete, loading }) => {
  const columns = [
    { key: 'name', title: 'Name' },
    { key: 'email', title: 'Email' },
    { key: 'phone', title: 'Phone' },
    { key: 'department', title: 'Department' },
    { key: 'qualification', title: 'Qualification' },
    { key: 'experience', title: 'Experience' },
    { key: 'status', title: 'Status' },
  ];

  const actions = [
    {
      icon: <PencilIcon className="w-4 h-4" />,
      onClick: onEdit,
      label: 'Edit',
    },
    {
      icon: <TrashIcon className="w-4 h-4 text-red-600" />,
      onClick: onDelete,
      label: 'Delete',
    },
  ];

  return (
    <Table
      columns={columns}
      data={teachers}
      actions={actions}
      loading={loading}
      emptyMessage="No teachers found"
    />
  );
};

TeacherTable.propTypes = {
  teachers: PropTypes.array.isRequired,
  onEdit: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
  loading: PropTypes.bool,
};

export default TeacherTable;