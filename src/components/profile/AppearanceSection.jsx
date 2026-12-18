import { Loader2, Moon, Sun } from 'lucide-react';
import { SettingsRow, SettingsSection } from './SettingsSection';

const THEME_OPTIONS = [
  { value: 'light', label: 'Light', icon: Sun, description: 'Soft pink daylight theme' },
  { value: 'dark', label: 'Dark', icon: Moon, description: 'Low-light plum theme' },
];

/**
 * Appearance settings.
 * The theme lives in AppContext (applied to <html data-theme> and stored in
 * localStorage) and is also written to the API record (`/profile/:id` → `theme`).
 */
export function AppearanceSection({
  theme,
  onThemeChange,
  savingTheme,
  locked = false,
  themeOutOfSync = false,
  onSaveThemeToProfile,
  themeError,
  onRetrySave,
}) {
  const disabled = savingTheme || locked;

  return (
    <SettingsSection
      id="appearance"
      icon={<Sun size={17} strokeWidth={1.9} />}
      title="Appearance"
      description="Choose how StudyFlow looks. Your choice is saved to your profile and applied straight away."
    >
      <div className="cf-theme-options" role="radiogroup" aria-label="Theme">
        {THEME_OPTIONS.map(({ value, label, icon: Icon, description }) => {
          const isActive = theme === value;
          return (
            <button
              key={value}
              type="button"
              role="radio"
              aria-checked={isActive}
              className={`cf-theme-option${isActive ? ' is-active' : ''}`}
              onClick={() => onThemeChange?.(value)}
              disabled={disabled}
            >
              <span className="cf-theme-option__preview" data-preview={value} aria-hidden="true">
                <span className="cf-theme-option__preview-bar" />
                <span className="cf-theme-option__preview-line" />
                <span className="cf-theme-option__preview-line short" />
              </span>
              <span className="cf-theme-option__text">
                <span className="cf-theme-option__label">
                  <Icon size={15} strokeWidth={2} aria-hidden="true" />
                  {label}
                </span>
                <span className="cf-theme-option__description">{description}</span>
              </span>
              {isActive ? <span className="cf-theme-option__check">Active</span> : null}
            </button>
          );
        })}
      </div>

      {savingTheme ? (
        <p className="cf-settings-inline-status" role="status" aria-live="polite">
          <Loader2 size={14} strokeWidth={2.2} className="cf-spin" aria-hidden="true" />
          Saving your theme preference…
        </p>
      ) : null}

      {themeError ? (
        <div className="cf-settings-inline-error" role="alert">
          <span>{themeError}</span>
          {onRetrySave ? (
            <button type="button" className="btn-link" onClick={onRetrySave}>
              Retry
            </button>
          ) : null}
        </div>
      ) : null}

      {themeOutOfSync && !savingTheme ? (
        <div className="cf-settings-inline-status cf-settings-inline-status--pending" role="status">
          <span>
            You switched to <strong>{theme} mode</strong> from the header, so your profile record
            still says {theme === 'dark' ? 'light' : 'dark'} mode.
          </span>
          <button
            type="button"
            className="btn-link"
            onClick={onSaveThemeToProfile}
            disabled={disabled}
          >
            Save to profile
          </button>
        </div>
      ) : null}

      
    </SettingsSection>
  );
}
