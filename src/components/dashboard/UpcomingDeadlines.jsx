import { Link } from 'react-router-dom';
import { ROUTES } from '../../utils';

export function UpcomingDeadlines({ tasks = [] }) {
  return (
    <div className="card">
      <div className="page-header">
        <div>
          <h3>Upcoming deadlines</h3>
          <p className="page-subtitle">Your next assignments and milestones</p>
        </div>
        <Link to={ROUTES.TASKS} className="btn btn-secondary">
          View all &gt;
        </Link>
      </div>
      {tasks.length === 0 ? (
        <p className="page-subtitle">No upcoming deadlines.</p>
      ) : (
        <ul className="simple-list">
          {tasks.map((task) => (
            <li key={task.id}>{task.title}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
