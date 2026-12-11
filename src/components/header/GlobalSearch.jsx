import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { useCoursesContext, useTasksContext } from '../../context';
import { useClickOutside, useDebounce } from '../../hooks';

const getStyles = (isMobile560, isMobileSearchOpen) => ({
  container: {
    position: 'relative',
    width: isMobile560 ? 'auto' : '540px',
    maxWidth: isMobile560 ? 'none' : '100%',
    minWidth: isMobile560 ? '0px' : '300px',
    flex: isMobile560 ? '0 0 auto' : '0 1 540px',
  },
  mobileTriggerBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '32px',
    height: '32px',
    borderRadius: '9px',
    border: '1px solid var(--cf-search-border)',
    backgroundColor: 'var(--cf-search-bg)',
    color: 'var(--cf-search-icon)',
    padding: 0,
    flexShrink: 0,
  },
  mobilePopoverBar: {
    position: 'fixed',
    top: '56px',
    left: '10px',
    right: '10px',
    zIndex: 950,
    backgroundColor: 'var(--color-surface)',
    border: '1px solid var(--cf-search-border)',
    borderRadius: '14px',
    padding: '10px',
    boxShadow: 'var(--shadow-md)',
    display: isMobileSearchOpen ? 'block' : 'none',
  },
  inputWrap: (isFocused) => ({
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    padding: '0 14px',
    height: isMobile560 ? '40px' : '44px',
    width: '100%',
    minWidth: 0,
    boxSizing: 'border-box',
    borderRadius: '12px',
    border: isFocused
      ? '1.5px solid var(--cf-search-border-focus)'
      : '1px solid var(--cf-search-border)',
    backgroundColor: isFocused
      ? 'var(--cf-search-bg-focus)'
      : 'var(--cf-search-bg)',
    boxShadow: isFocused ? '0 0 0 3px var(--cf-search-ring)' : 'none',
    transition:
      'border-color 0.15s ease, box-shadow 0.15s ease, background-color 0.15s ease',
  }),
  icon: (isFocused) => ({
    color: isFocused
      ? 'var(--cf-search-icon-focus)'
      : 'var(--cf-search-icon)',
    flexShrink: 0,
    transition: 'color 0.15s ease',
  }),
  input: {
    width: '100%',
    minWidth: 0,
    border: 'none',
    outline: 'none',
    backgroundColor: 'transparent',
    boxShadow: 'none',
    padding: 0,
    fontSize: '14px',
    fontWeight: 400,
    color: 'var(--color-text)',
  },
  closeBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    border: 'none',
    background: 'transparent',
    color: 'var(--color-text-muted)',
    padding: '2px',
    flexShrink: 0,
  },
  dropdown: {
    position: 'absolute',
    top: 'calc(100% + 8px)',
    left: 0,
    right: 0,
    zIndex: 50,
    backgroundColor: 'var(--color-surface)',
    border: '1px solid var(--cf-search-border)',
    borderRadius: '12px',
    padding: '8px',
    boxShadow: 'var(--shadow-md)',
  },
  resultsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
  },
  resultItem: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '8px',
    width: '100%',
    padding: '8px 10px',
    borderRadius: '8px',
    border: 'none',
    backgroundColor: 'transparent',
    cursor: 'pointer',
    textAlign: 'left',
    fontSize: '14px',
    fontWeight: 500,
    color: 'var(--color-text)',
  },
  resultTitle: {
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
  badge: {
    fontSize: '11px',
    fontWeight: 600,
    padding: '2px 8px',
    borderRadius: '999px',
    backgroundColor: 'var(--color-primary-soft)',
    color: 'var(--color-primary)',
    flexShrink: 0,
  },
  emptyText: {
    margin: 0,
    padding: '6px 8px',
    fontSize: '13.5px',
    fontWeight: 500,
    color: 'var(--color-text-muted)',
  },
});

export function GlobalSearch() {
  const navigate = useNavigate();
  const { courses = [] } = useCoursesContext();
  const { tasks = [] } = useTasksContext();
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isMobile560, setIsMobile560] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 560px)').matches : false
  );
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);
  const containerRef = useRef(null);
  const mobileInputRef = useRef(null);
  const debouncedQuery = useDebounce(query, 200);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mediaQuery = window.matchMedia('(max-width: 560px)');
    const handleChange = (e) => {
      setIsMobile560(e.matches);
      if (!e.matches) {
        setIsMobileSearchOpen(false);
      }
    };
    setIsMobile560(mediaQuery.matches);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    if (isMobile560 && isMobileSearchOpen) {
      mobileInputRef.current?.focus();
    }
  }, [isMobile560, isMobileSearchOpen]);

  const styles = useMemo(
    () => getStyles(isMobile560, isMobileSearchOpen),
    [isMobile560, isMobileSearchOpen]
  );

  useClickOutside(
    containerRef,
    () => {
      setIsOpen(false);
      setIsMobileSearchOpen(false);
    },
    isOpen || isMobileSearchOpen
  );

  useEffect(() => {
    if (!isOpen && !isMobileSearchOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
        setIsMobileSearchOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, isMobileSearchOpen]);

  const results = useMemo(() => {
    const q = debouncedQuery.trim().toLowerCase();
    if (!q) return { courses: [], tasks: [] };

    const matchedCourses = courses
      .filter(
        (c) =>
          c.code?.toLowerCase().includes(q) ||
          c.name?.toLowerCase().includes(q) ||
          c.instructor?.toLowerCase().includes(q)
      )
      .slice(0, 4);

    const matchedTasks = tasks
      .filter(
        (t) =>
          t.title?.toLowerCase().includes(q) ||
          t.description?.toLowerCase().includes(q) ||
          t.notes?.toLowerCase().includes(q) ||
          t.courseCode?.toLowerCase().includes(q)
      )
      .slice(0, 5);

    return { courses: matchedCourses, tasks: matchedTasks };
  }, [debouncedQuery, courses, tasks]);

  const hasQuery = debouncedQuery.trim().length > 0;
  const hasResults = results.courses.length > 0 || results.tasks.length > 0;

  const handleNavigate = (path) => {
    setIsOpen(false);
    setIsMobileSearchOpen(false);
    setQuery('');
    navigate(path);
  };

  const renderResultsDropdown = () => {
    if (!isOpen || !hasQuery) return null;
    return (
      <div style={styles.dropdown} role="listbox">
        {!hasResults ? (
          <p style={styles.emptyText}>
            No matches found for &ldquo;{debouncedQuery}&rdquo;.
          </p>
        ) : (
          <div style={styles.resultsList}>
            {results.tasks.map((task) => (
              <button
                key={task.id}
                type="button"
                style={styles.resultItem}
                onClick={() => handleNavigate(`/tasks/${task.id}`)}
              >
                <span style={styles.resultTitle}>{task.title}</span>
                {task.courseCode && (
                  <span style={styles.badge}>{task.courseCode}</span>
                )}
              </button>
            ))}
            {results.courses.map((course) => (
              <button
                key={course.id}
                type="button"
                style={styles.resultItem}
                onClick={() => handleNavigate(`/courses/${course.id}`)}
              >
                <span style={styles.resultTitle}>{course.name}</span>
                <span style={styles.badge}>{course.code}</span>
              </button>
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div ref={containerRef} style={styles.container}>
      <style>{`
        :root {
          --cf-search-bg: #FCF1F8;
          --cf-search-bg-focus: #FEF6FB;
          --cf-search-border: #F2D8E8;
          --cf-search-border-focus: #e11d74;
          --cf-search-ring: rgba(225, 29, 116, 0.14);
          --cf-search-icon: #e11d74;
          --cf-search-icon-focus: #e11d74;
          --cf-search-placeholder: #7D6D72;
        }

        [data-theme='dark'] {
          --cf-search-bg: #22192A;
          --cf-search-bg-focus: #2D1F38;
          --cf-search-border: #492940;
          --cf-search-border-focus: #F472B6;
          --cf-search-ring: rgba(244, 114, 182, 0.18);
          --cf-search-icon: #F472B6;
          --cf-search-icon-focus: #F472B6;
          --cf-search-placeholder: #B69EB3;
        }

        .campus-search-input::placeholder {
          font-size: 14px;
          font-weight: 400;
          color: var(--cf-search-placeholder);
          opacity: 1;
        }
        .campus-search-input:focus {
          box-shadow: none !important;
          border: none !important;
        }
      `}</style>

      {isMobile560 ? (
        <>
          <button
            type="button"
            style={styles.mobileTriggerBtn}
            onClick={() => {
              setIsMobileSearchOpen((prev) => {
                const next = !prev;
                setIsOpen(next);
                return next;
              });
            }}
            aria-label="Open search"
            aria-expanded={isMobileSearchOpen}
          >
            <Search size={15} strokeWidth={2.2} aria-hidden="true" />
          </button>

          <div style={styles.mobilePopoverBar}>
            <div style={styles.inputWrap(isFocused)}>
              <Search
                size={16}
                strokeWidth={2.1}
                aria-hidden="true"
                style={styles.icon(isFocused)}
              />
              <input
                ref={mobileInputRef}
                type="search"
                className="campus-search-input"
                placeholder="Search courses, tasks, or notes..."
                value={query}
                onFocus={() => {
                  setIsFocused(true);
                  setIsOpen(true);
                }}
                onBlur={() => setIsFocused(false)}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setIsOpen(true);
                }}
                style={styles.input}
                aria-label="Search courses, tasks, or notes"
              />
              <button
                type="button"
                style={styles.closeBtn}
                onClick={() => {
                  setIsMobileSearchOpen(false);
                  setIsOpen(false);
                }}
                aria-label="Close search"
              >
                <X size={16} />
              </button>
            </div>
            {renderResultsDropdown()}
          </div>
        </>
      ) : (
        <>
          <div style={styles.inputWrap(isFocused)}>
            <Search
              size={17}
              strokeWidth={2.1}
              aria-hidden="true"
              style={styles.icon(isFocused)}
            />
            <input
              type="search"
              className="campus-search-input"
              placeholder="Search courses, tasks, or notes..."
              value={query}
              onFocus={() => {
                setIsFocused(true);
                setIsOpen(true);
              }}
              onBlur={() => setIsFocused(false)}
              onChange={(e) => {
                setQuery(e.target.value);
                setIsOpen(true);
              }}
              style={styles.input}
              aria-label="Search courses, tasks, or notes"
            />
          </div>
          {renderResultsDropdown()}
        </>
      )}
    </div>
  );
}