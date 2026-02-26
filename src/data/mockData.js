export const mockTeachers = [
  {
    id: '1',
    name: 'Dr. Sarah Johnson',
    email: 'sarah.j@school.com',
    phone: '+1 234 567 890',
    department: 'Mathematics',
    qualification: 'Ph.D. in Mathematics',
    experience: '10 years',
    joinDate: '2020-01-15',
    status: 'active',
    subjects: ['Algebra', 'Calculus', 'Geometry'],
    classTeacher: 'Grade 10A',
  },
  {
    id: '2',
    name: 'Prof. Michael Chen',
    email: 'michael.c@school.com',
    phone: '+1 234 567 891',
    department: 'Physics',
    qualification: 'M.Sc. Physics',
    experience: '8 years',
    joinDate: '2021-03-20',
    status: 'active',
    subjects: ['Physics', 'Chemistry'],
    classTeacher: 'Grade 11B',
  },
  {
    id: '3',
    name: 'Ms. Emily Brown',
    email: 'emily.b@school.com',
    phone: '+1 234 567 892',
    department: 'English',
    qualification: 'M.A. English',
    experience: '5 years',
    joinDate: '2022-08-10',
    status: 'pending',
    subjects: ['Literature', 'Grammar'],
    classTeacher: 'Grade 9C',
  },
];

export const mockStudents = [
  {
    id: '1',
    name: 'John Doe',
    email: 'john.d@student.com',
    phone: '+1 234 567 893',
    class: '10A',
    rollNo: '101',
    fatherName: 'Robert Doe',
    motherName: 'Jane Doe',
    address: '123 Main St, City',
    status: 'active',
  },
  {
    id: '2',
    name: 'Alice Smith',
    email: 'alice.s@student.com',
    phone: '+1 234 567 894',
    class: '11B',
    rollNo: '201',
    fatherName: 'David Smith',
    motherName: 'Mary Smith',
    address: '456 Oak Ave, City',
    status: 'active',
  },
];

export const mockClasses = [
  {
    id: '1',
    name: 'Grade 10A',
    section: 'A',
    classTeacher: 'Dr. Sarah Johnson',
    strength: 35,
    roomNo: '101',
    subjects: ['Mathematics', 'Physics', 'Chemistry', 'English'],
  },
  {
    id: '2',
    name: 'Grade 11B',
    section: 'B',
    classTeacher: 'Prof. Michael Chen',
    strength: 32,
    roomNo: '102',
    subjects: ['Physics', 'Chemistry', 'Mathematics', 'Biology'],
  },
];

export const mockAttendance = [
  {
    id: '1',
    studentId: '1',
    studentName: 'John Doe',
    date: '2024-01-15',
    status: 'present',
    class: '10A',
  },
  {
    id: '2',
    studentId: '2',
    studentName: 'Alice Smith',
    date: '2024-01-15',
    status: 'absent',
    class: '11B',
  },
];

export const dashboardStats = {
  totalStudents: 567,
  totalTeachers: 48,
  totalClasses: 24,
  totalDepartments: 8,
  todayPresent: 523,
  todayAbsent: 44,
  monthlyRevenue: 125000,
  pendingFees: 25000,
};