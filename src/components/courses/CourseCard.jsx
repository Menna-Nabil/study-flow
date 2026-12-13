import { useRef, useState } from 'react';
import { CheckSquare, MoreHorizontal, Pencil, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useClickOutside } from '../../hooks';

function getCourseBadgeStyle(color) {
  if (typeof color === 'string' && /^#[0-9a-fA-F]{6}$/.test(color.trim())) {
    const hex = color.trim();
    return {
      backgroundColor: `${hex}18`,
      color: hex,
    };
  }
  return undefined;
}

/**
 * Course summary card with colored top accent bar, task summary, and quick actions.
 */
export function CourseCard({
  course,
  taskCount = 0,
  completedCount = 0,
  onEdit,
  onDelete,
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useClickOutside(menuRef, () => setMenuOpen(false), menuOpen);

  const accentColor = course?.color || 'var(--color-primary)';
  const badgeStyle = getCourseBadgeStyle(course?.color);
  const courseCode = course?.code?.trim() || 'COURSE';
  const courseName = course?.name?.trim() || 'Untitled Course';
  const instructor = course?.instructor?.trim() || 'Instructor not assigned';
  const description =
    course?.description?.trim() || 'No description provided for this course yet.';
  const detailsPath = `/courses/${course?.id}`;

  return (
    <article className="card course-card">
      <div
        className="course-card__bar"
        style={{ backgroundColor: accentColor }}
        aria-hidden="true"
      />

      <div className="course-card__body">
        <div className="course-card__top">
          <span
            className="course-card__code"
            style={badgeStyle}
          >
            {courseCode}
          </span>

          <div ref={menuRef} className="course-card__menu-wrap">
            <button
              type="button"
              className="course-card__menu-btn"
              aria-label={`More actions for ${courseName}`}
              aria-haspopup="menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              <MoreHorizontal size={17} strokeWidth={2} aria-hidden="true" />
            </button>

            {menuOpen ? (
              <div className="course-card__menu" role="menu">
                <Link
                  to={detailsPath}
                  role="menuitem"
                  className="course-card__menu-item"
                  onClick={() => setMenuOpen(false)}
                >
                  View course
                </Link>
                <button
                  type="button"
                  role="menuitem"
                  className="course-card__menu-item"
                  onClick={() => {
                    setMenuOpen(false);
                    onEdit?.(course);
                  }}
                >
                  Edit course
                </button>
                <button
                  type="button"
                  role="menuitem"
                  className="course-card__menu-item is-danger"
                  onClick={() => {
                    setMenuOpen(false);
                    onDelete?.(course);
                  }}
                >
                  Delete course
                </button>
              </div>
            ) : null}
          </div>
        </div>

        <h2 className="course-card__title">
          <Link to={detailsPath} className="course-card__title-link">
            {courseName}
          </Link>
        </h2>

        <p className="course-card__instructor">{instructor}</p>
        <p className="course-card__description">{description}</p>

        <div className="course-card__meta">
          <CheckSquare size={15} strokeWidth={1.9} aria-hidden="true" />
          <span>
            {taskCount} {taskCount === 1 ? 'task' : 'tasks'} · {completedCount} completed
          </span>
        </div>

        <div className="course-card__actions">
          <Link to={detailsPath} className="btn btn-secondary course-card__view-btn">
            View course
          </Link>

          <button
            type="button"
            className="btn btn-secondary course-card__icon-btn"
            aria-label={`Edit "${courseName}"`}
            title="Edit course"
            onClick={() => onEdit?.(course)}
          >
            <Pencil size={15} strokeWidth={1.9} aria-hidden="true" />
          </button>

          <button
            type="button"
            className="btn btn-secondary course-card__icon-btn course-card__icon-btn--danger"
            aria-label={`Delete "${courseName}"`}
            title="Delete course"
            onClick={() => onDelete?.(course)}
          >
            <Trash2 size={15} strokeWidth={1.9} aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}
