import { BellRing, RotateCcw } from 'lucide-react';
import { SettingsRow, SettingsSection } from './SettingsSection';
import { ToggleSwitch } from './ToggleSwitch';

/**
 * The three switches map to real behaviour elsewhere in the app:
 *  - deadlineReminders → NotificationsPopover hides deadline notifications
 *  - weeklySummary     → Dashboard hides the Weekly summary card
 *  - courseUpdates     → NotificationsPopover hides course/task notifications
 */
const NOTIFICATION_OPTIONS = [
  {
    key: 'deadlineReminders',
    title: 'Deadline reminders',
    description:
      'Get notified about upcoming and overdue tasks.',
    
  },
   
  {
    key: 'courseUpdates',
    title: 'Course & task updates',
    description:
      'Receive notifications about changes to your courses and tasks.',

  },
];

/**
 * Study preferences. They live in AppContext (so every module reads the same
 * state) and are stored in localStorage by AppContext, because the MockAPI
 * profile record has no field for them.
 */
export function NotificationPreferencesSection({ preferences, onChange, onReset }) {
  return (
    <SettingsSection
      id="notifications"
      icon={<BellRing size={17} strokeWidth={1.9} />}
      title="Study preferences"
      description="Customize your reminders and notifications."
    >
      <div className="cf-settings-rows">
        {NOTIFICATION_OPTIONS.map((option) => (
          <SettingsRow
            key={option.key}
            id={`pref-${option.key}`}
            title={option.title}
            description={option.description}
            tag={option.effect}
          >
            <ToggleSwitch
              id={`pref-${option.key}`}
              checked={preferences[option.key]}
              onChange={(next) => onChange(option.key, next)}
              ariaLabel={`Toggle ${option.title.toLowerCase()}`}
            />
          </SettingsRow>
        ))}
      </div>

      <div className="cf-settings-footnote">
        <button type="button" className="btn btn-secondary btn-sm" onClick={onReset}>
          <RotateCcw size={14} strokeWidth={2} aria-hidden="true" />
          <span>Reset to defaults</span>
        </button>
        <p>
          Your preferences are applied automatically and saved on this device.
        </p>
      </div>
    </SettingsSection>
  );
}
