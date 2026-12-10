import { useAppContext } from '../context';

export function ProfileSettings() {
  const { student, theme, toggleTheme, preferences, updatePreference } =
    useAppContext();

  return (
    <section>
      <div className="page-header">
        <div>
          <h1 className="page-title">Profile &amp; Settings</h1>
          <p className="page-subtitle">
            Manage your personal information and app preferences.
          </p>
        </div>
      </div>

      <div className="card" style={{ marginBottom: '1rem' }}>
        <h3>Profile information</h3>
        <p>
          <strong>Full name:</strong> {student.fullName}
        </p>
        <p>
          <strong>Email:</strong> {student.email}
        </p>
        <p>
          <strong>University:</strong> {student.university}
        </p>
        <p>
          <strong>Major:</strong> {student.major} ({student.academicYear})
        </p>
      </div>

      <div className="card">
        <h3>Preferences</h3>
        <label className="checkbox-row">
          <input
            type="checkbox"
            checked={theme === 'dark'}
            onChange={toggleTheme}
          />
          <span>Dark mode</span>
        </label>
        <label className="checkbox-row">
          <input
            type="checkbox"
            checked={preferences.compactTaskView}
            onChange={(e) =>
              updatePreference('compactTaskView', e.target.checked)
            }
          />
          <span>Compact task view</span>
        </label>
        <label className="checkbox-row">
          <input
            type="checkbox"
            checked={preferences.deadlineReminders}
            onChange={(e) =>
              updatePreference('deadlineReminders', e.target.checked)
            }
          />
          <span>Deadline reminders</span>
        </label>
      </div>
    </section>
  );
}
