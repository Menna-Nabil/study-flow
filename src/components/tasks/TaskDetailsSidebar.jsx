
import { Link } from 'react-router-dom';
import { ROUTES } from '../../utils';

export function TaskDetailsSidebar({
  status,
  priority,
  course,
  courseOptions,
  task,
  editing,
  onStatusChange,
  onPriorityChange,
  onCourseChange,
  onDueDateChange,
  onEditToggle,
  onDelete,
}) {
  return (
    <aside className="task-details-sidebar card">
      <h3>Task details</h3>

      <div className="task-details-field">
        <label htmlFor="td-status">Status</label>

        <select
          id="td-status"
          value={status}
          onChange={(e) => onStatusChange(e.target.value)}
        >
          <option>To Do</option>
          <option>In Progress</option>
          <option>Completed</option>
        </select>
      </div>

      <div className="task-details-field">
        <label htmlFor="td-priority">Priority</label>

        <select
          id="td-priority"
          value={priority}
          onChange={(e) => onPriorityChange(e.target.value)}
        >
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>
      </div>

      <div className="task-details-field">
        <label htmlFor="td-course">Course</label>

        <select
          id="td-course"
          value={course}
          onChange={(e) => onCourseChange(e.target.value)}
        >
          {!courseOptions.includes(course) && (
            <option>{course}</option>
          )}

          {courseOptions.map((code) => (
            <option key={code}>{code}</option>
          ))}
        </select>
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
