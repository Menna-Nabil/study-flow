import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

const COURSES_API_URL = 'https://6b1b516c11ecea21e8b6f146.mockapi.io/Courses';

const SEED_COURSES = [
  {
    id: '1',
    code: 'CS 301',
    name: 'Data Structures & Algorithms',
    instructor: 'Dr. Ahmed Hassan',
    description: 'Core algorithms, complexity analysis, trees, and graph traversals.',
    color: '#db2777',
  },
  {
    id: '2',
    code: 'HCI 310',
    name: 'Human-Computer Interaction',
    instructor: 'Dr. Mona Samir',
    description: 'Interface prototyping, usability principles, and interactive workflows.',
    color: '#a855f7',
  },
];

const CoursesContext = createContext(null);

export function CoursesProvider({ children }) {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchCourses = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(COURSES_API_URL);
      if (!response.ok) {
        throw new Error(`Failed to fetch courses (${response.status})`);
      }
      const data = await response.json();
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
    const optimisticCourse = {
      id: String(Date.now()),
      code: newCoursePayload.code ?? '',
      name: newCoursePayload.name ?? '',
      instructor: newCoursePayload.instructor ?? '',
      description: newCoursePayload.description ?? '',
      color: newCoursePayload.color ?? '#db2777',
    };

    try {
      const response = await fetch(COURSES_API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newCoursePayload),
      });
      if (!response.ok) {
        throw new Error(`Failed to create course (${response.status})`);
      }
      const created = await response.json();
      setCourses((prev) => [created, ...prev]);
      return created;
    } catch (err) {
      setError(err?.message || 'Unable to create course');
      setCourses((prev) => [optimisticCourse, ...prev]);
      return optimisticCourse;
    }
  }, []);

  const updateCourse = useCallback(async (courseId, updates) => {
    setError(null);
    setCourses((prev) =>
      prev.map((item) =>
        String(item.id) === String(courseId) ? { ...item, ...updates } : item
      )
    );

    try {
      const response = await fetch(`${COURSES_API_URL}/${courseId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates),
      });
      if (!response.ok) {
        throw new Error(`Failed to update course (${response.status})`);
      }
      const updated = await response.json();
      setCourses((prev) =>
        prev.map((item) => (String(item.id) === String(courseId) ? updated : item))
      );
      return updated;
    } catch (err) {
      setError(err?.message || 'Unable to update course');
      return null;
    }
  }, []);

  const deleteCourse = useCallback(async (courseId) => {
    setError(null);
    setCourses((prev) => prev.filter((item) => String(item.id) !== String(courseId)));

    try {
      const response = await fetch(`${COURSES_API_URL}/${courseId}`, {
        method: 'DELETE',
      });
      if (!response.ok) {
        throw new Error(`Failed to delete course (${response.status})`);
      }
      return true;
    } catch (err) {
      setError(err?.message || 'Unable to delete course');
      return false;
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