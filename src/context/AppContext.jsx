import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { profileApi } from '../api';
import { normalizeProfile } from '../utils/profileUtils';
import {
  readPreferences,
  writePreferences,
  DEFAULT_PREFERENCES,
  normalizePreferences,
} from '../utils/preferencesUtils';

const AppContext = createContext(null);

const THEME_STORAGE_KEY = 'campusflow:theme';

/**
 * Read the saved light/dark preference (safe when storage is unavailable).
 * `stored` tells whether this browser already has a preference of its own,
 * which decides if the API record may set the theme on load.
 */
function readStoredTheme() {
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === 'dark' || stored === 'light') return { theme: stored, stored: true };
  } catch {
    // localStorage can be blocked (private mode) – fall back to the default.
  }
  return { theme: 'light', stored: false };
}

export function AppProvider({ children }) {
  const [student, setStudent] = useState({
    fullName: 'Alex Morgan',
    initials: 'AM',
    email: 'alex.morgan@university.edu',
    university: 'State University',
    major: 'Computer Science',
    academicYear: 'Junior',
    studentId: 'STU-2026-1042',
    semester: 'Spring 2026',
  });

  const [initialTheme] = useState(readStoredTheme);
  const [theme, setTheme] = useState(initialTheme.theme);

  // Theme precedence:
  //  - A theme already stored in this browser, or one the student picked in
  //    this session, "locks" the theme so the API record can never revert it.
  //  - Only an unlocked theme (a brand-new browser with no saved value) may be
  //    set from the API record on the first profile load.
  const themeLockedRef = useRef(initialTheme.stored);

  // Study preferences live here so every module reads the same state.
  const [preferences, setPreferences] = useState(readPreferences);

  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage write errors – the theme still applies for this session.
    }
  }, [theme]);

  useEffect(() => {
    writePreferences(preferences);
  }, [preferences]);

  useEffect(() => {
    let active = true;
    profileApi
      .getCurrentProfile()
      .then((response) => {
        if (!active) return;
        const record = response?.data ?? response;
        const normalized = normalizeProfile(record);
        if (!normalized) return;
        setStudent((prev) => ({ ...prev, ...normalized }));
        if (normalized.theme && !themeLockedRef.current) {
          setTheme(normalized.theme === 'dark' ? 'dark' : 'light');
        }
      })
      .catch(() => {
        // Keep default fallback student if initial profile fetch fails
      });
    return () => {
      active = false;
    };
  }, []);

  const normalizeTheme = (value) => (value === 'dark' ? 'dark' : 'light');

  /** Theme chosen by the student (header button or Profile & Settings). */
  const applyTheme = useCallback((nextTheme) => {
    themeLockedRef.current = true;
    setTheme(normalizeTheme(nextTheme));
  }, []);

  /** Theme read from the API profile record – never overrides a locked theme. */
  const syncThemeFromServer = useCallback((nextTheme) => {
    if (themeLockedRef.current) return;
    setTheme(normalizeTheme(nextTheme));
  }, []);

  /** True once the student (or a saved value) owns the theme. */
  const isThemeLocked = useCallback(() => themeLockedRef.current, []);

  const toggleTheme = useCallback(() => {
    themeLockedRef.current = true;
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  const updatePreference = useCallback((key, value) => {
    if (!(key in DEFAULT_PREFERENCES)) return;
    setPreferences((prev) => ({ ...prev, [key]: Boolean(value) }));
  }, []);

  const resetPreferences = useCallback(() => {
    setPreferences({ ...DEFAULT_PREFERENCES });
  }, []);

  /** Replace every preference at once (used when loading saved values). */
  const setAllPreferences = useCallback((next) => {
    setPreferences(normalizePreferences(next));
  }, []);

  const value = useMemo(
    () => ({
      student,
      setStudent,
      theme,
      setTheme: applyTheme,
      applyTheme,
      syncThemeFromServer,
      isThemeLocked,
      toggleTheme,
      preferences,
      updatePreference,
      resetPreferences,
      setAllPreferences,
      mobileSidebarOpen,
      setMobileSidebarOpen,
    }),
    [
      student,
      theme,
      applyTheme,
      syncThemeFromServer,
      isThemeLocked,
      toggleTheme,
      preferences,
      updatePreference,
      resetPreferences,
      setAllPreferences,
      mobileSidebarOpen,
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
}
