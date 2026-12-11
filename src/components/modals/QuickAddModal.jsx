import { CheckSquare, BookOpen } from 'lucide-react';
import { Modal } from '../common';

const styles = {
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
    gap: '14px',
    marginTop: '8px',
  },
  optionCard: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    textAlign: 'left',
    width: '100%',
    padding: '20px',
    borderRadius: '18px',
    border: '1px solid var(--color-primary-border-soft)',
    backgroundColor: 'var(--color-surface)',
    cursor: 'pointer',
    boxSizing: 'border-box',
    transition:
      'transform 0.2s ease, border-color 0.2s ease, background-color 0.2s ease, box-shadow 0.2s ease',
  },
  iconBadge: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '42px',
    height: '42px',
    borderRadius: '12px',
    backgroundColor: 'var(--color-primary-soft)',
    color: 'var(--color-primary)',
    marginBottom: '16px',
    transition: 'background-color 0.2s ease, color 0.2s ease, transform 0.2s ease',
  },
  optionTitle: {
    fontSize: '15.5px',
    fontWeight: 700,
    color: 'var(--color-text)',
    marginBottom: '5px',
  },
  optionDesc: {
    fontSize: '13.5px',
    fontWeight: 400,
    color: 'var(--color-text-muted)',
    lineHeight: 1.45,
  },
};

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
      <style>{`
        .qa-clean-card:hover {
          transform: translateY(-2px);
          border-color: var(--color-primary-accent) !important;
          background-color: var(--color-primary-soft) !important;
          box-shadow: 0 10px 22px var(--color-primary-ring);
        }
        .qa-clean-card:active {
          transform: scale(0.99);
        }
        .qa-clean-card:hover .qa-clean-icon {
          background-color: var(--color-primary) !important;
          color: #ffffff !important;
          transform: scale(1.04);
        }
        [data-theme='dark'] .qa-clean-card {
          background-color: #492940 !important;
          border-color: rgba(244, 114, 182, 0.32) !important;
        }
        [data-theme='dark'] .qa-clean-card:hover {
          background-color: #22192A !important;
          border-color: #F472B6 !important;
        }
        [data-theme='dark'] .qa-clean-icon {
          background-color: rgba(244, 114, 182, 0.16) !important;
          color: #F472B6 !important;
        }
        [data-theme='dark'] .qa-clean-card:hover .qa-clean-icon {
          background-color: #F472B6 !important;
          color: #22192A !important;
        }
        @media (max-width: 560px) {
          .qa-clean-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>

      <div className="quick-add-grid qa-clean-grid" style={styles.grid}>
        <button
          type="button"
          className="card quick-add-option qa-clean-card"
          style={styles.optionCard}
          onClick={() => {
            onClose?.();
            onSelectNewTask?.();
          }}
        >
          <span className="qa-clean-icon" style={styles.iconBadge} aria-hidden="true">
            <CheckSquare size={19} strokeWidth={1.9} />
          </span>
          <strong style={styles.optionTitle}>New task</strong>
          <span className="page-subtitle" style={styles.optionDesc}>
            Add an assignment or deadline
          </span>
        </button>

        <button
          type="button"
          className="card quick-add-option qa-clean-card"
          style={styles.optionCard}
          onClick={() => {
            onClose?.();
            onSelectNewCourse?.();
          }}
        >
          <span className="qa-clean-icon" style={styles.iconBadge} aria-hidden="true">
            <BookOpen size={19} strokeWidth={1.9} />
          </span>
          <strong style={styles.optionTitle}>New course</strong>
          <span className="page-subtitle" style={styles.optionDesc}>
            Add a course this semester
          </span>
        </button>
      </div>
    </Modal>
  );
}