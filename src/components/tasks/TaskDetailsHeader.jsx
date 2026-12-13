
export function TaskDetailsHeader({
  task,
  course,
  priority,
  dueLabel,
  status,
  editing,
  draft,
  setDraft,
  onStatusCheckbox,
  createdLabel,
  updatedLabel,
}) {
  return (
    <div className="task-details-header">
      <div className="task-details-title-row">
        <input
          type="checkbox"
          className="task-details-checkbox"
          aria-label="Mark task as completed"
          title="Mark task as completed"
          checked={status === 'Completed'}
          onChange={(e) => onStatusCheckbox(e.target.checked)}
        />

        <div className="task-details-title-content">
          <div className="task-details-tags">
            <span className="badge badge--course">
              {course}
            </span>

            <span className={`badge badge--${priority.toLowerCase()}`}>
              {priority}
            </span>

            {dueLabel && (
              <span className={`badge ${dueLabel.className}`}>
                {dueLabel.text}
              </span>
            )}
          </div>

          {editing ? (
            <input
              className="task-details-title-input"
              value={draft.title}
              onChange={(e) =>
                setDraft({ ...draft, title: e.target.value })
              }
            />
          ) : (
            <h2>{task.title}</h2>
          )}

          <p className="task-details-meta">
            Created {createdLabel} · Updated {updatedLabel}
          </p>
        </div>
      </div>
    </div>
  );
}
