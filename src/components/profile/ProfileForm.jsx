import { useEffect, useRef, useState } from 'react';
import {
  AtSign,
  Building2,
  GraduationCap,
  Loader2,
  RotateCcw,
  Save,
  UserRound,
} from 'lucide-react';
import { toFormValues, validateProfileForm } from '../../utils/profileUtils';

/** Field definitions driven by the fields the MockAPI `/profile` record has. */
const FIELDS = [
  {
    name: 'name',
    label: 'Full name',
    icon: UserRound,
    type: 'text',
    placeholder: 'e.g. Lilia Mahmoud',
    autoComplete: 'name',
    hint: 'Shown in the sidebar, header and dashboard greeting.',
    maxLength: 60,
  },
  {
    name: 'email',
    label: 'Email address',
    icon: AtSign,
    type: 'email',
    placeholder: 'e.g. name@university.edu',
    autoComplete: 'email',
    hint: 'Used for deadline reminders and account notices.',
    maxLength: 80,
  },
  {
    name: 'university',
    label: 'University',
    icon: Building2,
    type: 'text',
    placeholder: 'e.g. Cairo University',
    autoComplete: 'organization',
    hint: 'Appears on your student profile card.',
    maxLength: 60,
  },
  {
    name: 'major',
    label: 'Major',
    icon: GraduationCap,
    type: 'text',
    placeholder: 'e.g. Computer Science',
    autoComplete: 'off',
    hint: 'Your field of study.',
    maxLength: 60,
  },
];

/**
 * Controlled profile form.
 * `onSave(payload)` must return a promise – the form stays disabled while it
 * is pending and shows a muted hint when nothing has changed yet.
 */
export function ProfileForm({ profile, saving, locked = false, onSave, onCancel }) {
  const disabled = saving || locked;
  const initialValues = toFormValues(profile);

  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  // useRef focus helpers: the university input is focused automatically the
  // first time the record arrives, and any field can be focused on demand
  // (e.g. the first invalid field after a failed submit).
  const fieldRefs = useRef({});
  const hasFocusedUniversity = useRef(false);

  const focusField = (fieldName) => {
    const input = fieldRefs.current[fieldName];
    if (input && typeof input.focus === 'function') {
      input.focus();
      return true;
    }
    return false;
  };

  // `profile` is a fresh object after every load/save, so this key only changes
  // when the server record really changed – that is when we reset the form.
  const profileKey = JSON.stringify(initialValues);

  useEffect(() => {
    setValues(initialValues);
    setErrors({});
    setTouched({});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [profileKey]);

  // Auto-focus the University input once, as soon as the form is ready.
  useEffect(() => {
    if (hasFocusedUniversity.current || disabled) return;
    if (!initialValues.university && !initialValues.name) return;
    hasFocusedUniversity.current = true;
    focusField('university');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [disabled, profileKey]);

  const isDirty = FIELDS.some(
    (field) => String(values[field.name] ?? '').trim() !== String(initialValues[field.name] ?? '').trim()
  );

  const handleChange = (fieldName, value) => {
    const nextValues = { ...values, [fieldName]: value };
    setValues(nextValues);

    // Re-validate a field the student already touched so errors clear live.
    if (touched[fieldName]) {
      const nextErrors = validateProfileForm(nextValues);
      setErrors((prev) => ({ ...prev, [fieldName]: nextErrors[fieldName] }));
    }
  };

  const handleBlur = (fieldName) => {
    setTouched((prev) => ({ ...prev, [fieldName]: true }));
    const nextErrors = validateProfileForm(values);
    setErrors((prev) => ({ ...prev, [fieldName]: nextErrors[fieldName] }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (disabled) return;

    const nextErrors = validateProfileForm(values);
    setErrors(nextErrors);
    setTouched({ name: true, email: true, university: true, major: true });

    if (Object.keys(nextErrors).length > 0) {
      // Move focus to the first invalid field for keyboard / screen reader users.
      const firstInvalid = FIELDS.find((field) => nextErrors[field.name]);
      if (firstInvalid) {
        focusField(firstInvalid.name);
      }
      return;
    }

    if (!isDirty) return;

    try {
      await onSave({
        name: values.name.trim(),
        email: values.email.trim(),
        university: values.university.trim(),
        major: values.major.trim(),
      });
    } catch {
      // The page already shows the error banner; keeping the typed values in
      // the form lets the student retry without retyping anything.
    }
  };

  const handleCancel = () => {
    if (disabled) return;
    setValues(toFormValues(profile));
    setErrors({});
    setTouched({});
    onCancel?.();
  };

  const canSubmit = isDirty && !disabled;

  return (
    <form className="cf-profile-form" onSubmit={handleSubmit} noValidate>
      <div className="form-stack">
        {FIELDS.map(({ name, label, icon: Icon, type, placeholder, autoComplete, hint, maxLength }) => {
          const errorMessage = errors[name];
          const inputId = `profile-${name}`;
          const errorId = `${inputId}-error`;
          const hintId = `${inputId}-hint`;

          return (
            <div className="form-field cf-profile-field" key={name}>
              <label htmlFor={inputId} className="cf-profile-field__label">
                <Icon size={15} strokeWidth={1.9} aria-hidden="true" />
                {label}
                <span className="cf-profile-field__required" aria-hidden="true">
                  *
                </span>
              </label>

              <input
                id={inputId}
                name={name}
                ref={(element) => {
                  fieldRefs.current[name] = element;
                }}
                type={type}
                className={`cf-profile-input${errorMessage ? ' is-invalid' : ''}`}
                value={values[name]}
                placeholder={placeholder}
                autoComplete={autoComplete}
                maxLength={maxLength}
                disabled={disabled}
                required
                aria-invalid={Boolean(errorMessage)}
                aria-describedby={errorMessage ? `${errorId} ${hintId}` : hintId}
                onChange={(event) => handleChange(name, event.target.value)}
                onBlur={() => handleBlur(name)}
              />

              {errorMessage ? (
                <p id={errorId} className="cf-field-error" role="alert">
                  {errorMessage}
                </p>
              ) : (
                <p id={hintId} className="cf-field-hint">
                  {hint}
                </p>
              )}
            </div>
          );
        })}
      </div>

      <div className="cf-profile-form__footer">
        <p className="cf-profile-form__status" aria-live="polite">
          {locked && !saving
            ? 'A theme change is being saved…'
            : isDirty
              ? 'You have unsaved changes.'
              : 'Your details are up to date.'}
        </p>

        <div className="cf-profile-form__actions">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={handleCancel}
            disabled={disabled || !isDirty}
          >
            <RotateCcw size={15} strokeWidth={2} aria-hidden="true" />
            <span>Cancel</span>
          </button>

          <button type="submit" className="btn btn-primary" disabled={!canSubmit}>
            {saving ? (
              <>
                <Loader2 size={15} strokeWidth={2.2} className="cf-spin" aria-hidden="true" />
                <span>Saving…</span>
              </>
            ) : (
              <>
                <Save size={15} strokeWidth={2.2} aria-hidden="true" />
                <span>Save changes</span>
              </>
            )}
          </button>
        </div>
      </div>
    </form>
  );
}
