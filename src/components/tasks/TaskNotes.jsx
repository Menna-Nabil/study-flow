
export function TaskNotes({
  notes,
  setNotes,
  saveNotes,
}) {
  return (
    <section className="task-details-section task-details-notes">
      <h3>Notes</h3>

      <textarea
        placeholder="Add notes, links, or reminders..."
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        onBlur={saveNotes}
      />
    </section>
  );
}
