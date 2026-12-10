import { Link, useParams } from 'react-router-dom';
import { ROUTES } from '../utils';

export function TaskDetails() {
  const { taskId } = useParams();

  return (
    <section>
      <div className="page-header">
        <div>
          <h1 className="page-title">Task Details</h1>
          <p className="page-subtitle">Viewing task ID: {taskId}</p>
        </div>
        <Link to={ROUTES.TASKS} className="btn btn-secondary">
          Back to Tasks
        </Link>
      </div>
      <div className="card">
        <p>Task description, priority, deadline, and checklist will appear here.</p>
      </div>
    </section>
  );
}
