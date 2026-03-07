import { useState, useMemo } from 'react';
import { PlusIcon, PencilIcon, TrashIcon, AcademicCapIcon } from '@heroicons/react/24/outline';
import Table from '../../components/common/Table';
import Button from '../../components/common/Button';
import StatusBadge from '../../components/common/StatusBadge';
import SearchBar from '../../components/common/SearchBar';
import FilterBar from '../../components/common/FilterBar';
import PageHeader from '../../components/common/PageHeader';
import Modal from '../../components/common/Modal';
import Input from '../../components/common/Input';

const StudentsPage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedClass, setSelectedClass] = useState('All');
  const [sortConfig, setSortConfig] = useState({
    key: 'name',
    direction: 'asc'
  });

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize] = useState(10);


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
    // Adding more students to demonstrate pagination
    { id: 6, name: 'David Miller', class: '10B', rollNo: '103', fatherName: 'John Miller', motherName: 'Lisa Miller', email: 'david.m@student.com', phone: '+1 234 567 898', address: '123 Pine St', status: 'active', feeStatus: 'paid' },
    { id: 7, name: 'Sophie Turner', class: '11A', rollNo: '202', fatherName: 'Mark Turner', motherName: 'Emma Turner', email: 'sophie.t@student.com', phone: '+1 234 567 899', address: '456 Oak St', status: 'active', feeStatus: 'paid' },
    { id: 8, name: 'James Wilson', class: '9A', rollNo: '302', fatherName: 'Peter Wilson', motherName: 'Anna Wilson', email: 'james.w@student.com', phone: '+1 234 567 900', address: '789 Maple St', status: 'pending', feeStatus: 'unpaid' },
    { id: 9, name: 'Olivia Martinez', class: '12B', rollNo: '402', fatherName: 'Carlos Martinez', motherName: 'Maria Martinez', email: 'olivia.m@student.com', phone: '+1 234 567 901', address: '321 Cedar St', status: 'active', feeStatus: 'paid' },
    { id: 10, name: 'William Taylor', class: '10A', rollNo: '104', fatherName: 'Robert Taylor', motherName: 'Susan Taylor', email: 'william.t@student.com', phone: '+1 234 567 902', address: '654 Birch St', status: 'active', feeStatus: 'paid' },
    { id: 11, name: 'Ella Anderson', class: '11B', rollNo: '203', fatherName: 'Thomas Anderson', motherName: 'Patricia Anderson', email: 'ella.a@student.com', phone: '+1 234 567 903', address: '987 Spruce St', status: 'inactive', feeStatus: 'pending' },
    { id: 12, name: 'Lucas Thomas', class: '9B', rollNo: '303', fatherName: 'Daniel Thomas', motherName: 'Nancy Thomas', email: 'lucas.t@student.com', phone: '+1 234 567 904', address: '147 Willow St', status: 'active', feeStatus: 'paid' },
  ];

  // Filter students based on search and class
  const filteredStudents = useMemo(() => {
    return students.filter(student => {
      const matchesSearch = searchTerm === '' ||
        student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        student.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        student.rollNo.includes(searchTerm);

      const matchesClass = selectedClass === 'All' || student.class === selectedClass;

      return matchesSearch && matchesClass;
    });
  }, [students, searchTerm, selectedClass]);

  // Sort students based on sortConfig
  const sortedStudents = useMemo(() => {
    const sortableStudents = [...filteredStudents];

    sortableStudents.sort((a, b) => {
      const aValue = a[sortConfig.key];
      const bValue = b[sortConfig.key];

      if (typeof aValue === 'string' && typeof bValue === 'string') {
        return sortConfig.direction === 'asc'
          ? aValue.localeCompare(bValue)
          : bValue.localeCompare(aValue);
      }

      if (aValue < bValue) {
        return sortConfig.direction === 'asc' ? -1 : 1;
      }
      if (aValue > bValue) {
        return sortConfig.direction === 'asc' ? 1 : -1;
      }
      return 0;
    });

    return sortableStudents;
  }, [filteredStudents, sortConfig]);

  // Paginate students
  const paginatedStudents = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    return sortedStudents.slice(startIndex, endIndex);
  }, [sortedStudents, currentPage, pageSize]);

  // Calculate pagination info
  const paginationInfo = useMemo(() => {
    const totalEntries = sortedStudents.length;
    const totalPages = Math.ceil(totalEntries / pageSize);

    return {
      currentPage,
      totalPages,
      totalEntries,
      pageSize,
      hasNext: currentPage < totalPages,
      hasPrevious: currentPage > 1
    };
  }, [sortedStudents.length, currentPage, pageSize]);

  const handlePageChange = (page) => {
    setCurrentPage(page);
    // Optional: Scroll to top of table
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const columns = [
    { key: 'name', title: 'Student Name', sortable: true },
    { key: 'class', title: 'Class', sortable: true },
    { key: 'rollNo', title: 'Roll No', sortable: true },
    { key: 'fatherName', title: 'Father\'s Name', sortable: true },
    { key: 'email', title: 'Email', sortable: true },
    { key: 'phone', title: 'Contact', sortable: false },
    {
      key: 'status',
      title: 'Status',
      sortable: true,
      render: (status) => <StatusBadge status={status} />
    },
    {
      key: 'feeStatus',
      title: 'Fee Status',
      sortable: true,
      render: (status) => <StatusBadge status={status} />
    },
  ];

  const actions = [
    {
      icon: <PencilIcon className="w-4 h-4" />,
      onClick: (row) => {
        console.log('Edit', row);
        // Implement edit functionality
      },
      label: 'Edit',
      className: 'hover:bg-blue-100 dark:hover:bg-blue-900/30 text-blue-600'
    },
    {
      icon: <TrashIcon className="w-4 h-4" />,
      onClick: (row) => {
        if (window.confirm(`Are you sure you want to delete ${row.name}?`)) {
          console.log('Delete', row);
          // Implement delete functionality
        }
      },
      label: 'Delete',
      className: 'hover:bg-red-100 dark:hover:bg-red-900/30 text-red-600'
    }
  ];

  const classes = ['All', '9A', '9B', '9C', '10A', '10B', '11A', '11B', '12A', '12B'];

  const handleSort = (newSortConfig) => {
    setSortConfig(newSortConfig);
    // Reset to first page when sorting changes
    setCurrentPage(1);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <PageHeader
        icon={
          <AcademicCapIcon className="w-8 h-8 text-blue-600 dark:text-blue-400" />
        }
        title="Students"
        description="Manage student records and information"

        searchComponent={
          <div className="relative flex-1 lg:w-64">
            <SearchBar
              placeholder="Search students by name, email, roll no..."
              value={searchTerm}
              onChange={setSearchTerm}
            />
          </div>
        }

        filterComponent={
          <FilterBar
            options={classes}
            value={selectedClass}
            onChange={setSelectedClass}
            placeholder="Class"
            className="w-32"
          />
        }

        actionButton={
          <Button
            onClick={() => setIsModalOpen(true)}
            className="whitespace-nowrap shadow-sm hover:shadow transition-shadow"
          >
            <PlusIcon className="w-4 h-4 sm:mr-2" />
            <span className="hidden sm:inline">Add Student</span>
          </Button>
        }
      />

      {/* Students Table with Pagination */}
      <Table
        columns={columns}
        data={paginatedStudents}
        actions={actions}
        sortConfig={sortConfig}
        onSort={handleSort}
        emptyMessage="No students found matching your criteria"
        pagination={paginationInfo}
        onPageChange={handlePageChange}
        showPagination={true}
      />

      {/* Add Student Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={
          <div className="flex items-center gap-3">
            <div className="p-1.5 bg-blue-100 dark:bg-blue-900/30 rounded-md">
              <AcademicCapIcon className="w-7 h-7 text-blue-600 dark:text-blue-400" />
            </div>
            <span className="text-lg font-semibold">Add New Student</span>
          </div>
        }
        size="lg"
      >
        <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
          <div className="grid grid-cols-2 gap-5">
            <Input
              label="Full Name"
              required
              placeholder="Enter student's full name"
            />
            <Input
              label="Email"
              type="email"
              required
              placeholder="student@example.com"
            />
          </div>

          <div className="grid grid-cols-2 gap-5">
            <Input
              label="Phone"
              required
              placeholder="+1 234 567 890"
            />
            <Input
              label="Class"
              required
              placeholder="e.g., 10A"
            />
          </div>

          <div className="grid grid-cols-2 gap-5">
            <Input
              label="Roll No"
              required
              placeholder="Enter roll number"
            />
            <Input
              label="Father's Name"
              required
              placeholder="Enter father's name"
            />
          </div>

          <div className="grid grid-cols-2 gap-5">
            <Input
              label="Mother's Name"
              required
              placeholder="Enter mother's name"
            />
            <Input
              label="Address"
              required
              placeholder="Enter full address"
            />
          </div>

          <div className="grid grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                Status
              </label>
              <select className="w-full px-4 py-2.5 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 focus:border-transparent focus:outline-none transition-all">
                <option value="active">Active</option>
                <option value="pending">Pending</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                Fee Status
              </label>
              <select className="w-full px-4 py-2.5 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 focus:border-transparent focus:outline-none transition-all">
                <option value="paid">Paid</option>
                <option value="pending">Pending</option>
                <option value="unpaid">Unpaid</option>
              </select>
            </div>
          </div>

          {/* Buttons aligned to right */}
          <div className="flex justify-end gap-3 pt-2 border-t border-gray-200 dark:border-gray-700">
            <Button variant="secondary" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">
              Save Student
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default StudentsPage;