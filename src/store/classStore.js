import { create } from 'zustand';
import { mockClasses } from '../data/mockData';

const useClassStore = create((set, get) => ({
  classes: mockClasses,
  loading: false,
  error: null,

  addClass: (newClass) => {
    const classItem = {
      ...newClass,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };
    set((state) => ({
      classes: [...state.classes, classItem],
    }));
  },

  updateClass: (id, updatedData) => {
    set((state) => ({
      classes: state.classes.map((cls) =>
        cls.id === id ? { ...cls, ...updatedData } : cls
      ),
    }));
  },

  deleteClass: (id) => {
    set((state) => ({
      classes: state.classes.filter((cls) => cls.id !== id),
    }));
  },

  getClassById: (id) => {
    return get().classes.find((cls) => cls.id === id);
  },
}));

export default useClassStore;