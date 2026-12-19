import { BadgeCheck, Mail, School, GraduationCap } from 'lucide-react';
import { ProgressBar } from '../common';
import { useAppContext } from '../../context';
import { formatRelativeTime } from '../../utils';
import {
  getProfileCompleteness,
  getThemeLabel,
  isMissingValue,
  normalizeThemeValue,
} from '../../utils/profileUtils';
import { ProfileAvatar } from './ProfileAvatar';

/** Small read-only row: icon + label + value (or a muted "not set" hint). */
function SummaryRow({ icon, label, value }) {
  const missing = isMissingValue(value);

  return (
    <li className="cf-profile-summary__row">
      <span className="cf-profile-summary__row-icon" aria-hidden="true">
        {icon}
      </span>
      <span className="cf-profile-summary__row-text">
        <small>{label}</small>
        <strong className={missing ? 'is-missing' : undefined}>
          {missing ? 'Not provided yet' : value}
        </strong>
      </span>
    </li>
  );
}

/**
 * Read-only summary card built from what the API returned for the current user
 * plus the theme that is ACTUALLY applied.
 *
 * The theme badge reads `theme` from AppContext (the single source of truth for
 * the active theme) instead of `profile.theme`, so it can never show a
 * contradictory value while the header toggle, a pending save, or a failed
 * request changed the applied theme.
 */
export function ProfileSummaryCard({ profile, lastSyncedAt }) {
  const { theme } = useAppContext();

  if (!profile) return null;

  const completeness = getProfileCompleteness(profile);
  const activeTheme = normalizeThemeValue(theme);
  const themeLabel = getThemeLabel(activeTheme);

  return (
    <section className="card cf-profile-summary" aria-labelledby="profile-summary-heading">
      <div className="cf-profile-summary__top">
        <ProfileAvatar name={profile.name} />
        <div className="cf-profile-summary__identity">
          <h2 id="profile-summary-heading" className="cf-profile-summary__name">
            {isMissingValue(profile.name) ? 'Unnamed student' : profile.name}
          </h2>
          <p className="cf-profile-summary__meta">
            {isMissingValue(profile.major) ? 'Major not set' : profile.major}
            {isMissingValue(profile.university) ? '' : ` · ${profile.university}`}
          </p>
          <span
            className="badge badge--course cf-profile-summary__badge"
            data-testid="profile-theme-badge"
            data-active-theme={activeTheme}
          >
            <BadgeCheck size={13} strokeWidth={2.2} aria-hidden="true" />
            {themeLabel}
          </span>
        </div>
      </div>

      <ul className="cf-profile-summary__rows">
        <SummaryRow
          icon={<Mail size={15} strokeWidth={1.9} />}
          label="Email address"
          value={profile.email}
        />
        <SummaryRow
          icon={<School size={15} strokeWidth={1.9} />}
          label="University"
          value={profile.university}
        />
        <SummaryRow
          icon={<GraduationCap size={15} strokeWidth={1.9} />}
          label="Major"
          value={profile.major}
        />
      </ul>

      <div className="cf-profile-summary__completeness">
        <ProgressBar
          value={completeness.filled}
          max={completeness.total}
          label="Profile completeness"
        />
        <p className="cf-profile-summary__hint">
          {completeness.filled} of {completeness.total} details saved in your account.
        </p>
      </div>

      {lastSyncedAt ? (
        <p className="cf-profile-summary__synced">
          Last synced {formatRelativeTime(lastSyncedAt).toLowerCase()}
        </p>
      ) : null}
    </section>
  );
}
