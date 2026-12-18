import { getInitials } from '../../utils/profileUtils';

/**
 * Big initials avatar used on the Profile & Settings page.
 * Reuses the app's `.avatar-circle` colours through the `cf-profile-avatar`
 * modifier so it matches the sidebar / header avatars.
 */
export function ProfileAvatar({ name, size = 'lg' }) {
  const initials = getInitials(name);

  return (
    <span
      className={`avatar-circle cf-profile-avatar cf-profile-avatar--${size}`}
      role="img"
      aria-label={name ? `${name}'s avatar` : 'Profile avatar'}
    >
      {initials}
    </span>
  );
}
