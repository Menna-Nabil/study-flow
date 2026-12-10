import {
  SORT_OPTIONS,
  TASK_PRIORITY_LABELS,
  TASK_STATUS_LABELS,
} from '../../utils';

/**
 * Filter and sort toolbar for the All Tasks view.
 */
export function TaskFiltersBar({
  search,
  onSearchChange,
  status,
  onStatusChange,
  priority,
  onPriorityChange,
  courseId,
  onCourseChange,
  sortBy,
  onSortChange,
  courses = [],
}) {
  return (
    <div className="card filter-toolbar">
      <input
        type="search"
        placeholder="Search by task title..."
        value={search}
        onChange={(e) => onSearchChange?.(e.target.value)}
      />
      <select value={status} onChange={(e) => onStatusChange?.(e.target.value)}>
        <option value="">All statuses</option>
        {Object.entries(TASK_STATUS_LABELS).map(([val, label]) => (
          <option key={val} value={val}>
            {label}
          </option>
        ))}
      </select>
      <select
        value={priority}
        onChange={(e) => onPriorityChange?.(e.target.value)}
      >
        <option value="">All priorities</option>
        {Object.entries(TASK_PRIORITY_LABELS).map(([val, label]) => (
          <option key={val} value={val}>
            {label}
          </option>
        ))}
      </select>
      <select value={courseId} onChange={(e) => onCourseChange?.(e.target.value)}>
        <option value="">All courses</option>
        {courses.map((course) => (
          <option key={course.id} value={course.id}>
            {course.code}
          </option>
        ))}
      </select>
      <select value={sortBy} onChange={(e) => onSortChange?.(e.target.value)}>
        <option value={SORT_OPTIONS.DUE_DATE}>Due date</option>
        <option value={SORT_OPTIONS.PRIORITY}>Priority</option>
      </select>
    </div>
  );
}
