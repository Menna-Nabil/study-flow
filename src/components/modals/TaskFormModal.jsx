import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import { Modal } from '../common';
import { useTasksContext } from '../../context';
import { useFocusRef } from '../../hooks';

const DEFAULT_COURSES = ['CS 301', 'CS 302', 'SE 305', 'HCI 310'];
const PRIORITY_OPTIONS = ['Low', 'Medium', 'High'];
const STATUS_OPTIONS = ['To Do', 'In Progress', 'Completed'];

const normalizeCourseOption = (courseItem) => {
  if (typeof courseItem === 'string') {
    return { value: courseItem, label: courseItem };
  }
  const value =
    courseItem?.code ??
    courseItem?.name ??
    courseItem?.title ??
    String(courseItem?.id ?? '');
  const label =
    courseItem?.code && courseItem?.name
      ? `${courseItem.code} — ${courseItem.name}`
      : value;
  return { value, label };
};

const getInitialFormState = (task, normalizedCourses) => ({
  title: task?.title ?? '',
  description: task?.description ?? '',
  course: task?.course ?? normalizedCourses[0]?.value ?? 'CS 301',
  dueDate: task?.dueDate ?? '2026-12-20',
  priority: task?.priority ?? 'Medium',
  status: task?.status ?? 'To Do',
});

function PinkSelect({ id, value, options, onChange, ariaLabel }) {
  const [open, setOpen] = useState(false);
  const [menuStyle, setMenuStyle] = useState({});
  const wrapperRef = useRef(null);

  const normalizedOptions = options.map((opt) =>
    typeof opt === 'string' ? { value: opt, label: opt } : opt
  );
  const selectedOption =
    normalizedOptions.find((opt) => opt.value === value) ?? normalizedOptions[0];

  const updateMenuPosition = () => {
    if (!wrapperRef.current) return;
    const rect = wrapperRef.current.getBoundingClientRect();
    const menuHeight = Math.min(normalizedOptions.length * 42 + 12, 210);
    const spaceBelow = window.innerHeight - rect.bottom;
    const openUpward = spaceBelow < menuHeight + 12 && rect.top > menuHeight + 12;

    setMenuStyle({
      position: 'fixed',
      left: `${rect.left}px`,
      width: `${rect.width}px`,
      top: openUpward ? 'auto' : `${rect.bottom + 6}px`,
      bottom: openUpward ? `${window.innerHeight - rect.top + 6}px` : 'auto',
      zIndex: 2000,
    });
  };

  useEffect(() => {
    if (!open) return;

    updateMenuPosition();

    const handleOutsideClick = (event) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };

    const handleReposition = () => {
      updateMenuPosition();
    };

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleReposition);
    window.addEventListener('scroll', handleReposition, true);

    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleReposition);
      window.removeEventListener('scroll', handleReposition, true);
    };
  }, [open, normalizedOptions.length]);

  return (
    <div ref={wrapperRef} className="cf-select-wrap">
      <button
        id={id}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={ariaLabel}
        className={`cf-select-trigger ${open ? 'is-open' : ''}`}
        onClick={() => setOpen((prev) => !prev)}
      >
        <span className="cf-select-value">{selectedOption?.label}</span>
        <ChevronDown
          size={17}
          strokeWidth={2}
          className="cf-select-chevron"
          aria-hidden="true"
        />
      </button>

      {open ? (
        <ul role="listbox" className="cf-select-menu" style={menuStyle}>
          {normalizedOptions.map((option) => {
            const isSelected = option.value === selectedOption?.value;
            return (
              <li
                key={option.value}
                role="option"
                aria-selected={isSelected}
                className={`cf-select-option ${isSelected ? 'is-selected' : ''}`}
                onClick={() => {
                  onChange(option.value);
                  setOpen(false);
                }}
              >
                <span>{option.label}</span>
                {isSelected ? (
                  <Check size={15} strokeWidth={2.4} aria-hidden="true" />
                ) : null}
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}

const styles = {
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '18px',
    marginTop: '6px',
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
    border: '1px solid var(--color-primary-border-soft)',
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
    border: '1px solid var(--color-primary-border-soft)',
    backgroundColor: 'var(--color-surface)',
    color: 'var(--color-text)',
    fontSize: '14px',
    fontFamily: 'inherit',
    lineHeight: 1.5,
    resize: 'vertical',
    boxSizing: 'border-box',
    transition: 'border-color 0.18s ease, box-shadow 0.18s ease, background-color 0.18s ease',
  },
  twoColGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
    gap: '16px',
  },
  divider: {
    height: '1px',
    background:
      'linear-gradient(90deg, transparent, var(--color-primary-border-soft), transparent)',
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
    border: '1px solid var(--color-primary-border-soft)',
    backgroundColor: 'var(--color-surface)',
    color: 'var(--color-text)',
    fontSize: '14px',
    fontWeight: 600,
    cursor: 'pointer',
    transition:
      'border-color 0.18s ease, background-color 0.18s ease, color 0.18s ease',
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
    transition:
      'transform 0.18s ease, box-shadow 0.18s ease, filter 0.18s ease',
  },
  errorText: {
    margin: 0,
    fontSize: '12.5px',
    color: 'var(--color-primary)',
    fontWeight: 600,
  },
};

export function TaskFormModal({
  isOpen,
  onClose,
  onSubmit,
  initialTask = null,
  courses = DEFAULT_COURSES,
}) {
  const { addTask, updateTask } = useTasksContext();
  const normalizedCourses = (courses?.length ? courses : DEFAULT_COURSES).map(
    normalizeCourseOption
  );

  const isEditing = Boolean(initialTask?.id);
  const [form, setForm] = useState(() =>
    getInitialFormState(initialTask, normalizedCourses)
  );
  const { ref: titleInputRef } = useFocusRef(isOpen);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setForm(getInitialFormState(initialTask, normalizedCourses));
      setError('');
      setSubmitting(false);
    }
  }, [isOpen, initialTask, courses]);

  const handleFieldChange = (field) => (value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (field === 'title' && error) {
      setError('');
    }
  };

  const handleEventChange = (field) => (e) => {
    handleFieldChange(field)(e.target.value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;

    const trimmedTitle = form.title.trim();
    if (!trimmedTitle) {
      setError('Please enter a task title.');
      return;
    }

    const payload = {
      title: trimmedTitle,
      description: form.description.trim(),
      course: form.course,
      dueDate: form.dueDate,
      priority: form.priority,
      status: form.status,
    };

    setSubmitting(true);
    try {
      if (onSubmit) {
        await onSubmit(payload, initialTask);
      } else if (isEditing) {
        await updateTask(initialTask.id, payload);
      } else {
        await addTask(payload);
      }
      onClose?.();
    } catch (err) {
      setError(err?.message || 'Something went wrong while saving the task.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      title={isEditing ? 'Edit task' : 'Create task'}
      subtitle="Changes appear across Campus Flow immediately."
      onClose={onClose}
    >
      <style>{`
        @keyframes cfDropdownSlide {
          from {
            opacity: 0;
            transform: translateY(-6px) scale(0.98);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        .tf-control:hover {
          border-color: var(--color-primary-accent) !important;
          background-color: var(--color-surface-muted) !important;
        }
        .tf-control:focus {
          outline: none !important;
          border-color: var(--color-primary) !important;
          background-color: var(--color-surface) !important;
          box-shadow: 0 0 0 3px var(--color-primary-ring) !important;
        }

        .cf-select-wrap {
          position: relative;
          width: 100%;
        }
        .cf-select-trigger {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          padding: 11px 14px;
          border-radius: 11px;
          border: 1px solid var(--color-primary-border-soft);
          background-color: var(--color-surface);
          color: var(--color-text);
          font-size: 14px;
          font-family: inherit;
          text-align: left;
          cursor: pointer;
          box-sizing: border-box;
          transition: border-color 0.18s ease, box-shadow 0.18s ease, background-color 0.18s ease;
        }
        .cf-select-trigger:hover {
          border-color: var(--color-primary-accent);
          background-color: var(--color-surface-muted);
        }
        .cf-select-trigger:focus,
        .cf-select-trigger.is-open {
          outline: none;
          border-color: var(--color-primary);
          background-color: var(--color-surface);
          box-shadow: 0 0 0 3px var(--color-primary-ring);
        }
        .cf-select-chevron {
          color: var(--color-primary);
          flex-shrink: 0;
          transition: transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        .cf-select-trigger.is-open .cf-select-chevron {
          transform: rotate(180deg);
        }

        .cf-select-menu {
          margin: 0;
          padding: 6px;
          list-style: none;
          border-radius: 14px;
          border: 1.5px solid var(--color-primary-accent);
          background: var(--color-surface);
          box-shadow: var(--shadow-md);
          animation: cfDropdownSlide 0.18s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          max-height: 210px;
          overflow-y: auto;
        }
        .cf-select-option {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 9px 12px;
          border-radius: 9px;
          font-size: 14px;
          font-weight: 500;
          color: var(--color-text);
          cursor: pointer;
          transition: transform 0.14s ease, background-color 0.15s ease, color 0.15s ease;
        }
        .cf-select-option:hover {
          background-color: var(--color-primary-soft);
          color: var(--color-primary);
          transform: translateX(3px);
        }
        .cf-select-option.is-selected {
          background: linear-gradient(135deg, var(--color-primary-accent) 0%, var(--color-primary) 100%);
          color: #ffffff;
          font-weight: 600;
          box-shadow: 0 4px 12px var(--color-primary-ring);
        }
        .cf-select-option.is-selected:hover {
          transform: none;
          color: #ffffff;
        }

        .tf-cancel:hover {
          border-color: var(--color-primary-accent) !important;
          background-color: var(--color-primary-soft) !important;
          color: var(--color-primary) !important;
        }
        .tf-submit:hover:not(:disabled) {
          transform: translateY(-1px);
          filter: brightness(1.04);
          box-shadow: 0 10px 22px var(--color-primary-ring) !important;
        }
        .tf-submit:active:not(:disabled) {
          transform: translateY(0) scale(0.99);
        }
        .tf-submit:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }
        @media (max-width: 560px) {
          .tf-two-col {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>

      <form onSubmit={handleSubmit} style={styles.form} noValidate>
        <div style={styles.fieldGroup}>
          <label htmlFor="task-title-input" style={styles.label}>
            Task title
          </label>
          <input
            ref={titleInputRef}
            id="task-title-input"
            type="text"
            className="tf-control"
            style={styles.input}
            placeholder="What needs to be done?"
            value={form.title}
            onChange={handleEventChange('title')}
          />
          {error ? <p style={styles.errorText}>{error}</p> : null}
        </div>

        <div style={styles.fieldGroup}>
          <label htmlFor="task-desc-input" style={styles.label}>
            Description
          </label>
          <textarea
            id="task-desc-input"
            className="tf-control"
            style={styles.textarea}
            placeholder="Add instructions, notes, or context..."
            value={form.description}
            onChange={handleEventChange('description')}
          />
        </div>

        <div className="tf-two-col" style={styles.twoColGrid}>
          <div style={styles.fieldGroup}>
            <label htmlFor="task-course-select" style={styles.label}>
              Course
            </label>
            <PinkSelect
              id="task-course-select"
              ariaLabel="Course"
              value={form.course}
              options={normalizedCourses}
              onChange={handleFieldChange('course')}
            />
          </div>

          <div style={styles.fieldGroup}>
            <label htmlFor="task-due-date" style={styles.label}>
              Due date
            </label>
            <input
              id="task-due-date"
              type="date"
              className="tf-control"
              style={styles.input}
              value={form.dueDate}
              onChange={handleEventChange('dueDate')}
            />
          </div>
        </div>

        <div className="tf-two-col" style={styles.twoColGrid}>
          <div style={styles.fieldGroup}>
            <label htmlFor="task-priority-select" style={styles.label}>
              Priority
            </label>
            <PinkSelect
              id="task-priority-select"
              ariaLabel="Priority"
              value={form.priority}
              options={PRIORITY_OPTIONS}
              onChange={handleFieldChange('priority')}
            />
          </div>

          <div style={styles.fieldGroup}>
            <label htmlFor="task-status-select" style={styles.label}>
              Status
            </label>
            <PinkSelect
              id="task-status-select"
              ariaLabel="Status"
              value={form.status}
              options={STATUS_OPTIONS}
              onChange={handleFieldChange('status')}
            />
          </div>
        </div>

        <div style={styles.divider} />

        <div style={styles.footer}>
          <button
            type="button"
            className="tf-cancel"
            style={styles.cancelBtn}
            onClick={onClose}
            disabled={submitting}
          >
            Cancel
          </button>
          <button
            type="submit"
            className="tf-submit"
            style={styles.submitBtn}
            disabled={submitting}
          >
            {submitting
              ? isEditing
                ? 'Saving...'
                : 'Creating...'
              : isEditing
                ? 'Save changes'
                : 'Create task'}
          </button>
        </div>
      </form>
    </Modal>
  );
}