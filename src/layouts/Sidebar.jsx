import { NavLink } from 'react-router-dom';
import { ROUTES } from '../utils';

const NAV_ITEMS = [
  { to: ROUTES.DASHBOARD, label: 'Dashboard', end: true },
  { to: ROUTES.COURSES, label: 'Courses' },
  { to: ROUTES.TASKS, label: 'Tasks' },
  { to: ROUTES.PROFILE, label: 'Profile & Settings' },
];

export function Sidebar() {
  return (
    <aside className="app-sidebar">
      <div className="sidebar-brand">Campus Flow</div>
      <nav className="sidebar-nav" aria-label="Main navigation">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) =>
              `sidebar-link${isActive ? ' active' : ''}`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
