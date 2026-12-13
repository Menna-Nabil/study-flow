import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { coursesApi } from '../api';
import { SEED_COURSES } from '../data/mockData';

const CoursesContext = createContext(null);

export function CoursesProvider({ children }) {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchCourses = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await coursesApi.getAll();
      setCourses(Array.isArray(data) ? data : SEED_COURSES);
    } catch (err) {
      setError(err?.message || 'Unable to load courses');
      setCourses((prev) => (prev.length > 0 ? prev : SEED_COURSES));
    } finally {
      setLoading(false);
    }
  }, []);

  const addCourse = useCallback(async (newCoursePayload) => {
    setError(null);
    try {
      const created = await coursesApi.create(newCoursePayload);
      setCourses((prev) => [created, ...prev]);
      return created;
    } catch (err) {
      const message = err?.message || 'Unable to create course';
      setError(message);
      throw new Error(message);
    }
  }, []);

  const updateCourse = useCallback(async (courseId, updates) => {
    setError(null);
    let previousCourses = [];
    setCourses((prev) => {
      previousCourses = prev;
      return prev.map((item) =>
        String(item.id) === String(courseId) ? { ...item, ...updates } : item
      );
    });

    try {
      const updated = await coursesApi.update(courseId, updates);
      setCourses((prev) =>
        prev.map((item) => (String(item.id) === String(courseId) ? updated : item))
      );
      return updated;
    } catch (err) {
      setCourses(previousCourses);
      const message = err?.message || 'Unable to update course';
      setError(message);
      throw new Error(message);
    }
  }, []);

  const deleteCourse = useCallback(async (courseId) => {
    setError(null);
    let previousCourses = [];
    setCourses((prev) => {
      previousCourses = prev;
      return prev.filter((item) => String(item.id) !== String(courseId));
    });

    try {
      await coursesApi.remove(courseId);
      return true;
    } catch (err) {
      setCourses(previousCourses);
      const message = err?.message || 'Unable to delete course';
      setError(message);
      throw new Error(message);
    }
  }, []);

  useEffect(() => {
    fetchCourses();
  }, [fetchCourses]);

  const value = useMemo(
    () => ({
      courses,
      setCourses,
      loading,
      setLoading,
      error,
      setError,
      fetchCourses,
      addCourse,
      updateCourse,
      deleteCourse,
    }),
    [courses, loading, error, fetchCourses, addCourse, updateCourse, deleteCourse]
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