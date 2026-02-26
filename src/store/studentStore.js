import { create } from 'zustand';
import { mockStudents } from '../data/mockData';

const useStudentStore = create((set, get) => ({
  students: mockStudents,
  loading: false,
  error: null,

  addStudent: (student) => {
    const newStudent = {
      ...student,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };
    set((state) => ({
      students: [...state.students, newStudent],
    }));
  },

  updateStudent: (id, updatedData) => {
    set((state) => ({
      students: state.students.map((student) =>
        student.id === id ? { ...student, ...updatedData } : student
      ),
    }));
  },

  deleteStudent: (id) => {
    set((state) => ({
      students: state.students.filter((student) => student.id !== id),
    }));
  },

  getStudentById: (id) => {
    return get().students.find((student) => student.id === id);
  },

  getStudentsByClass: (className) => {
    return get().students.filter((student) => student.class === className);
  },
}));

export default useStudentStore;