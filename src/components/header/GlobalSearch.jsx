import { useRef, useState } from 'react';
import { useClickOutside, useDebounce } from '../../hooks';

/**
 * Global header search input with live dropdown results placeholder.
 */
export function GlobalSearch({ onSelectResult }) {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);
  const debouncedQuery = useDebounce(query, 200);

  useClickOutside(containerRef, () => setIsOpen(false), isOpen);

  return (
    <div ref={containerRef} className="header-search">
      <input
        type="search"
        className="search-input"
        placeholder="Search courses, tasks, or notes..."
        value={query}
        onFocus={() => setIsOpen(true)}
        onChange={(e) => {
          setQuery(e.target.value);
          setIsOpen(true);
        }}
        aria-label="Search courses, tasks, or notes"
      />
      {isOpen && debouncedQuery.trim() && (
        <div className="popover-panel search-dropdown">
          <p className="page-subtitle">
            Search results for &ldquo;{debouncedQuery}&rdquo; will appear here.
          </p>
          {onSelectResult && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setIsOpen(false)}
            >
              Close
            </button>
          )}
        </div>
      )}
    </div>
  );
}
