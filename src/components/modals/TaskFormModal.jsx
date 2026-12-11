import { Modal } from '../common';

/**
 * Create / Edit Task modal stub.
 */
export function TaskFormModal({ isOpen, onClose }) {
  return <Modal isOpen={isOpen} title="Task" onClose={onClose} />;
}
