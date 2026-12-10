import { useEffect } from 'react';

/**
 * Invoke handler when clicking outside the referenced element (useful for popovers/dropdowns).
 * @param {import('react').RefObject<HTMLElement | null>} ref
 * @param {() => void} handler
 * @param {boolean} [active=true]
 */
export function useClickOutside(ref, handler, active = true) {
  useEffect(() => {
    if (!active) return undefined;

    const listener = (event) => {
      if (!ref.current || ref.current.contains(event.target)) return;
      handler();
    };

    document.addEventListener('mousedown', listener);
    return () => document.removeEventListener('mousedown', listener);
  }, [ref, handler, active]);
}
