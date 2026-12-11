import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

const TASKS_API_URL = 'https://6b1b516c11ecea21e8b6f146.mockapi.io/Tasks';

const SEED_TASKS = [
  {
    id: '1',
    title: 'Design HCI Wireframes',
    description: 'Finalize interactive flows and pink/magenta theme tokens.',
    course: 'HCI 310',
    dueDate: '2026-12-18',
    priority: 'High',
    status: 'In Progress',
  },
  {
    id: '2',
    title: 'Database Schema Review',
    description: 'Verify foreign keys and query indexing for semester data.',
    course: 'CS 301',
    dueDate: '2026-12-20',
    priority: 'Medium',
    status: 'To Do',
  },
];

const TasksContext = createContext(null);

export function TasksProvider({ children }) {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchTasks = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(TASKS_API_URL);
      if (!response.ok) {
        throw new Error(`Failed to fetch tasks (${response.status})`);
      }
      const data = await response.json();
      setTasks(Array.isArray(data) ? data : SEED_TASKS);
    } catch (err) {
      setError(err?.message || 'Unable to load tasks');
      setTasks((prev) => (prev.length > 0 ? prev : SEED_TASKS));
    } finally {
      setLoading(false);
    }
  }, []);

  const addTask = useCallback(async (newTaskPayload) => {
    setError(null);
    const optimisticTask = {
      id: String(Date.now()),
      title: newTaskPayload.title,
      description: newTaskPayload.description ?? '',
      course: newTaskPayload.course ?? 'CS 301',
      dueDate: newTaskPayload.dueDate ?? '',
      priority: newTaskPayload.priority ?? 'Medium',
      status: newTaskPayload.status ?? 'To Do',
    };

    try {
      const response = await fetch(TASKS_API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newTaskPayload),
      });
      if (!response.ok) {
        throw new Error(`Failed to create task (${response.status})`);
      }
      const created = await response.json();
      setTasks((prev) => [created, ...prev]);
      return created;
    } catch (err) {
      setError(err?.message || 'Unable to create task');
      setTasks((prev) => [optimisticTask, ...prev]);
      return optimisticTask;
    }
  }, []);

  const updateTask = useCallback(async (taskId, updates) => {
    setError(null);
    setTasks((prev) =>
      prev.map((item) => (String(item.id) === String(taskId) ? { ...item, ...updates } : item))
    );

    try {
      const response = await fetch(`${TASKS_API_URL}/${taskId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates),
      });
      if (!response.ok) {
        throw new Error(`Failed to update task (${response.status})`);
      }
      const updated = await response.json();
      setTasks((prev) =>
        prev.map((item) => (String(item.id) === String(taskId) ? updated : item))
      );
      return updated;
    } catch (err) {
      setError(err?.message || 'Unable to update task');
      return null;
    }
  }, []);

  const deleteTask = useCallback(async (taskId) => {
    setError(null);
    setTasks((prev) => prev.filter((item) => String(item.id) !== String(taskId)));

    try {
      const response = await fetch(`${TASKS_API_URL}/${taskId}`, {
        method: 'DELETE',
      });
      if (!response.ok) {
        throw new Error(`Failed to delete task (${response.status})`);
      }
      return true;
    } catch (err) {
      setError(err?.message || 'Unable to delete task');
      return false;
    }
  }, []);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const value = useMemo(
    () => ({
      tasks,
      setTasks,
      loading,
      setLoading,
      error,
      setError,
      fetchTasks,
      addTask,
      updateTask,
      deleteTask,
    }),
    [tasks, loading, error, fetchTasks, addTask, updateTask, deleteTask]
  );

  return <TasksContext.Provider value={value}>{children}</TasksContext.Provider>;
}

export function useTasksContext() {
  const context = useContext(TasksContext);
  if (!context) {
    throw new Error('useTasksContext must be used within a TasksProvider');
  }
  return context;
}