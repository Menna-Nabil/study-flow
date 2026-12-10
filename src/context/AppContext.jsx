import { createContext, useContext, useMemo, useState } from 'react';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [student, setStudent] = useState({
    name: 'Student Name',
    semester: 'Fall 2026',
    university: 'University',
  });

  const value = useMemo(
    () => ({
      student,
      setStudent,
    }),
    [student]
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
