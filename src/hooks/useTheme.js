import { useEffect } from 'react';
// ✅ FIXED: Correct import (default import)
import useThemeStore from '../store/themeStore';

const useTheme = () => {
  const { theme, toggleTheme } = useThemeStore();

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  return { theme, toggleTheme };
};

export default useTheme;