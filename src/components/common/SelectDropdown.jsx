import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';

/**
 * Reusable custom dropdown matching Campus Flow's pink-bordered menu design.
 */
export function SelectDropdown({
  id,
  value,
  options = [],
  onChange,
  ariaLabel,
  placeholder = 'Select...',
}) {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef(null);

  const normalizedOptions = options.map((opt) =>
    typeof opt === 'string' ? { value: opt, label: opt } : opt
  );
  const selectedOption =
    normalizedOptions.find((opt) => String(opt.value) === String(value)) ?? null;

  useEffect(() => {
    if (!open) return undefined;

    const handleOutsideClick = (event) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  return (
    <div ref={wrapperRef} className="cf-select-wrap">
      <button
        id={id}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={ariaLabel}
        className={`cf-select-trigger${open ? ' is-open' : ''}`}
        onClick={() => setOpen((prev) => !prev)}
      >
        <span className="cf-select-value">
          {selectedOption?.label ?? placeholder}
        </span>
        <ChevronDown
          size={16}
          strokeWidth={2}
          className="cf-select-chevron"
          aria-hidden="true"
        />
      </button>

      {open && (
        <ul role="listbox" aria-label={ariaLabel} className="cf-select-menu cf-select-menu--floating">
          {normalizedOptions.map((option) => {
            const isSelected = String(option.value) === String(value);
            return (
              <li
                key={option.value}
                role="option"
                aria-selected={isSelected}
                className={`cf-select-option${isSelected ? ' is-selected' : ''}`}
                onClick={() => {
                  onChange?.(option.value);
                  setOpen(false);
                }}
              >
                <span>{option.label}</span>
                {isSelected && (
                  <Check size={15} strokeWidth={2.5} aria-hidden="true" />
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
