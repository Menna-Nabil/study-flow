import { Calendar, Check, Pencil, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Badge } from '../common';

function parseTaskDate(dateInput) {
  if (!dateInput) return null;
  if (typeof dateInput === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(dateInput.trim())) {
    const [year, month, day] = dateInput.trim().split('-').map(Number);
    return new Date(year, month - 1, day);
  }
  const parsed = new Date(dateInput);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

function formatTaskDueDate(dateInput) {
  const date = parseTaskDate(dateInput);
  if (!date) return { label: 'No due date', full: 'No due date' };

  const today = new Date();
  const startOfToday = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const startOfTarget = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const diffDays = Math.round((startOfTarget - startOfToday) / (1000 * 60 * 60 * 24));

  const full = date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  if (diffDays === 0) return { label: 'Today', full };
  if (diffDays === 1) return { label: 'Tomorrow', full };

  const sameYear = date.getFullYear() === today.getFullYear();
  const label = date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    ...(sameYear ? {} : { year: 'numeric' }),
  });

  return { label, full };
}

function getNormalizedStatus(status, completedFlag) {
  if (completedFlag === true) {
    return { key: 'completed', label: 'Completed', isDone: true };
  }
  const value = String(status || '').trim().toLowerCase();
  if (value === 'completed' || value === 'done') {
    return { key: 'completed', label: 'Completed', isDone: true };
  }
  if (value === 'in progress' || value === 'in_progress') {
    return { key: 'in_progress', label: 'In Progress', isDone: false };
  }
  return { key: 'todo', label: 'To Do', isDone: false };
}

function getNormalizedPriority(priority) {
  const value = String(priority || '').trim().toLowerCase();
  if (value === 'high') return { variant: 'high', label: 'High' };
  if (value === 'low') return { variant: 'low', label: 'Low' };
  return { variant: 'medium', label: 'Medium' };
}

export function TasksTable({ tasks = [], onToggleComplete, onEdit, onDelete }) {
  return (
    <div className="cf-tasks-table-card">
      <div className="cf-tasks-table-scroll">
        <table className="cf-tasks-table">
          <thead>
            <tr>
              <th className="cf-tasks-check-col" scope="col">
                <span className="cf-sr-only">Done</span>
              </th>
              <th scope="col">Task</th>
              <th scope="col">Course</th>
              <th scope="col">Due date</th>
              <th scope="col">Priority</th>
              <th scope="col">Status</th>
              <th className="cf-tasks-actions-col" scope="col">
                <span className="cf-sr-only">Actions</span>
              </th>
            </tr>
          </thead>

          <tbody>
            {tasks.map((task) => {
              const statusInfo = getNormalizedStatus(task.status, task.completed);
              const priorityInfo = getNormalizedPriority(task.priority);
              const dueInfo = formatTaskDueDate(task.dueDate);
              const courseLabel =
                task.resolvedCourse || task.courseCode || task.course || 'General';
              const taskTitle = task.title?.trim() || 'Untitled task';

              return (
                <tr key={task.id}>
                  <td className="cf-tasks-check-col">
                    <button
                      type="button"
                      role="checkbox"
                      aria-checked={statusInfo.isDone}
                      aria-label={
                        statusInfo.isDone
                          ? `Mark "${taskTitle}" as To Do`
                          : `Mark "${taskTitle}" as Completed`
                      }
                      className={`cf-task-checkbox${statusInfo.isDone ? ' is-checked' : ''}`}
                      onClick={() => onToggleComplete?.(task)}
                    >
                      {statusInfo.isDone ? (
                        <Check size={12} strokeWidth={3} aria-hidden="true" />
                      ) : null}
                    </button>
                  </td>

                  <td>
                    <Link
                      to={`/tasks/${task.id}`}
                      className={`cf-task-title-link${statusInfo.isDone ? ' is-done' : ''}`}
                    >
                      {taskTitle}
                    </Link>
                  </td>

                  <td>
                    <span className="cf-task-course-pill">{courseLabel}</span>
                  </td>

                  <td>
                    <span className="cf-task-due" title={dueInfo.full}>
                      <Calendar size={14} strokeWidth={1.9} aria-hidden="true" />
                      <span>{dueInfo.label}</span>
                    </span>
                  </td>

                  <td>
                    <Badge variant={priorityInfo.variant}>{priorityInfo.label}</Badge>
                  </td>

                  <td>
                    <span className={`cf-task-status-pill cf-task-status-pill--${statusInfo.key}`}>
                      <span className="cf-task-status-pill__dot" aria-hidden="true" />
                      <span>{statusInfo.label}</span>
                    </span>
                  </td>

                  <td className="cf-tasks-actions-col">
                    <div className="cf-task-row-actions">
                      <button
                        type="button"
                        className="cf-task-action-btn"
                        aria-label={`Edit "${taskTitle}"`}
                        title="Edit task"
                        onClick={() => onEdit?.(task)}
                      >
                        <Pencil size={15} strokeWidth={1.9} aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        className="cf-task-action-btn cf-task-action-btn--danger"
                        aria-label={`Delete "${taskTitle}"`}
                        title="Delete task"
                        onClick={() => onDelete?.(task)}
                      >
                        <Trash2 size={15} strokeWidth={1.9} aria-hidden="true" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
