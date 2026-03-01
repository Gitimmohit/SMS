import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// Create store
const useThemeStore = create(
  persist(
    (set) => ({
      theme: 'light',
      toggleTheme: () => set((state) => ({ 
        theme: state.theme === 'light' ? 'dark' : 'light' 
      })),
    }),
    {
      name: 'theme-storage',
    }
  )
);

// ✅ Named export
export { useThemeStore };

// ✅ Default export bhi add kar do
export default useThemeStore;