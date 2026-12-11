import { ChevronRight } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { ROUTES, formatDate } from '../../utils';
import { Badge } from '../common';

function getPriorityVariant(priority) {
  const normalized = String(priority || '').toLowerCase();
  if (normalized === 'high') return 'high';
  if (normalized === 'medium') return 'medium';
  if (normalized === 'low') return 'low';
  return 'neutral';
}

function getDateBadgeParts(dateInput) {
  if (!dateInput) return { month: 'TBD', day: '--', isToday: false };
  const date = new Date(dateInput);
  if (Number.isNaN(date.getTime())) {
    return { month: 'TBD', day: '--', isToday: false };
  }
  const now = new Date();
  const isToday =
    date.getFullYear() === now.getFullYear() &&
    date.getMonth() === now.getMonth() &&
    date.getDate() === now.getDate();

  const month = isToday
    ? 'TODAY'
    : date.toLocaleDateString('en-US', { month: 'short' }).toUpperCase();
  const day = String(date.getDate());
  return { month, day, isToday };
}

export function UpcomingDeadlines({ tasks = [] }) {
  const navigate = useNavigate();

  return (
    <div className="card">
      <div className="cf-section-head">
        <div>
          <h2 className="cf-section-title">Upcoming deadlines</h2>
          <p className="page-subtitle">Your next assignments and milestones</p>
        </div>
        <Link to={ROUTES.TASKS} className="btn-link">
          View all &gt;
        </Link>
      </div>

      {tasks.length === 0 ? (
        <p className="page-subtitle">No upcoming deadlines right now.</p>
      ) : (
        <ul className="cf-deadlines-list">
          {tasks.map((task, index) => {
            const { month, day, isToday } = getDateBadgeParts(task.dueDate);
            const highlightBadge = isToday || index === 0;
            return (
              <li key={task.id}>
                <button
                  type="button"
                  className="cf-deadline-btn"
                  onClick={() => navigate(`/tasks/${task.id}`)}
                >
                  <span
                    className={`cf-date-badge${highlightBadge ? ' is-today' : ''}`}
                    aria-hidden="true"
                  >
                    <span className="cf-date-badge__month">{month}</span>
                    <span className="cf-date-badge__day">{day}</span>
                  </span>

                  <span className="cf-deadline-body">
                    <span className="cf-deadline-title">{task.title}</span>
                    <span className="cf-deadline-sub">
                      {task.courseCode || task.course || 'General'} ·{' '}
                      {isToday ? 'Today' : formatDate(task.dueDate)}
                    </span>
                  </span>

                  {task.priority && (
                    <Badge variant={getPriorityVariant(task.priority)}>
                      {task.priority}
                    </Badge>
                  )}
                  <ChevronRight
                    size={16}
                    className="cf-deadline-chevron"
                    aria-hidden="true"
                  />
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
