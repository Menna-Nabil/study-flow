import { Link } from 'react-router-dom';
import { ROUTES } from '../../utils';

export function RecentTasksRow({ tasks = [] }) {
  return (
    <div className="card">
      <div className="page-header">
        <div>
          <h3>Recently updated</h3>
          <p className="page-subtitle">Tasks you&apos;ve worked on lately</p>
        </div>
        <Link to={ROUTES.TASKS} className="btn btn-secondary">
          View all tasks
        </Link>
      </div>
      {tasks.length === 0 ? (
        <p className="page-subtitle">No recently updated tasks.</p>
      ) : (
        <div className="recent-grid">
          {tasks.map((task) => (
            <div key={task.id} className="card">
              <strong>{task.title}</strong>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
