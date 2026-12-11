import { ArrowUpRight, Clock } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { ROUTES, formatRelativeTime } from '../../utils';
import { Badge } from '../common';

function getStatusVariant(status) {
  const normalized = String(status || '').toLowerCase();
  if (normalized === 'completed' || normalized === 'done') return 'completed';
  if (normalized === 'in progress' || normalized === 'in_progress') {
    return 'in_progress';
  }
  return 'neutral';
}

export function RecentTasksRow({ tasks = [] }) {
  const navigate = useNavigate();

  return (
    <div className="card cf-recent-section">
      <div className="cf-section-head">
        <div>
          <h2 className="cf-section-title">Recently updated</h2>
          <p className="page-subtitle">Tasks you&apos;ve worked on lately</p>
        </div>
        <Link to={ROUTES.TASKS} className="btn-link">
          View all tasks &gt;
        </Link>
      </div>

      {tasks.length === 0 ? (
        <p className="page-subtitle">No tasks available yet.</p>
      ) : (
        <div className="cf-recent-cards-grid">
          {tasks.slice(0, 3).map((task) => {
            const updatedLabel = formatRelativeTime(task.updatedAt);
            const variant = getStatusVariant(task.status);
            return (
              <button
                key={task.id}
                type="button"
                className="cf-recent-card"
                onClick={() => navigate(`/tasks/${task.id}`)}
              >
                <div className="cf-recent-card__top">
                  <Badge variant="course">
                    {task.courseCode || task.course || 'General'}
                  </Badge>
                  {task.status && (
                    <Badge variant={variant}>
                      <span
                        className={`cf-status-dot cf-status-dot--${variant}`}
                        aria-hidden="true"
                      />
                      {task.status}
                    </Badge>
                  )}
                </div>
                <strong className="cf-recent-card__title">{task.title}</strong>
                <div className="cf-recent-card__footer">
                  <span className="cf-recent-card__time">
                    <Clock size={13} aria-hidden="true" />
                    {updatedLabel ? `Updated ${updatedLabel}` : 'Recently updated'}
                  </span>
                  <ArrowUpRight
                    size={15}
                    className="cf-recent-card__arrow"
                    aria-hidden="true"
                  />
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
