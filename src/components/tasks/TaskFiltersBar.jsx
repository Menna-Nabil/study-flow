import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Search, X } from 'lucide-react';

function FilterSelect({ ariaLabel, value, options, onChange }) {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef(null);

  const selectedOption =
    options.find((opt) => opt.value === value) ?? options[0];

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
    <div ref={wrapperRef} className="cf-filter-select">
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={ariaLabel}
        className={`cf-filter-select__trigger${open ? ' is-open' : ''}`}
        onClick={() => setOpen((prev) => !prev)}
      >
        <span>{selectedOption?.label}</span>
        <ChevronDown
          size={15}
          strokeWidth={2}
          className="cf-filter-select__chevron"
          aria-hidden="true"
        />
      </button>

      {open ? (
        <ul
          role="listbox"
          aria-label={ariaLabel}
          className="cf-filter-select__menu"
        >
          {options.map((option) => {
            const isSelected = option.value === selectedOption?.value;
            return (
              <li
                key={option.value}
                role="option"
                aria-selected={isSelected}
                className={`cf-filter-select__option${isSelected ? ' is-selected' : ''}`}
                onClick={() => {
                  onChange(option.value);
                  setOpen(false);
                }}
              >
                <span>{option.label}</span>
                {isSelected ? (
                  <Check size={14} strokeWidth={2.4} aria-hidden="true" />
                ) : null}
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}

const STATUS_FILTER_OPTIONS = [
  { value: 'all', label: 'All statuses' },
  { value: 'To Do', label: 'To Do' },
  { value: 'In Progress', label: 'In Progress' },
  { value: 'Completed', label: 'Completed' },
];

const PRIORITY_FILTER_OPTIONS = [
  { value: 'all', label: 'All priorities' },
  { value: 'High', label: 'High' },
  { value: 'Medium', label: 'Medium' },
  { value: 'Low', label: 'Low' },
];

const SORT_SELECT_OPTIONS = [
  { value: 'dueDateAsc', label: 'Due date' },
  { value: 'dueDateDesc', label: 'Due date (latest)' },
  { value: 'priorityDesc', label: 'Priority' },
  { value: 'titleAsc', label: 'Title (A–Z)' },
];

/**
 * Filter and sort toolbar for the All Tasks view.
 */
export function TaskFiltersBar({
  searchQuery = '',
  onSearchChange,
  statusFilter = 'all',
  onStatusChange,
  priorityFilter = 'all',
  onPriorityChange,
  courseFilter = 'all',
  onCourseChange,
  courseOptions = [],
  sortBy = 'dueDateAsc',
  onSortChange,
}) {
  const normalizedCourseOptions = [
    { value: 'all', label: 'All courses' },
    ...courseOptions.map((course) =>
      typeof course === 'string'
        ? { value: course, label: course }
        : { value: course.value, label: course.label }
    ),
  ];

  return (
    <div className="cf-tasks-filters" role="search" aria-label="Filter tasks">
      <div className="cf-tasks-search">
        <Search
          size={16}
          strokeWidth={2}
          className="cf-tasks-search__icon"
          aria-hidden="true"
        />
        <input
          type="text"
          className="cf-tasks-search__input"
          placeholder="Search by task title..."
          aria-label="Search by task title"
          value={searchQuery}
          onChange={(e) => onSearchChange?.(e.target.value)}
        />
        {searchQuery ? (
          <button
            type="button"
            className="cf-tasks-search__clear"
            aria-label="Clear search"
            onClick={() => onSearchChange?.('')}
          >
            <X size={13} strokeWidth={2.2} aria-hidden="true" />
          </button>
        ) : null}
      </div>

      <div className="cf-tasks-filters__controls">
        <FilterSelect
          ariaLabel="Filter by status"
          value={statusFilter}
          options={STATUS_FILTER_OPTIONS}
          onChange={(val) => onStatusChange?.(val)}
        />
        <FilterSelect
          ariaLabel="Filter by priority"
          value={priorityFilter}
          options={PRIORITY_FILTER_OPTIONS}
          onChange={(val) => onPriorityChange?.(val)}
        />
        <FilterSelect
          ariaLabel="Filter by course"
          value={courseFilter}
          options={normalizedCourseOptions}
          onChange={(val) => onCourseChange?.(val)}
        />
        <FilterSelect
          ariaLabel="Sort tasks"
          value={sortBy}
          options={SORT_SELECT_OPTIONS}
          onChange={(val) => onSortChange?.(val)}
        />
      </div>
    </div>
  );
}
