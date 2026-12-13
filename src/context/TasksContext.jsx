import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { tasksApi } from '../api';
import { useNotificationsContext } from './NotificationsContext';

const TasksContext = createContext(null);

function isTaskCompleted(task) {
  const status = String(task?.status || '').trim().toLowerCase();
  return status === 'completed' || status === 'done' || task?.completed === true;
}

export function TasksProvider({ children }) {
  const { createNotification } = useNotificationsContext();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchTasks = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await tasksApi.getAll();
      setTasks(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err?.message || 'Unable to load tasks');
      setTasks([]);
    } finally {
      setLoading(false);
    }
  }, []);

  const addTask = useCallback(
    async (newTaskPayload) => {
      setError(null);
      try {
        const created = await tasksApi.create(newTaskPayload);
        setTasks((prev) => [created, ...prev]);
        createNotification({
          title: 'New Task Added',
          message: `"${created?.title || newTaskPayload.title}" was added to your tasks.`,
          taskId: created?.id,
          createdAt: new Date().toISOString(),
        }).catch(() => {});
        return created;
      } catch (err) {
        const message = err?.message || 'Unable to create task';
        setError(message);
        throw new Error(message);
      }
    },
    [createNotification]
  );

  const updateTask = useCallback(
    async (taskId, updates) => {
      setError(null);
      let previousTasks = [];
      let previousTask = null;
      setTasks((prev) => {
        previousTasks = prev;
        previousTask = prev.find((item) => String(item.id) === String(taskId)) || null;
        return prev.map((item) =>
          String(item.id) === String(taskId) ? { ...item, ...updates } : item
        );
      });

      try {
        const updated = await tasksApi.update(taskId, updates);
        setTasks((prev) =>
          prev.map((item) => (String(item.id) === String(taskId) ? updated : item))
        );

        const wasDone = isTaskCompleted(previousTask);
        const isNowDone = isTaskCompleted(updated);
        if (!wasDone && isNowDone) {
          createNotification({
            title: 'Task Completed',
            message: `"${updated?.title || previousTask?.title || 'Task'}" was marked as completed.`,
            taskId: updated?.id ?? taskId,
            createdAt: new Date().toISOString(),
          }).catch(() => {});
        }

        return updated;
      } catch (err) {
        setTasks(previousTasks);
        const message = err?.message || 'Unable to update task';
        setError(message);
        throw new Error(message);
      }
    },
    [createNotification]
  );

  const deleteTask = useCallback(
    async (taskId) => {
      setError(null);
      let previousTasks = [];
      let deletedTask = null;
      setTasks((prev) => {
        previousTasks = prev;
        deletedTask = prev.find((item) => String(item.id) === String(taskId)) || null;
        return prev.filter((item) => String(item.id) !== String(taskId));
      });

      try {
        await tasksApi.remove(taskId);
        createNotification({
          title: 'Task Deleted',
          message: `"${deletedTask?.title || 'Task'}" was removed from your tasks.`,
          createdAt: new Date().toISOString(),
        }).catch(() => {});
        return true;
      } catch (err) {
        setTasks(previousTasks);
        const message = err?.message || 'Unable to delete task';
        setError(message);
        throw new Error(message);
      }
    },
    [createNotification]
  );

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
