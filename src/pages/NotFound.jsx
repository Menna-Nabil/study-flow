import { Link } from 'react-router-dom';
import { ROUTES } from '../utils';

export function NotFound() {
  return (
    <section className="state-box">
      <h1>404 — Page Not Found</h1>
      <p>The page you are looking for does not exist.</p>
      <Link to={ROUTES.DASHBOARD} className="btn btn-primary">
        Go to Dashboard
      </Link>
    </section>
  );
}
