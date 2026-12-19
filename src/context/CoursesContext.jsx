import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { coursesApi } from '../api';
import { useNotificationsContext } from './NotificationsContext';

const CoursesContext = createContext(null);

export function CoursesProvider({ children }) {
  const { createNotification } = useNotificationsContext();
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchCourses = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await coursesApi.getAll();
      setCourses(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err?.message || 'Unable to load courses');
      setCourses([]);
    } finally {
      setLoading(false);
    }
  }, []);

  const addCourse = useCallback(
    async (newCoursePayload) => {
      setError(null);
      try {
        const created = await coursesApi.create(newCoursePayload);
        setCourses((prev) => [created, ...prev]);
        const label = created?.name || created?.code || newCoursePayload.name || 'Course';
        createNotification({
          title: 'New Course Added',
          message: `"${label}" was added to your courses.`,
          createdAt: new Date().toISOString(),
        }).catch(() => {});
        return created;
      } catch (err) {
        const message = err?.message || 'Unable to create course';
        setError(message);
        throw new Error(message);
      }
    },
    [createNotification]
  );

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

  const deleteCourse = useCallback(
    async (courseId) => {
      setError(null);
      let previousCourses = [];
      let deletedCourse = null;
      setCourses((prev) => {
        previousCourses = prev;
        deletedCourse = prev.find((item) => String(item.id) === String(courseId)) || null;
        return prev.filter((item) => String(item.id) !== String(courseId));
      });

      try {
        await coursesApi.remove(courseId);
        const label = deletedCourse?.name || deletedCourse?.code || 'Course';
        createNotification({
          title: 'Course Deleted',
          message: `"${label}" was removed from your courses.`,
          createdAt: new Date().toISOString(),
        }).catch(() => {});
        return true;
      } catch (err) {
        setCourses(previousCourses);
        const message = err?.message || 'Unable to delete course';
        setError(message);
        throw new Error(message);
      }
    },
    [createNotification]
  );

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