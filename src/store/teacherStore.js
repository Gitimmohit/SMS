import { create } from 'zustand';
import { mockTeachers } from '../data/mockData';

const useTeacherStore = create((set, get) => ({
  teachers: mockTeachers,
  loading: false,
  error: null,

  addTeacher: (teacher) => {
    const newTeacher = {
      ...teacher,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };
    set((state) => ({
      teachers: [...state.teachers, newTeacher],
    }));
  },

  updateTeacher: (id, updatedData) => {
    set((state) => ({
      teachers: state.teachers.map((teacher) =>
        teacher.id === id ? { ...teacher, ...updatedData } : teacher
      ),
    }));
  },

  deleteTeacher: (id) => {
    set((state) => ({
      teachers: state.teachers.filter((teacher) => teacher.id !== id),
    }));
  },

  getTeacherById: (id) => {
    return get().teachers.find((teacher) => teacher.id === id);
  },

  getTeachersByDepartment: (department) => {
    return get().teachers.filter((teacher) => teacher.department === department);
  },
}));

export default useTeacherStore;