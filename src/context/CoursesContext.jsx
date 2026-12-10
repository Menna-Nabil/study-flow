import { createContext, useContext, useMemo, useState } from 'react';

const CoursesContext = createContext(null);

export function CoursesProvider({ children }) {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // TODO: Connect to coursesApi for fetching and mutating courses
  const value = useMemo(
    () => ({
      courses,
      setCourses,
      loading,
      setLoading,
      error,
      setError,
    }),
    [courses, loading, error]
  );

  return <CoursesContext.Provider value={value}>{children}</CoursesContext.Provider>;
}

export function useCoursesContext() {
  const context = useContext(CoursesContext);
  if (!context) {
    throw new Error('useCoursesContext must be used within a CoursesProvider');
  }
  return context;
}
