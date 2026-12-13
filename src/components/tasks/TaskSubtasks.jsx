
export function TaskSubtasks({
  subtasks,
  completedCount,
  progress,
  newSubtask,
  setNewSubtask,
  onToggle,
  onAdd,
  onDelete,
}) {
  return (
    <section className="task-details-section">
      <div className="task-details-subtask-heading">
        <h3>Subtasks</h3>

        <span>
          {completedCount} of {subtasks.length} complete
        </span>
      </div>

      <div className="task-details-progress-track">
        <div
          className="task-details-progress-fill"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="task-details-subtask-list">
        {subtasks.map((item) => (
          <div
            className="task-details-subtask"
            key={item.id}
          >
            <input
              type="checkbox"
              checked={Boolean(item.completed)}
              onChange={() => onToggle(item.id)}
            />

            <span className={item.completed ? 'is-completed' : ''}>
              {item.title}
            </span>

            <button
              type="button"
              onClick={() => onDelete(item.id)}
              aria-label="Delete subtask"
            >
              ×
            </button>
          </div>
        ))}
      </div>

      <div className="task-details-add-subtask">
        <input
          type="text"
          placeholder="Add a new subtask..."
          value={newSubtask}
          onChange={(e) => setNewSubtask(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') onAdd();
          }}
        />

        <button
          type="button"
          className="btn btn-primary"
          onClick={onAdd}
        >
          + Add
        </button>
      </div>
    </section>
  );
}
