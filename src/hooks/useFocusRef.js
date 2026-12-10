import { useCallback, useEffect, useRef } from 'react';

/**
 * Reusable useRef focus helper.
 * Automatically focuses the attached element when `shouldFocus` is true.
 *
 * @param {boolean} [shouldFocus=false]
 */
export function useFocusRef(shouldFocus = false) {
  const ref = useRef(null);

  const focus = useCallback(() => {
    if (ref.current && typeof ref.current.focus === 'function') {
      ref.current.focus();
    }
  }, []);

  useEffect(() => {
    if (shouldFocus) {
      focus();
    }
  }, [shouldFocus, focus]);

  return { ref, focus };
}
