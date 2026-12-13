import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { notificationsApi } from '../api';

const NotificationsContext = createContext(null);

function normalizeNotification(item) {
  const isRead =
    typeof item?.isRead === 'boolean' ? item.isRead : Boolean(item?.read);
  return {
    ...item,
    isRead,
    read: isRead,
  };
}

export function NotificationsProvider({ children }) {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchNotifications = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await notificationsApi.getAll();
      const data = response?.data ?? response;
      setNotifications(Array.isArray(data) ? data.map(normalizeNotification) : []);
    } catch (err) {
      setError(err?.message || 'Unable to load notifications');
      setNotifications([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchNotifications();
  }, [fetchNotifications]);

  const unreadCount = useMemo(
    () => notifications.filter((item) => !item.isRead).length,
    [notifications]
  );

  const markAsRead = useCallback(async (id) => {
    let previous = [];
    setNotifications((prev) => {
      previous = prev;
      return prev.map((item) =>
        String(item.id) === String(id)
          ? { ...item, isRead: true, read: true }
          : item
      );
    });

    try {
      await notificationsApi.markAsRead(id);
    } catch {
      setNotifications(previous);
    }
  }, []);

  const markAllAsRead = useCallback(async () => {
    const unreadItems = notifications.filter((item) => !item.isRead);
    if (unreadItems.length === 0) return;

    const previous = notifications;
    setNotifications((prev) =>
      prev.map((item) => ({ ...item, isRead: true, read: true }))
    );

    const results = await Promise.allSettled(
      unreadItems.map((item) => notificationsApi.markAsRead(item.id))
    );
    if (results.every((r) => r.status === 'rejected')) {
      setNotifications(previous);
    }
  }, [notifications]);

  const createNotification = useCallback(async (payload) => {
    setError(null);
    try {
      const response = await notificationsApi.create({
        isRead: false,
        read: false,
        ...payload,
      });
      const created = normalizeNotification(response?.data ?? response);
      if (created) {
        setNotifications((prev) => [created, ...prev]);
      }
      return created;
    } catch (err) {
      const message = err?.message || 'Unable to create notification';
      setError(message);
      throw new Error(message);
    }
  }, []);

  const value = useMemo(
    () => ({
      notifications,
      unreadCount,
      loading,
      error,
      markAsRead,
      markAllAsRead,
      createNotification,
      refetchNotifications: fetchNotifications,
    }),
    [
      notifications,
      unreadCount,
      loading,
      error,
      markAsRead,
      markAllAsRead,
      createNotification,
      fetchNotifications,
    ]
  );

  return (
    <NotificationsContext.Provider value={value}>
      {children}
    </NotificationsContext.Provider>
  );
}

export function useNotificationsContext() {
  const context = useContext(NotificationsContext);
  if (!context) {
    throw new Error(
      'useNotificationsContext must be used within a NotificationsProvider'
    );
  }
  return context;
}
