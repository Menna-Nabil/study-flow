import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [student, setStudent] = useState({
    fullName: 'Alex Morgan',
    initials: 'AM',
    email: 'alex.morgan@university.edu',
    university: 'State University',
    major: 'Computer Science',
    academicYear: 'Junior',
    studentId: 'STU-2026-1042',
    semester: 'Spring 2026',
  });

  const [theme, setTheme] = useState('light');
  const [preferences, setPreferences] = useState({
    compactTaskView: false,
    weekStartsOnMonday: true,
    deadlineReminders: true,
    weeklySummary: true,
    courseUpdates: true,
  });

  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  const updatePreference = useCallback((key, value) => {
    setPreferences((prev) => ({ ...prev, [key]: value }));
  }, []);

  const value = useMemo(
    () => ({
      student,
      setStudent,
      theme,
      setTheme,
      toggleTheme,
      preferences,
      updatePreference,
      mobileSidebarOpen,
      setMobileSidebarOpen,
    }),
    [student, theme, toggleTheme, preferences, updatePreference, mobileSidebarOpen]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
}
