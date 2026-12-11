/**
 * Horizontal progress bar (used in Sidebar semester progress & task subtasks).
 */
const styles = {
  wrapper: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    width: '100%',
  },
  meta: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '8px',
    fontSize: '13px',
    fontWeight: 600,
    color: 'var(--color-text)',
  },
  track: {
    width: '100%',
    height: '8px',
    borderRadius: '999px',
    backgroundColor: 'var(--color-surface-muted)',
    border: '1px solid var(--color-border)',
    overflow: 'hidden',
    transition: 'background-color 0.2s ease, border-color 0.2s ease',
  },
  fill: (percentage) => ({
    width: `${percentage}%`,
    height: '100%',
    minWidth: percentage > 0 ? '8px' : 0,
    borderRadius: '999px',
    background:
      'linear-gradient(90deg, var(--color-primary-accent) 0%, var(--color-primary) 100%)',
    boxShadow:
      percentage > 0 ? '0 0 10px var(--color-primary-ring)' : 'none',
    transition: 'width 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
  }),
};

export function ProgressBar({ value = 0, max = 100, label }) {
  const percentage =
    max > 0 ? Math.min(100, Math.round((value / max) * 100)) : 0;

  return (
    <div className="progress-wrapper" style={styles.wrapper}>
      {label && (
        <div className="progress-meta" style={styles.meta}>
          <span>{label}</span>
          <span>{percentage}%</span>
        </div>
      )}
      <div
        className="progress-track"
        style={styles.track}
        role="progressbar"
        aria-valuenow={percentage}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div className="progress-fill" style={styles.fill(percentage)} />
      </div>
    </div>
  );
}