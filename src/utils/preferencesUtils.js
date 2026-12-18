/**
 * Client-side study preferences (User Profile & Settings module).
 *
 * The MockAPI `/profile` record only stores `id, name, email, major,
 * university, theme`, so study preferences are kept in the browser. This file
 * holds the storage helpers as pure functions (unit-testable with Node).
 */

export const PREFERENCES_STORAGE_KEY = 'campusflow:preferences';

export const DEFAULT_PREFERENCES = {
  compactTaskView: false,
  deadlineReminders: true,
  weeklySummary: true,
  courseUpdates: true,
};

/** Only the known boolean keys are kept, so stale data cannot break the UI. */
export function normalizePreferences(raw) {
  const safe = { ...DEFAULT_PREFERENCES };
  if (!raw || typeof raw !== 'object') return safe;

  Object.keys(DEFAULT_PREFERENCES).forEach((key) => {
    if (typeof raw[key] === 'boolean') safe[key] = raw[key];
  });
  return safe;
}

/** Read preferences from browser storage (falls back to the defaults). */
export function readPreferences(storage) {
  const store = storage ?? (typeof window !== 'undefined' ? window.localStorage : null);
  if (!store) return { ...DEFAULT_PREFERENCES };

  try {
    const parsed = JSON.parse(store.getItem(PREFERENCES_STORAGE_KEY) || 'null');
    return normalizePreferences(parsed);
  } catch {
    return { ...DEFAULT_PREFERENCES };
  }
}

/** Persist preferences; returns false when storage is unavailable/blocked. */
export function writePreferences(preferences, storage) {
  const store = storage ?? (typeof window !== 'undefined' ? window.localStorage : null);
  if (!store) return false;

  try {
    store.setItem(PREFERENCES_STORAGE_KEY, JSON.stringify(normalizePreferences(preferences)));
    return true;
  } catch {
    return false;
  }
}

/**
 * Group a notification into the preference that controls it.
 * The API records have no `type` field, so the title/message text is used.
 */
export function categorizeNotification(notification) {
  const text = `${notification?.title ?? ''} ${notification?.message ?? ''}`.toLowerCase();

  if (/course|subject|enrolled|module/.test(text)) return 'courseUpdates';
  if (/due|deadline|overdue|reminder|tomorrow|today/.test(text)) return 'deadlineReminders';
  return 'taskUpdates';
}

/**
 * Decide whether a notification should be visible with the given preferences.
 * `taskUpdates` has no switch of its own – it follows the course switch, so
 * turning "Course updates" off hides every automatic app notification.
 */
export function isNotificationVisible(notification, preferences) {
  const prefs = normalizePreferences(preferences);
  const category = categorizeNotification(notification);

  if (category === 'deadlineReminders') return prefs.deadlineReminders;
  if (category === 'courseUpdates') return prefs.courseUpdates;
  return prefs.courseUpdates;
}
