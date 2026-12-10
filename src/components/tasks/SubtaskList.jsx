/**
 * Interactive subtask checklist for TaskDetails.
 */
export function SubtaskList({ subtasks = [], onToggle, onAdd }) {
  const completedCount = subtasks.filter((item) => item.completed).length;

  return (
    <div className="subtasks-section">
      <div className="page-header" style={{ marginBottom: '0.5rem' }}>
        <h3>Subtasks</h3>
        <small className="page-subtitle">
          {completedCount} of {subtasks.length} complete
        </small>
      </div>
      <ul className="simple-list">
        {subtasks.map((item) => (
          <li key={item.id}>
            <label className="checkbox-row">
              <input
                type="checkbox"
                checked={item.completed}
                onChange={() => onToggle?.(item.id)}
              />
              <span className={item.completed ? 'task-title-done' : ''}>
                {item.title}
              </span>
            </label>
          </li>
        ))}
      </ul>
      <button type="button" className="btn btn-secondary" onClick={onAdd}>
        + Add subtask
      </button>
    </div>
  );
}
