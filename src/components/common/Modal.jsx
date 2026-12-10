import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useFocusRef } from '../../hooks';

/**
 * Reusable portal modal shell with Escape-key dismissal and focus management.
 */
export function Modal({ isOpen, title, subtitle, onClose, children }) {
  const { ref: closeButtonRef } = useFocusRef(isOpen);

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose?.();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;
  const modalRoot = document.getElementById('modal-root') || document.body;

  return createPortal(
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-heading"
      onClick={onClose}
    >
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="page-header" style={{ marginBottom: '0.75rem' }}>
          <div>
            {title && (
              <h2 id="modal-heading" className="modal-title">
                {title}
              </h2>
            )}
            {subtitle && <p className="page-subtitle">{subtitle}</p>}
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            className="btn btn-secondary"
            aria-label="Close modal"
            onClick={onClose}
          >
            ✕
          </button>
        </div>
        {children}
      </div>
    </div>,
    modalRoot
  );
}
