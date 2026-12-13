import { Link } from 'react-router-dom';
import { ROUTES } from '../../utils';
import { SelectDropdown } from '../common';

const STATUS_OPTIONS = ['To Do', 'In Progress', 'Completed'];
const PRIORITY_OPTIONS = ['Low', 'Medium', 'High'];

export function TaskDetailsSidebar({
  status,
  priority,
  course,
  courseOptions = [],
  task,
  editing,
  onStatusChange,
  onPriorityChange,
  onCourseChange,
  onDueDateChange,
  onEditToggle,
  onDelete,
}) {
  const normalizedCourseOptions = courseOptions.includes(course)
    ? courseOptions
    : [course, ...courseOptions].filter(Boolean);

  return (
    <aside className="task-details-sidebar card">
      <h3>Task details</h3>

      <div className="task-details-field">
        <label htmlFor="td-status">Status</label>
        <SelectDropdown
          id="td-status"
          ariaLabel="Status"
          value={status}
          options={STATUS_OPTIONS}
          onChange={onStatusChange}
        />
      </div>

      <div className="task-details-field">
        <label htmlFor="td-priority">Priority</label>
        <SelectDropdown
          id="td-priority"
          ariaLabel="Priority"
          value={priority}
          options={PRIORITY_OPTIONS}
          onChange={onPriorityChange}
        />
      </div>

      <div className="task-details-field">
        <label htmlFor="td-course">Course</label>
        <SelectDropdown
          id="td-course"
          ariaLabel="Course"
          value={course}
          options={normalizedCourseOptions}
          onChange={onCourseChange}
        />
      </div>

      <div className="task-details-field">
        <label htmlFor="td-due">Due date</label>

        <input
          id="td-due"
          type="date"
          value={
            typeof task.dueDate === 'string'
              ? task.dueDate.slice(0, 10)
              : ''
          }
          onChange={(e) => onDueDateChange(e.target.value)}
        />
      </div>

      <div className="task-details-actions">
        <button
          type="button"
          className="btn btn-secondary"
          onClick={onEditToggle}
        >
          {editing ? 'Save' : 'Edit'}
        </button>

        <button
          type="button"
          className="btn btn-danger"
          onClick={onDelete}
        >
          Delete
        </button>
      </div>

      <Link to={ROUTES.TASKS} className="task-details-back">
        ← Back to Tasks
      </Link>
    </aside>
  );
}
