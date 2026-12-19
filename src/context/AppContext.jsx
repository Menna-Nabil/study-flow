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

function readStoredTheme() {
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === 'dark' || stored === 'light') return { theme: stored, stored: true };
  } catch {
  }
  return { theme: 'light', stored: false };
}

export function AppProvider({ children }) {
  const [student, setStudent] = useState({
    fullName: '',
    initials: '',
    email: '',
    university: '',
    major: '',
    academicYear: '',
    studentId: '',
    semester: '',
  });

  const [initialTheme] = useState(readStoredTheme);
  const [theme, setTheme] = useState(initialTheme.theme);
  const themeLockedRef = useRef(initialTheme.stored);
  const [preferences, setPreferences] = useState(readPreferences);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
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
      });
    return () => {
      active = false;
    };
  }, []);

  const normalizeTheme = (value) => (value === 'dark' ? 'dark' : 'light');

  const applyTheme = useCallback((nextTheme) => {
    themeLockedRef.current = true;
    setTheme(normalizeTheme(nextTheme));
  }, []);

  const syncThemeFromServer = useCallback((nextTheme) => {
    if (themeLockedRef.current) return;
    setTheme(normalizeTheme(nextTheme));
  }, []);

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