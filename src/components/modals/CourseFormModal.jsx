import { useEffect, useState } from 'react';
import { Modal } from '../common';
import { useCoursesContext } from '../../context';
import { useFocusRef } from '../../hooks';

const COURSE_COLORS = [
  '#db2777',
  '#a855f7',
  '#f97316',
  '#e11d48',
  '#7c5dfa',
];

const getInitialCourseState = (course) => ({
  code: course?.code ?? '',
  name: course?.name ?? '',
  instructor: course?.instructor ?? '',
  description: course?.description ?? '',
  color: course?.color ?? COURSE_COLORS[0],
});

const styles = {
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '18px',
    marginTop: '6px',
  },
  twoColGrid: {
    display: 'grid',
    gridTemplateColumns: 'minmax(0, 150px) minmax(0, 1fr)',
    gap: '16px',
  },
  fieldGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '7px',
  },
  label: {
    fontSize: '13.5px',
    fontWeight: 700,
    color: 'var(--color-text)',
  },
  input: {
    width: '100%',
    padding: '11px 14px',
    borderRadius: '11px',
    border: '1px solid var(--color-border)',
    backgroundColor: 'var(--color-surface)',
    color: 'var(--color-text)',
    fontSize: '14px',
    fontFamily: 'inherit',
    boxSizing: 'border-box',
    transition: 'border-color 0.18s ease, box-shadow 0.18s ease, background-color 0.18s ease',
  },
  textarea: {
    width: '100%',
    minHeight: '96px',
    padding: '12px 14px',
    borderRadius: '11px',
    border: '1px solid var(--color-border)',
    backgroundColor: 'var(--color-surface)',
    color: 'var(--color-text)',
    fontSize: '14px',
    fontFamily: 'inherit',
    lineHeight: 1.5,
    resize: 'vertical',
    boxSizing: 'border-box',
    transition: 'border-color 0.18s ease, box-shadow 0.18s ease, background-color 0.18s ease',
  },
  colorRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    marginTop: '2px',
  },
  divider: {
    height: '1px',
    backgroundColor: 'var(--color-border)',
    margin: '6px 0 2px',
  },
  footer: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: '10px',
  },
  cancelBtn: {
    padding: '10px 18px',
    borderRadius: '11px',
    border: '1px solid var(--color-border)',
    backgroundColor: 'var(--color-surface)',
    color: 'var(--color-text)',
    fontSize: '14px',
    fontWeight: 600,
    cursor: 'pointer',
    transition: 'border-color 0.18s ease, background-color 0.18s ease, color 0.18s ease',
  },
  submitBtn: {
    padding: '10px 20px',
    borderRadius: '11px',
    border: 'none',
    background: 'linear-gradient(135deg, var(--color-primary-accent) 0%, var(--color-primary) 100%)',
    color: '#ffffff',
    fontSize: '14px',
    fontWeight: 700,
    cursor: 'pointer',
    boxShadow: '0 6px 16px var(--color-primary-ring)',
    transition: 'transform 0.18s ease, box-shadow 0.18s ease, filter 0.18s ease',
  },
  errorText: {
    margin: 0,
    fontSize: '12.5px',
    color: 'var(--color-primary)',
    fontWeight: 600,
  },
};

export function CourseFormModal({
  isOpen,
  initialCourse = null,
  onClose,
  onSubmit,
}) {
  const { addCourse, updateCourse } = useCoursesContext();
  const isEditing = Boolean(initialCourse?.id);

  const [form, setForm] = useState(() => getInitialCourseState(initialCourse));
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { ref: codeInputRef, focus: focusCodeInput } = useFocusRef(false);

  useEffect(() => {
    if (isOpen) {
      setForm(getInitialCourseState(initialCourse));
      setError('');
      setSubmitting(false);
      const frame = requestAnimationFrame(() => focusCodeInput());
      return () => cancelAnimationFrame(frame);
    }
    return undefined;
  }, [isOpen, initialCourse, focusCodeInput]);

  const handleChange = (field) => (e) => {
    const value = e.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
    if ((field === 'code' || field === 'name') && error) {
      setError('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;

    const trimmedCode = form.code.trim();
    const trimmedName = form.name.trim();

    if (!trimmedCode || !trimmedName) {
      setError('Please enter both course code and course name.');
      return;
    }

    const payload = {
      code: trimmedCode,
      name: trimmedName,
      instructor: form.instructor.trim(),
      description: form.description.trim(),
      color: form.color,
    };

    setSubmitting(true);
    try {
      if (onSubmit) {
        await onSubmit(payload, initialCourse);
      } else if (isEditing) {
        await updateCourse(initialCourse.id, payload);
      } else {
        await addCourse(payload);
      }
      onClose?.();
    } catch (err) {
      setError(err?.message || 'Something went wrong while saving the course.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      title={isEditing ? 'Edit course' : 'Create course'}
      subtitle="Changes appear across Campus Flow immediately."
      onClose={onClose}
    >
      <style>{`
        .cf-course-control:hover {
          border-color: var(--color-primary-accent) !important;
          background-color: var(--color-surface-muted) !important;
        }
        .cf-course-control:focus {
          outline: none !important;
          border-color: var(--color-primary-accent) !important;
          background-color: var(--color-surface) !important;
          box-shadow: 0 0 0 3px var(--color-primary-ring) !important;
        }
        .cf-color-swatch {
          width: 34px;
          height: 34px;
          border-radius: 999px;
          border: none;
          padding: 0;
          cursor: pointer;
          position: relative;
          transition: transform 0.18s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.18s ease;
        }
        .cf-color-swatch:hover {
          transform: translateY(-2px) scale(1.06);
        }
        .cf-color-swatch.is-active {
          transform: scale(1.05);
          box-shadow: 0 0 0 2.5px var(--color-surface), 0 0 0 4.5px var(--color-primary);
        }
        .cf-cancel-btn:hover {
          border-color: var(--color-primary-accent) !important;
          background-color: var(--color-primary-soft) !important;
          color: var(--color-primary) !important;
        }
        .cf-submit-btn:hover:not(:disabled) {
          transform: translateY(-1px);
          filter: brightness(1.04);
          box-shadow: 0 10px 22px var(--color-primary-ring) !important;
        }
        .cf-submit-btn:active:not(:disabled) {
          transform: translateY(0) scale(0.99);
        }
        .cf-submit-btn:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }
        @media (max-width: 560px) {
          .cf-course-two-col {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>

      <form onSubmit={handleSubmit} style={styles.form} noValidate>
        <div className="cf-course-two-col" style={styles.twoColGrid}>
          <div style={styles.fieldGroup}>
            <label htmlFor="course-code-input" style={styles.label}>
              Course code
            </label>
            <input
              ref={codeInputRef}
              id="course-code-input"
              type="text"
              className="cf-course-control"
              style={styles.input}
              placeholder="BIO 101"
              value={form.code}
              onChange={handleChange('code')}
            />
          </div>

          <div style={styles.fieldGroup}>
            <label htmlFor="course-name-input" style={styles.label}>
              Course name
            </label>
            <input
              id="course-name-input"
              type="text"
              className="cf-course-control"
              style={styles.input}
              placeholder="Introduction to Biology"
              value={form.name}
              onChange={handleChange('name')}
            />
          </div>
        </div>

        <div style={styles.fieldGroup}>
          <label htmlFor="course-instructor-input" style={styles.label}>
            Instructor
          </label>
          <input
            id="course-instructor-input"
            type="text"
            className="cf-course-control"
            style={styles.input}
            placeholder="Professor name"
            value={form.instructor}
            onChange={handleChange('instructor')}
          />
        </div>

        <div style={styles.fieldGroup}>
          <label htmlFor="course-desc-input" style={styles.label}>
            Course description
          </label>
          <textarea
            id="course-desc-input"
            className="cf-course-control"
            style={styles.textarea}
            placeholder="What will you learn in this course?"
            value={form.description}
            onChange={handleChange('description')}
          />
        </div>

        <div style={styles.fieldGroup}>
          <span style={styles.label}>Course color</span>
          <div style={styles.colorRow} role="radiogroup" aria-label="Course color">
            {COURSE_COLORS.map((hex) => {
              const active = form.color.toLowerCase() === hex.toLowerCase();
              return (
                <button
                  key={hex}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  aria-label={`Select color ${hex}`}
                  className={`cf-color-swatch ${active ? 'is-active' : ''}`}
                  style={{ backgroundColor: hex }}
                  onClick={() => setForm((prev) => ({ ...prev, color: hex }))}
                />
              );
            })}
          </div>
        </div>

        {error ? <p style={styles.errorText}>{error}</p> : null}

        <div style={styles.divider} />

        <div style={styles.footer}>
          <button
            type="button"
            className="cf-cancel-btn"
            style={styles.cancelBtn}
            onClick={onClose}
            disabled={submitting}
          >
            Cancel
          </button>
          <button
            type="submit"
            className="cf-submit-btn"
            style={styles.submitBtn}
            disabled={submitting}
          >
            {submitting
              ? isEditing
                ? 'Saving...'
                : 'Creating...'
              : isEditing
                ? 'Save changes'
                : 'Create course'}
          </button>
        </div>
      </form>
    </Modal>
  );
}