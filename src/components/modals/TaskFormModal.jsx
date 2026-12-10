import { useState } from 'react';
import { Modal } from '../common';
import {
  TASK_PRIORITY,
  TASK_PRIORITY_LABELS,
  TASK_STATUS,
  TASK_STATUS_LABELS,
} from '../../utils';

/**
 * Create / Edit Task modal stub.
 */
export function TaskFormModal({
  isOpen,
  initialTask = null,
  courses = [],
  onClose,
  onSubmit,
}) {
  const [title, setTitle] = useState(initialTask?.title || '');
  const [description, setDescription] = useState(initialTask?.description || '');
  const [courseId, setCourseId] = useState(initialTask?.courseId || '');
  const [dueDate, setDueDate] = useState(initialTask?.dueDate || '');
  const [priority, setPriority] = useState(
    initialTask?.priority || TASK_PRIORITY.MEDIUM
  );
  const [status, setStatus] = useState(initialTask?.status || TASK_STATUS.TODO);

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit?.({ title, description, courseId, dueDate, priority, status });
    onClose?.();
  };

  return (
    <Modal
      isOpen={isOpen}
      title={initialTask ? 'Edit task' : 'Create task'}
      onClose={onClose}
    >
      <form onSubmit={handleSubmit} className="form-stack">
        <label className="form-field">
          <span>Task title</span>
          <input
            type="text"
            placeholder="What needs to be done?"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </label>
        <label className="form-field">
          <span>Description</span>
          <textarea
            rows={3}
            placeholder="Add instructions, notes, or context..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </label>
        <label className="form-field">
          <span>Course</span>
          <select value={courseId} onChange={(e) => setCourseId(e.target.value)}>
            <option value="">Select a course</option>
            {courses.map((course) => (
              <option key={course.id} value={course.id}>
                {course.code} — {course.name}
              </option>
            ))}
          </select>
        </label>
        <label className="form-field">
          <span>Due date</span>
          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />
        </label>
        <div className="form-row-2">
          <label className="form-field">
            <span>Priority</span>
            <select value={priority} onChange={(e) => setPriority(e.target.value)}>
              {Object.entries(TASK_PRIORITY_LABELS).map(([val, label]) => (
                <option key={val} value={val}>
                  {label}
                </option>
              ))}
            </select>
          </label>
          <label className="form-field">
            <span>Status</span>
            <select value={status} onChange={(e) => setStatus(e.target.value)}>
              {Object.entries(TASK_STATUS_LABELS).map(([val, label]) => (
                <option key={val} value={val}>
                  {label}
                </option>
              ))}
            </select>
          </label>
        </div>
        <div className="modal-actions">
          <button type="button" className="btn btn-secondary" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="btn btn-primary">
            {initialTask ? 'Save changes' : 'Create task'}
          </button>
        </div>
      </form>
    </Modal>
  );
}
