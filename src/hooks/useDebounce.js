import { useEffect, useState } from 'react';

/**
 * Debounce a rapidly changing value (e.g., search input).
 * @template T
 * @param {T} value
 * @param {number} [delay=250]
 * @returns {T}
 */
export function useDebounce(value, delay = 250) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}
