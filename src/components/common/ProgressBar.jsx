/**
 * Horizontal progress bar (used in Sidebar semester progress & task subtasks).
 */
export function ProgressBar({ value = 0, max = 100, label }) {
  const percentage = max > 0 ? Math.min(100, Math.round((value / max) * 100)) : 0;

  return (
    <div className="progress-wrapper">
      {label && (
        <div className="progress-meta">
          <span>{label}</span>
          <span>{percentage}%</span>
        </div>
      )}
      <div
        className="progress-track"
        role="progressbar"
        aria-valuenow={percentage}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div className="progress-fill" style={{ width: `${percentage}%` }} />
      </div>
    </div>
  );
}
