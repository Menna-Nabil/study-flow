import { Link, NavLink } from 'react-router-dom';
import { ProgressBar } from '../components/common';
import { useAppContext } from '../context';
import { ROUTES } from '../utils';

const NAV_ITEMS = [
  { to: ROUTES.DASHBOARD, label: 'Dashboard', end: true },
  { to: ROUTES.COURSES, label: 'Courses' },
  { to: ROUTES.TASKS, label: 'Tasks' },
  { to: ROUTES.PROFILE, label: 'Profile & Settings' },
];

export function Sidebar() {
  const { student, mobileSidebarOpen, setMobileSidebarOpen } = useAppContext();

  return (
    <aside className={`app-sidebar${mobileSidebarOpen ? ' open' : ''}`}>
      <div className="sidebar-top">
        <Link to={ROUTES.DASHBOARD} className="sidebar-brand">
          Campus Flow
        </Link>
        <button
          type="button"
          className="btn btn-secondary mobile-only"
          aria-label="Close navigation menu"
          onClick={() => setMobileSidebarOpen(false)}
        >
          ✕
        </button>
      </div>

      <nav className="sidebar-nav" aria-label="Main navigation">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            onClick={() => setMobileSidebarOpen(false)}
            className={({ isActive }) =>
              `sidebar-link${isActive ? ' active' : ''}`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="card sidebar-progress">
          <small className="eyebrow">THIS SEMESTER</small>
          <ProgressBar value={34} max={50} label="Course progress" />
          <small className="page-subtitle">34 of 50 tasks completed</small>
        </div>

        <Link to={ROUTES.PROFILE} className="card sidebar-profile">
          <span className="avatar-circle">{student.initials}</span>
          <div>
            <strong>{student.fullName}</strong>
            <small className="page-subtitle">{student.major}</small>
          </div>
        </Link>
      </div>
    </aside>
  );
}
