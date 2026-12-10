import { useState } from 'react';
import { Modal } from '../common';
import { COURSE_COLORS } from '../../utils';

/**
 * Create / Edit Course modal stub with 5-color swatch picker.
 */
export function CourseFormModal({ isOpen, initialCourse = null, onClose, onSubmit }) {
  const [code, setCode] = useState(initialCourse?.code || '');
  const [name, setName] = useState(initialCourse?.name || '');
  const [instructor, setInstructor] = useState(initialCourse?.instructor || '');
  const [description, setDescription] = useState(initialCourse?.description || '');
  const [color, setColor] = useState(initialCourse?.color || COURSE_COLORS[0]);

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit?.({ code, name, instructor, description, color });
    onClose?.();
  };

  return (
    <Modal
      isOpen={isOpen}
      title={initialCourse ? 'Edit course' : 'Add new course'}
      subtitle="Changes appear across Campus Flow immediately."
      onClose={onClose}
    >
      <form onSubmit={handleSubmit} className="form-stack">
        <label className="form-field">
          <span>Course code</span>
          <input
            type="text"
            placeholder="BIO 101"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            required
          />
        </label>
        <label className="form-field">
          <span>Course name</span>
          <input
            type="text"
            placeholder="Introduction to Biology"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </label>
        <label className="form-field">
          <span>Instructor</span>
          <input
            type="text"
            placeholder="Professor name"
            value={instructor}
            onChange={(e) => setInstructor(e.target.value)}
          />
        </label>
        <label className="form-field">
          <span>Course description</span>
          <textarea
            rows={3}
            placeholder="What will you learn in this course?"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </label>
        <div className="form-field">
          <span>Course color</span>
          <div className="swatch-row">
            {COURSE_COLORS.map((swatch) => (
              <button
                key={swatch}
                type="button"
                className={`swatch-btn${color === swatch ? ' selected' : ''}`}
                style={{ backgroundColor: swatch }}
                aria-label={`Select color ${swatch}`}
                onClick={() => setColor(swatch)}
              />
            ))}
          </div>
        </div>
        <div className="modal-actions">
          <button type="button" className="btn btn-secondary" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="btn btn-primary">
            {initialCourse ? 'Save changes' : 'Create course'}
          </button>
        </div>
      </form>
    </Modal>
  );
}
