import { createContext, useContext, useMemo, useState } from 'react';

const TasksContext = createContext(null);

export function TasksProvider({ children }) {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // TODO: Connect to tasksApi for fetching and mutating tasks
  const value = useMemo(
    () => ({
      tasks,
      setTasks,
      loading,
      setLoading,
      error,
      setError,
    }),
    [tasks, loading, error]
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
