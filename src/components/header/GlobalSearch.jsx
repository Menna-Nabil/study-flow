import { useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCoursesContext, useTasksContext } from '../../context';
import { useClickOutside, useDebounce } from '../../hooks';

/**
 * Global header search input with live dropdown for courses and tasks.
 */
export function GlobalSearch() {
  const navigate = useNavigate();
  const { courses } = useCoursesContext();
  const { tasks } = useTasksContext();
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);
  const debouncedQuery = useDebounce(query, 200);

  useClickOutside(containerRef, () => setIsOpen(false), isOpen);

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
    setQuery('');
    navigate(path);
  };

  return (
    <div ref={containerRef} className="header-search">
      <div className="search-input-wrap">
        <svg
          className="search-input-icon"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.3-4.3" />
        </svg>
        <input
          type="search"
          className="search-input search-input--with-icon"
          placeholder="Search courses, tasks, or notes..."
          value={query}
          onFocus={() => setIsOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          aria-label="Search courses, tasks, or notes"
        />
      </div>

      {isOpen && hasQuery && (
        <div className="popover-panel search-dropdown" role="listbox">
          {!hasResults ? (
            <p className="page-subtitle" style={{ margin: 0 }}>
              No matches found for &ldquo;{debouncedQuery}&rdquo;.
            </p>
          ) : (
            <div className="search-results-list">
              {results.tasks.map((task) => (
                <button
                  key={task.id}
                  type="button"
                  className="search-result-item"
                  onClick={() => handleNavigate(`/tasks/${task.id}`)}
                >
                  <span className="search-result-icon" aria-hidden="true">
                    ☑
                  </span>
                  <span className="search-result-title">{task.title}</span>
                  {task.courseCode && (
                    <span className="badge">{task.courseCode}</span>
                  )}
                </button>
              ))}
              {results.courses.map((course) => (
                <button
                  key={course.id}
                  type="button"
                  className="search-result-item"
                  onClick={() => handleNavigate(`/courses/${course.id}`)}
                >
                  <span className="search-result-icon" aria-hidden="true">
                    📘
                  </span>
                  <span className="search-result-title">{course.name}</span>
                  <span className="badge">{course.code}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
