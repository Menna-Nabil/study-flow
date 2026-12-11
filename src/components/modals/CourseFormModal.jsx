import { Modal } from '../common';

/**
 * Create / Edit Course modal stub.
 */
export function CourseFormModal({ isOpen, initialCourse = null, onClose }) {
  return (
    <Modal
      isOpen={isOpen}
      title={initialCourse ? 'Edit course' : 'Add new course'}
      onClose={onClose}
    />
  );
}
