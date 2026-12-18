import { Info, ShieldCheck } from 'lucide-react';
import { SettingsRow, SettingsSection } from './SettingsSection';
import { ToggleSwitch } from './ToggleSwitch';

/**
 * Account section.
 *
 * Everything shown here comes either from the API profile record or from the
 * project's documented API surface. Features that would need endpoints that do
 * not exist (password change, sessions, sign out, language) are listed as
 * explicitly unavailable instead of being rendered as fake controls.
 */
export function AccountSection({
  profile,
  resolvedId,
  syncedAt,
  compactTaskView,
  onCompactChange,
}) {
  const lastSyncedLabel = syncedAt
    ? new Date(syncedAt).toLocaleString(undefined, {
        dateStyle: 'medium',
        timeStyle: 'short',
      })
    : 'Not synced yet';

  const recordId = resolvedId ?? profile?.id ?? '1';

  return (
    <SettingsSection
      id="account"
      icon={<ShieldCheck size={17} strokeWidth={1.9} />}
      title="Account"
      description="Manage your account information and study preferences."
    >
      <div className="cf-settings-rows">
        

        <SettingsRow
          id="account-synced"
          title="Last synced with server"
          description="Your profile information is up to date."
        >
          <span className="cf-muted-pill">{lastSyncedLabel}</span>
        </SettingsRow>

        <SettingsRow
          id="pref-compactTaskView"
          title="Compact task view"
          description="Show the task list with denser rows on the Tasks page."
          tag="Changes the Tasks page layout"
        >
          <ToggleSwitch
            id="pref-compactTaskView"
            checked={compactTaskView}
            onChange={onCompactChange}
            ariaLabel="Toggle compact task view"
          />
        </SettingsRow>
      </div>

      
        
        <div>
          
        </div>
      
    </SettingsSection>
  );
}
