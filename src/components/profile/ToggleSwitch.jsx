import { useEffect, useState } from 'react';

/**
 * Accessible pill switch used for client-side preferences.
 * Controlled through `checked` + `onChange(nextChecked)`.
 */
export function ToggleSwitch({ id, checked, onChange, disabled = false, ariaLabel }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!busy) return undefined;
    const timer = setTimeout(() => setBusy(false), 450);
    return () => clearTimeout(timer);
  }, [busy]);

  useEffect(() => {
    if (!error) return undefined;
    const timer = setTimeout(() => setError(false), 900);
    return () => clearTimeout(timer);
  }, [error]);

  const handleChange = (event) => {
    const next = event.target.checked;
    try {
      onChange?.(next);
      setBusy(true);
    } catch {
      // Keep the switch in sync with the stored value if saving failed.
      setError(true);
    }
  };

  return (
    <label
      className={`cf-toggle${error ? ' is-error' : ''}${
        disabled ? ' is-disabled' : ''
      }`}
      htmlFor={id}
    >
      <input
        id={id}
        type="checkbox"
        role="switch"
        className="cf-toggle__input"
        checked={Boolean(checked)}
        onChange={handleChange}
        disabled={disabled}
        aria-label={ariaLabel}
      />
      <span className="cf-toggle__track" aria-hidden="true">
        <span className={`cf-toggle__thumb${busy ? ' is-busy' : ''}`} />
      </span>
    </label>
  );
}
