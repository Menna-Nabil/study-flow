import { Modal } from '../common';

/**
 * Quick Add choice modal ("What would you like to create?").
 */
export function QuickAddModal({
  isOpen,
  onClose,
  onSelectNewTask,
  onSelectNewCourse,
}) {
  return (
    <Modal
      isOpen={isOpen}
      title="Quick add"
      subtitle="What would you like to create?"
      onClose={onClose}
    >
      <div className="quick-add-grid">
        <button
          type="button"
          className="card quick-add-option"
          onClick={() => {
            onClose?.();
            onSelectNewTask?.();
          }}
        >
          <strong>New task</strong>
          <span className="page-subtitle">Add an assignment or deadline</span>
        </button>
        <button
          type="button"
          className="card quick-add-option"
          onClick={() => {
            onClose?.();
            onSelectNewCourse?.();
          }}
        >
          <strong>New course</strong>
          <span className="page-subtitle">Add a course this semester</span>
        </button>
      </div>
    </Modal>
  );
}
