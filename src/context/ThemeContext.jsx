import React, { createContext, useContext, useState, useEffect } from 'react';
const ThemeContext = createContext();
export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('vhms_theme') || 'light';
  });
  const [contrastMode, setContrastMode] = useState(() => {
    return localStorage.getItem('vhms_contrast') || 'normal';
  });
  const [fontSize, setFontSize] = useState(() => {
    return localStorage.getItem('vhms_fontsize') || 'md';
  });
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  useEffect(() => {
    localStorage.setItem('vhms_theme', theme);
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);
  useEffect(() => {
    localStorage.setItem('vhms_contrast', contrastMode);
    const root = document.documentElement;
    if (contrastMode === 'high-contrast') {
      root.classList.add('high-contrast');
    } else {
      root.classList.remove('high-contrast');
    }
  }, [contrastMode]);
  useEffect(() => {
    localStorage.setItem('vhms_fontsize', fontSize);
  }, [fontSize]);
  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };
  const toggleContrast = () => {
    setContrastMode((prev) => (prev === 'normal' ? 'high-contrast' : 'normal'));
  };
  const toggleSidebar = () => {
    setIsSidebarCollapsed((prev) => !prev);
  };
  return (
    <ThemeContext.Provider
      value={{
        theme,
        setTheme,
        toggleTheme,
        contrastMode,
        setContrastMode,
        toggleContrast,
        fontSize,
        setFontSize,
        isSidebarCollapsed,
        setIsSidebarCollapsed,
        toggleSidebar,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};
export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
export default ThemeContext;