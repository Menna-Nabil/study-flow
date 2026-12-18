import { useCallback, useEffect, useRef, useState } from 'react';
import { profileApi } from '../api';
import { useAppContext } from '../context';
import { describeProfileError, normalizeProfile, resolveProfileId } from '../utils/profileUtils';

/**
 * Loads the current user's profile from the API and keeps the app-wide
 * `student` slice (Sidebar / Header / Dashboard) in sync with it.
 *
 * @param {string} [profileId='1'] MockAPI record id the page starts with
 */
export function useProfile(profileId = '1') {
  const { setStudent, syncThemeFromServer, isThemeLocked } = useAppContext();

  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isEmpty, setIsEmpty] = useState(false);
  const [lastSyncedAt, setLastSyncedAt] = useState(null);

  // The id that the API actually returned. Every later GET/PUT uses this id.
  const resolvedIdRef = useRef(profileId);
  const requestIdRef = useRef(0);
  const writeInFlightRef = useRef(null);
  const mountedRef = useRef(true);

  // Latest context helpers, read inside async callbacks without re-creating them.
  const themeStateRef = useRef({ syncThemeFromServer, isThemeLocked });

  useEffect(() => {
    themeStateRef.current = { syncThemeFromServer, isThemeLocked };
  }, [syncThemeFromServer, isThemeLocked]);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      // Responses that arrive after unmount are ignored.
      requestIdRef.current += 1;
    };
  }, []);

  const applyProfile = useCallback(
    (record, { syncTheme = true } = {}) => {
      const normalized = normalizeProfile(record);
      if (!normalized) return null;

      // Every later GET/PUT must target the id the API returned.
      resolvedIdRef.current = resolveProfileId({
        requestedId: resolvedIdRef.current,
        record: normalized,
      });

      setProfile(normalized);
      // Sidebar, Header and the Dashboard hero read `student` from AppContext.
      setStudent(normalized);
      setLastSyncedAt(new Date().toISOString());

      // Theme precedence (see AppContext): the API record only sets the theme
      // while the student has not chosen one in this browser, so navigating
      // between pages never reverts a theme picked in the header or here.
      // Responses of a PUT use `syncTheme: false` and never touch the theme.
      if (syncTheme && normalized.theme) {
        themeStateRef.current.syncThemeFromServer(normalized.theme);
      }

      return normalized;
    },
    [setStudent]
  );

  /** Fetch the profile using the resolved id (also the "Try again" action). */
  const loadProfile = useCallback(async () => {
    const requestId = requestIdRef.current + 1;
    requestIdRef.current = requestId;

    setLoading(true);
    setError(null);
    setIsEmpty(false);

    try {
      const response = await profileApi.getCurrentProfile(resolvedIdRef.current);
      if (requestIdRef.current !== requestId) return null;

      const record = response?.data ?? response;
      const normalized = applyProfile(record);
      if (!normalized) {
        throw new Error('The server returned an empty profile');
      }
      return normalized;
    } catch (err) {
      if (requestIdRef.current !== requestId) return null;

      // No record on the server (e.g. /profile is empty) is an "empty" state,
      // not a failure – the student simply has nothing stored yet.
      if (err?.message === 'No profile found' || err?.status === 404) {
        setIsEmpty(true);
        return null;
      }

      setError(describeProfileError(err, 'Unable to load your profile.'));
      return null;
    } finally {
      if (mountedRef.current && requestIdRef.current === requestId) {
        setLoading(false);
      }
    }
  }, [applyProfile]);

  useEffect(() => {
    loadProfile();
  }, [loadProfile]);

  /**
   * Persist profile changes with `PUT /profile/:id` (using the id returned by
   * the API), then re-read the record so the page always shows stored data.
   * Throws a readable Error when the request fails.
   *
   * Only one write can be in flight: a second call while the first is pending
   * is rejected instead of racing it.
   */
  const saveProfile = useCallback(
    async (payload) => {
      if (writeInFlightRef.current) {
        throw new Error('A save is already in progress. Please wait a moment.');
      }

      writeInFlightRef.current = payload;
      const requestId = requestIdRef.current + 1;
      requestIdRef.current = requestId;

      try {
        // A refresh that was running when the save started must not overwrite
        // the result of this save.
        setLoading(false);

        const saved = await profileApi.updateProfile(resolvedIdRef.current, payload);
        const savedRecord = saved?.data ?? saved;

        // Refresh from the API; fall back to the PUT response if the follow-up
        // GET fails (the write itself already succeeded).
        let freshRecord = savedRecord;
        try {
          const refreshed = await profileApi.getCurrentProfile(resolvedIdRef.current);
          freshRecord = refreshed?.data ?? refreshed;
        } catch {
          freshRecord = savedRecord;
        }

        if (!mountedRef.current || requestIdRef.current !== requestId) return null;

        setError(null);
        // Do not let the save response overwrite a theme chosen in the header.
        return applyProfile(freshRecord, { syncTheme: false });
      } catch (err) {
        throw new Error(describeProfileError(err, 'Unable to save your profile.'));
      } finally {
        writeInFlightRef.current = null;
      }
    },
    [applyProfile]
  );

  const isWriteInFlight = () => Boolean(writeInFlightRef.current);

  return {
    profile,
    loading,
    error,
    isEmpty,
    lastSyncedAt,
    /** Id used for API writes (the id returned by the API). */
    getResolvedId: () => resolvedIdRef.current,
    refetch: loadProfile,
    saveProfile,
    isWriteInFlight,
  };
}
