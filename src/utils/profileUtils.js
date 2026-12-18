/**
 * Helpers for the current user's profile (User Profile & Settings module).
 * Pure functions only – easy to read and to unit test.
 */

/** Build up to two initials from a full name, e.g. "Lilia Mahmoud" -> "LM". */
export function getInitials(name) {
  const parts = String(name || '')
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  if (parts.length === 0) return 'SF';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

/** A value counts as missing when it is empty or a MockAPI placeholder. */
export function isMissingValue(value) {
  const text = String(value ?? '').trim().toLowerCase();
  return text === '' || text === 'null' || text === 'undefined' || text === 'n/a';
}

/** Normalise an API record id (string or number) into a trimmed string, or null. */
export function normalizeId(id) {
  if (id === null || id === undefined) return null;
  const text = String(id).trim();
  return text === '' ? null : text;
}

/**
 * Id that must be used for follow-up GET/PUT requests: the id of the record the
 * API actually returned, falling back to the requested id when nothing was
 * resolved yet.
 */
export function resolveProfileId({ requestedId = '1', record } = {}) {
  const resolved = normalizeId(record?.id);
  return resolved ?? normalizeId(requestedId) ?? '1';
}

/**
 * Decide which record is the current user's profile.
 * `direct` is the response of `GET /profile/:requestedId` (may be null when that
 * id does not exist); `collection` is the response of `GET /profile`.
 * The returned record always keeps the id the API gave it, so EVERY later
 * request targets that id instead of the originally requested one.
 */
export function resolveProfileRecord({ direct = null, collection = [] } = {}) {
  if (direct && typeof direct === 'object' && !Array.isArray(direct)) {
    const id = normalizeId(direct.id);
    if (id) return { ...direct, id, usedFallback: false };
  }

  const records = Array.isArray(collection) ? collection : collection?.data;
  if (Array.isArray(records) && records.length > 0) {
    const first = records[0];
    const id = normalizeId(first?.id);
    if (first && typeof first === 'object') {
      return { ...first, id, usedFallback: true };
    }
  }

  return null;
}

/**
 * Map the raw API record onto the shape the app already uses for `student`
 * (Sidebar/Header read `fullName`, `initials` and `major`).
 */
export function normalizeProfile(raw) {
  if (!raw || typeof raw !== 'object') return null;

  const name = typeof raw.name === 'string' ? raw.name.trim() : '';

  return {
    ...raw,
    id: normalizeId(raw.id),
    name,
    fullName: name,
    initials: getInitials(name),
    email: typeof raw.email === 'string' ? raw.email.trim() : '',
    major: typeof raw.major === 'string' ? raw.major.trim() : '',
    university: typeof raw.university === 'string' ? raw.university.trim() : '',
    theme: raw.theme === 'dark' ? 'dark' : 'light',
  };
}

/** How many of the editable profile fields the API actually returned. */
export function getProfileCompleteness(profile) {
  const fields = ['name', 'email', 'university', 'major'];
  if (!profile) return { filled: 0, total: fields.length, percent: 0 };

  const filled = fields.filter((field) => !isMissingValue(profile[field])).length;
  return {
    filled,
    total: fields.length,
    percent: Math.round((filled / fields.length) * 100),
  };
}

/** Turn an API / network error into a message a student can understand. */
export function describeProfileError(error, fallback = 'Something went wrong. Please try again.') {
  if (!error) return fallback;

  const status = error.status ?? null;

  if (status === 401 || status === 403) {
    return 'Your session is no longer authorised. Please sign in again and retry.';
  }
  if (status === 404) {
    return 'We could not find your profile on the server.';
  }
  if (status >= 500) {
    return 'The StudyFlow server is having trouble right now. Please try again in a moment.';
  }
  if (
    error.isNetworkError ||
    /network error|failed to fetch|timeout|offline/i.test(error.message || '')
  ) {
    return "We couldn't reach the StudyFlow server. Check your internet connection and try again.";
  }

  return error.message || fallback;
}

/** Email format used by the profile form (name@university.edu). */
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const EMPTY_PROFILE_VALUES = { name: '', email: '', university: '', major: '' };
/** Build the editable values object from an API profile record. */
export function toFormValues(profile) {
  if (!profile) return { ...EMPTY_PROFILE_VALUES };
  return {
    name: profile.name ?? '',
    email: profile.email ?? '',
    university: profile.university ?? '',
    major: profile.major ?? '',
  };
}

/** Validate every field; returns an object of messages ({} means valid). */
export function validateProfileForm(values) {
  const errors = {};
  const clean = {
    name: String(values.name ?? '').trim(),
    email: String(values.email ?? '').trim(),
    university: String(values.university ?? '').trim(),
    major: String(values.major ?? '').trim(),
  };

  if (!clean.name) {
    errors.name = 'Full name is required.';
  } else if (clean.name.length < 2) {
    errors.name = 'Please enter at least 2 characters.';
  }

  if (!clean.email) {
    errors.email = 'Email address is required.';
  } else if (!EMAIL_PATTERN.test(clean.email)) {
    errors.email = 'Enter a valid email address, e.g. name@university.edu.';
  }

  if (!clean.university) {
    errors.university = 'University is required.';
  } else if (clean.university.length < 2) {
    errors.university = 'Please enter at least 2 characters.';
  }

  if (!clean.major) {
    errors.major = 'Major is required.';
  } else if (clean.major.length < 2) {
    errors.major = 'Please enter at least 2 characters.';
  }

  return errors;
}


/* ------------------------------------------------------------------ theme */

/** Only 'light' and 'dark' are valid themes; anything else falls back to light. */
export function normalizeThemeValue(theme) {
  return theme === 'dark' ? 'dark' : 'light';
}

/** Label shown on the profile summary badge for the ACTIVE theme. */
export function getThemeLabel(theme) {
  return normalizeThemeValue(theme) === 'dark' ? 'Dark mode' : 'Light mode';
}

/**
 * True when the theme applied in the app matches the one stored on the API
 * profile record. Used to show the "Save to profile" hint instead of silently
 * reverting a theme the student picked.
 */
export function isThemeInSync(activeTheme, recordTheme) {
  return normalizeThemeValue(activeTheme) === normalizeThemeValue(recordTheme);
}
