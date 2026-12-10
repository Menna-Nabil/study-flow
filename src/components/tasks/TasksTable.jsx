import { Link } from 'react-router-dom';
import {
  TASK_PRIORITY_LABELS,
  TASK_STATUS,
  TASK_STATUS_LABELS,
  formatDate,
} from '../../utils';
import { Badge } from '../common';

export function TasksTable({ tasks = [], onToggleComplete, onEdit, onDelete }) {
  return (
    <div className="card table-wrapper">
      <table className="data-table">
        <thead>
          <tr>
            <th aria-label="Completed" />
            <th>TASK</th>
            <th>COURSE</th>
            <th>DUE DATE</th>
            <th>PRIORITY</th>
            <th>STATUS</th>
            <th>ACTIONS</th>
          </tr>
        </thead>
        <tbody>
          {tasks.map((task) => {
            const isCompleted = task.status === TASK_STATUS.DONE;
            return (
              <tr key={task.id}>
                <td>
                  <input
                    type="checkbox"
                    checked={isCompleted}
                    onChange={() => onToggleComplete?.(task)}
                    aria-label={`Mark ${task.title} complete`}
                  />
                </td>
                <td>
                  <Link
                    to={`/tasks/${task.id}`}
                    className={isCompleted ? 'task-title-done' : ''}
                  >
                    {task.title}
                  </Link>
                </td>
                <td>
                  <Badge>{task.courseCode || 'General'}</Badge>
                </td>
                <td>{formatDate(task.dueDate)}</td>
                <td>
                  <Badge variant={task.priority}>
                    {TASK_PRIORITY_LABELS[task.priority] || task.priority}
                  </Badge>
                </td>
                <td>
                  <Badge variant={task.status}>
                    {TASK_STATUS_LABELS[task.status] || task.status}
                  </Badge>
                </td>
                <td>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => onEdit?.(task)}
                  >
                    Edit
                  </button>{' '}
                  <button
                    type="button"
                    className="btn btn-danger"
                    onClick={() => onDelete?.(task)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
