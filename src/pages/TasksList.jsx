import { EmptyState } from '../components/common';

export function TasksList() {
  return (
    <section>
      <div className="page-header">
        <div>
          <h1 className="page-title">Tasks &amp; Deadlines</h1>
          <p className="page-subtitle">
            Track assignments, exams, and project milestones.
          </p>
        </div>
      </div>
      <EmptyState
        title="No tasks yet"
        description="Task filters, status toggles, and deadline sorting will be implemented here."
      />
    </section>
  );
}
