import { useCallback, useEffect, useRef, useState } from 'react';
import { CheckCircle2, RefreshCw, Settings, UserRound } from 'lucide-react';
import { ErrorState, SkeletonLoader } from '../components/common';
import { isThemeInSync } from '../utils/profileUtils';
import {
  AccountSection,
  AppearanceSection,
  NotificationPreferencesSection,
  ProfileForm,
  ProfileSummaryCard,
  SettingsSection,
} from '../components/profile';
import './ProfileSettings.css';
import { useAppContext } from '../context';
import { useProfile } from '../hooks';

/** Toast-style banner shared by the profile form and the theme switch. */
function FeedbackBanner({ feedback, onDismiss }) {
  if (!feedback) return null;

  const isError = feedback.type === 'error';

  return (
    <div
      className={`cf-profile-feedback ${isError ? 'is-error' : 'is-success'}`}
      role={isError ? 'alert' : 'status'}
      aria-live="polite"
    >
      <span className="cf-profile-feedback__text">
        {isError ? null : (
          <CheckCircle2 size={16} strokeWidth={2.2} aria-hidden="true" />
        )}
        <span>{feedback.message}</span>
      </span>
      <button type="button" className="btn-link" onClick={onDismiss}>
        Dismiss
      </button>
    </div>
  );
}

/**
 * User Profile & Settings page (route `/profile`).
 *
 * Data flow:
 *  - `useProfile` fetches `GET /profile/:id` (using the id returned by the API)
 *    and pushes the record into AppContext (`student`) so the Sidebar / Header /
 *    Dashboard stay in sync.
 *  - Saving sends `PUT /profile/:id`, then re-reads the record from the API.
 *  - Light/dark theme comes from AppContext, is persisted to localStorage there
 *    and written to the API record (`theme`).
 *  - Study preferences (compact task view, notifications, weekly summary) live
 *    in AppContext and are applied by TasksList, NotificationsPopover and
 *    Dashboard – this page only edits them.
 */
export function ProfileSettings() {
  const { theme, setTheme, preferences, updatePreference, resetPreferences } = useAppContext();
  const {
    profile,
    loading,
    error,
    isEmpty,
    lastSyncedAt,
    getResolvedId,
    refetch,
    saveProfile,
    isWriteInFlight,
  } = useProfile();

  const [savingProfile, setSavingProfile] = useState(false);
  const [savingTheme, setSavingTheme] = useState(false);
  const [feedback, setFeedback] = useState(null);

  // The theme currently applied in the app (see AppContext) – the header
  // toggle and this page both change it.
  const appliedThemeRef = useRef(theme);

  useEffect(() => {
    appliedThemeRef.current = theme;
  }, [theme]);

  const busy = savingProfile || savingTheme;

  // Auto-dismiss success messages after a few seconds (errors stay visible).
  useEffect(() => {
    if (!feedback || feedback.type === 'error') return undefined;
    const timer = setTimeout(() => setFeedback(null), 4000);
    return () => clearTimeout(timer);
  }, [feedback]);

  const pushFeedback = useCallback((type, message) => {
    setFeedback({ type, message });
  }, []);

  /**
   * Save theme + profile fields together. Puts the new theme first in the
   * object so the API result matches what the student sees after a reload.
   */
  const persistProfile = useCallback(
    async (values, nextTheme) => {
      // Only the documented MockAPI fields are sent. `name` is also kept on
      // the `student` object so the header / sidebar initials stay in sync.
      const payload = {
        theme: nextTheme,
        name: values.name ?? '',
        fullName: values.name ?? '',
        email: values.email ?? '',
        university: values.university ?? '',
        major: values.major ?? '',
      };
      return saveProfile(payload);
    },
    [saveProfile]
  );

  /** Save the four editable profile fields. Throws so ProfileForm stays in sync. */
  const handleSaveProfile = useCallback(
    async (values) => {
      if (busy || isWriteInFlight()) return;

      setSavingProfile(true);
      setFeedback(null);

      try {
        const saved = await persistProfile(values, appliedThemeRef.current);
        if (saved) {
          pushFeedback('success', 'Profile updated successfully.');
        }
      } catch (saveError) {
        pushFeedback('error', saveError?.message || 'Unable to save your profile.');
        throw saveError;
      } finally {
        setSavingProfile(false);
      }
    },
    [busy, isWriteInFlight, persistProfile, pushFeedback]
  );

  /**
   * Write a theme to the profile record. `rollbackTheme` is the value to
   * restore if the request fails (same as `nextTheme` when we are only syncing
   * a theme that is already applied).
   */
  const persistTheme = useCallback(
    async (nextTheme, rollbackTheme) => {
      setSavingTheme(true);
      setFeedback(null);

      try {
        const saved = await persistProfile(profile, nextTheme);
        if (saved) {
          pushFeedback('success', `Appearance updated to ${nextTheme} mode.`);
        }
      } catch (themeSaveError) {
        // Roll back so the UI never claims a preference the server rejected.
        setTheme(rollbackTheme);
        pushFeedback('error', themeSaveError?.message || 'Unable to save your theme preference.');
      } finally {
        setSavingTheme(false);
      }
    },
    [persistProfile, profile, pushFeedback, setTheme]
  );

  /** Apply a theme instantly, then persist it on the profile record. */
  const handleThemeChange = useCallback(
    async (nextTheme) => {
      const previousTheme = appliedThemeRef.current;
      if (nextTheme === previousTheme || busy || !profile || isWriteInFlight()) return;

      // Optimistic UI: the whole app switches theme immediately (and AppContext
      // stores it in localStorage), then we persist it on the API record.
      setTheme(nextTheme);
      await persistTheme(nextTheme, previousTheme);
    },
    [busy, isWriteInFlight, persistTheme, profile, setTheme]
  );

  /** True when the theme was changed elsewhere (header button) and not saved yet. */
  const themeOutOfSync = Boolean(profile) && !isThemeInSync(theme, profile.theme);

  /**
   * Push the theme that is already applied (e.g. chosen from the header
   * button) to the profile record, without changing the UI.
   */
  const handleSaveThemeToProfile = useCallback(() => {
    if (!themeOutOfSync || busy || !profile || isWriteInFlight()) return;
    persistTheme(theme, theme);
  }, [busy, isWriteInFlight, persistTheme, profile, theme, themeOutOfSync]);

  const handleRetryThemeSave = useCallback(() => {
    if (busy || !profile || isWriteInFlight()) return;
    persistTheme(appliedThemeRef.current, appliedThemeRef.current);
  }, [busy, isWriteInFlight, persistTheme, profile]);

  // ---------------------------------------------------------------- loading
  if (loading && !profile) {
    return (
      <section className="page-container cf-profile-page" aria-busy="true">
        <div className="cf-profile-header">
          <div>
            <h1 className="cf-profile-header__title">Profile &amp; Settings</h1>
            <p className="cf-profile-header__subtitle">Loading your account details…</p>
          </div>
        </div>
        <div className="card cf-profile-skeleton" aria-label="Loading profile">
          <div className="cf-profile-skeleton__avatar" />
          <div className="cf-profile-skeleton__lines">
            <div className="skeleton-line" />
            <div className="skeleton-line" />
            <div className="skeleton-line short" />
          </div>
        </div>
        <SkeletonLoader rows={5} />
      </section>
    );
  }

  // ------------------------------------------------------------------ error
  if (error && !profile) {
    return (
      <section className="page-container cf-profile-page">
        <div className="cf-profile-header">
          <div>
            <h1 className="cf-profile-header__title">Profile &amp; Settings</h1>
            <p className="cf-profile-header__subtitle">
              We could not load your account information.
            </p>
          </div>
        </div>
        <ErrorState message={error} onRetry={refetch} />
        <p className="cf-profile-error-hint">
          The page is safe to reload — nothing was changed on the server.
        </p>
      </section>
    );
  }

  // -------------------------------------------------------- empty / no data
  if (isEmpty || !profile) {
    return (
      <section className="page-container cf-profile-page">
        <div className="cf-profile-header">
          <div>
            <h1 className="cf-profile-header__title">Profile &amp; Settings</h1>
            <p className="cf-profile-header__subtitle">
              No profile information was returned by the server.
            </p>
          </div>
        </div>
        <div className="state-box">
          <h3>No profile information yet</h3>
          <p>
            The StudyFlow API did not return a profile record for this account, so there is
            nothing to display or edit. Load it again to retry the request.
          </p>
          <button type="button" className="btn btn-primary" onClick={refetch}>
            <RefreshCw size={15} strokeWidth={2} aria-hidden="true" />
            <span>Reload profile</span>
          </button>
        </div>
      </section>
    );
  }

  // ------------------------------------------------------------------ ready
  return (
    <section className="page-container cf-profile-page" aria-labelledby="profile-page-heading">
      <div className="cf-profile-header">
        <div>
          <h1 id="profile-page-heading" className="cf-profile-header__title">
            Profile &amp; Settings
          </h1>
          <p className="cf-profile-header__subtitle">
            Manage your student details, appearance and study preferences.
          </p>
        </div>

        <button
          type="button"
          className="btn btn-secondary"
          onClick={refetch}
          disabled={loading || busy}
          title={busy ? 'Wait for the current save to finish' : undefined}
        >
          <RefreshCw
            size={15}
            strokeWidth={2}
            className={loading ? 'cf-spin' : undefined}
            aria-hidden="true"
          />
          <span>{loading ? 'Refreshing…' : busy ? 'Saving…' : 'Refresh'}</span>
        </button>
      </div>

      <FeedbackBanner feedback={feedback} onDismiss={() => setFeedback(null)} />

      {/* A refresh failed but we still have the last good profile on screen. */}
      {error && profile ? (
        <div className="cf-profile-feedback is-error" role="alert">
          <span className="cf-profile-feedback__text">
            <span>{error}</span>
          </span>
          <button type="button" className="btn-link" onClick={refetch} disabled={busy}>
            Retry
          </button>
        </div>
      ) : null}

      <div className="cf-profile-layout">
        <aside className="cf-profile-aside">
          <ProfileSummaryCard profile={profile} lastSyncedAt={lastSyncedAt} />
        </aside>

        <div className="cf-profile-main">
          <SettingsSection
            id="personal-info"
            icon={<UserRound size={17} strokeWidth={1.9} />}
            title="Personal information"
            description="These are the fields the StudyFlow API stores for your profile."
          >
            <ProfileForm
              profile={profile}
              saving={savingProfile}
              locked={savingTheme}
              onSave={handleSaveProfile}
              onCancel={() => setFeedback(null)}
            />
          </SettingsSection>

          <AppearanceSection
            theme={theme}
            onThemeChange={handleThemeChange}
            savingTheme={savingTheme}
            locked={savingProfile}
            themeOutOfSync={themeOutOfSync}
            onSaveThemeToProfile={handleSaveThemeToProfile}
            themeError={null}
            onRetrySave={handleRetryThemeSave}
          />

          <NotificationPreferencesSection
            preferences={preferences}
            onChange={updatePreference}
            onReset={resetPreferences}
          />

          <AccountSection
            profile={profile}
            resolvedId={getResolvedId()}
            syncedAt={lastSyncedAt}
            compactTaskView={preferences.compactTaskView}
            onCompactChange={(next) => updatePreference('compactTaskView', next)}
            onResetPreferences={resetPreferences}
          />
        </div>
      </div>

      <p className="cf-profile-footer-note">
        <Settings size={14} strokeWidth={2} aria-hidden="true" />
        <span>
          StudyFlow · Your personal study space
          
        </span>
      </p>
    </section>
  );
}
