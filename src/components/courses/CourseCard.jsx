import { Link } from 'react-router-dom';
import { Badge } from '../common';

/**
 * Course summary card with colored top accent bar and quick actions.
 */
export function CourseCard({ course, taskCount = 0, completedCount = 0, onEdit, onDelete }) {
  return (
    <article className="card course-card">
      <div
        className="course-card__bar"
        style={{ backgroundColor: course.color || 'var(--color-primary)' }}
      />
      <div className="page-header" style={{ marginBottom: '0.5rem' }}>
        <Badge>{course.code}</Badge>
        <button
          type="button"
          className="btn btn-secondary"
          aria-label={`More options for ${course.code}`}
          onClick={() => onEdit?.(course)}
        >
          ⋯
        </button>
      </div>
      <h2>{course.name}</h2>
      <p className="page-subtitle">{course.instructor}</p>
      <p>{course.description}</p>
      <small className="page-subtitle">
        {taskCount} tasks · {completedCount} completed
      </small>
      <div className="course-card__actions">
        <Link to={`/courses/${course.id}`} className="btn btn-secondary">
          View course
        </Link>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => onEdit?.(course)}
        >
          Edit
        </button>
        <button
          type="button"
          className="btn btn-danger"
          onClick={() => onDelete?.(course)}
        >
          Delete
        </button>
      </div>
    </article>
  );
}
