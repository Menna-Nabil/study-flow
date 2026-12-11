import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { SEED_NOTIFICATIONS } from '../data/mockData';
import { notificationsApi } from '../api'; // عدّلي المسار حسب مكان ملف notificationsApi

const NotificationsContext = createContext(null);

export function NotificationsProvider({ children }) {
  const [notifications, setNotifications] = useState(SEED_NOTIFICATIONS);
  const [loading, setLoading] = useState(true);

  const fetchNotifications = useCallback(async () => {
    setLoading(true);
    try {
      const response = await notificationsApi.getAll();
      const data = response?.data ?? response;
      if (Array.isArray(data)) {
        setNotifications(data);
      }
    } catch {
      // نبقي على SEED_NOTIFICATIONS في حالة فشل الطلب
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchNotifications();
  }, [fetchNotifications]);

  const unreadCount = useMemo(
    () => notifications.filter((item) => !item.read).length,
    [notifications]
  );

  const markAsRead = useCallback(async (id) => {
    setNotifications((prev) =>
      prev.map((item) => (item.id === id ? { ...item, read: true } : item))
    );

    try {
      await notificationsApi.markAsRead(id);
    } catch {
      // نبقي التحديث المحلي شغال
    }
  }, []);

  const markAllAsRead = useCallback(async () => {
    setNotifications((prev) => {
      const unreadItems = prev.filter((item) => !item.read);

      Promise.allSettled(
        unreadItems.map((item) => notificationsApi.markAsRead(item.id))
      );

      return prev.map((item) => ({ ...item, read: true }));
    });
  }, []);

  const createNotification = useCallback(async (payload) => {
    try {
      const response = await notificationsApi.create(payload);
      const created = response?.data ?? response;
      if (created) {
        setNotifications((prev) => [created, ...prev]);
      }
      return created;
    } catch {
      const fallbackItem = {
        id: Date.now().toString(),
        read: false,
        ...payload,
      };
      setNotifications((prev) => [fallbackItem, ...prev]);
      return fallbackItem;
    }
  }, []);

  const value = useMemo(
    () => ({
      notifications,
      unreadCount,
      loading,
      markAsRead,
      markAllAsRead,
      createNotification,
      refetchNotifications: fetchNotifications,
    }),
    [
      notifications,
      unreadCount,
      loading,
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