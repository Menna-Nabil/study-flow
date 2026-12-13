
export function TaskDescription({
  task,
  editing,
  draft,
  setDraft,
}) {
  return (
    <section className="task-details-section">
      <h3>Description</h3>

      {editing ? (
        <textarea
          value={draft.description}
          onChange={(e) =>
            setDraft({
              ...draft,
              description: e.target.value,
            })
          }
        />
      ) : (
        <p className="task-details-description">
          {task.description ||
            'No description yet. Click Edit to add one.'}
        </p>
      )}

      {(editing || task.submissionNote) && (
        <div className="task-details-submission">
          <strong>Submission note:</strong>

          {editing ? (
            <textarea
              value={draft.submissionNote}
              onChange={(e) =>
                setDraft({
                  ...draft,
                  submissionNote: e.target.value,
                })
              }
            />
          ) : (
            <p>{task.submissionNote}</p>
          )}
        </div>
      )}
    </section>
  );
}
