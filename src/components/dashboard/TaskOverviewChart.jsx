export function TaskOverviewChart({
  total = 0,
  todo = 0,
  inProgress = 0,
  completed = 0,
}) {
  const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <div className="card">
      <div className="page-header">
        <div>
          <h3>Task overview</h3>
          <p className="page-subtitle">{total} tasks this semester</p>
        </div>
        <strong>{completionRate}%</strong>
      </div>
      {/* TODO: Replace placeholder with 3-segment SVG Donut Chart */}
      <div className="state-box">
        <p>{completed} completed</p>
        <small>
          To do: {todo} · In progress: {inProgress} · Completed: {completed}
        </small>
      </div>
    </div>
  );
}
