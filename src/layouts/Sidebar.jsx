import { NavLink } from 'react-router-dom';
import { useAppContext } from '../context';
import { ROUTES } from '../utils';

const NAV_ITEMS = [
  { to: ROUTES.DASHBOARD, label: 'Dashboard', end: true },
  { to: ROUTES.COURSES, label: 'Courses' },
  { to: ROUTES.TASKS, label: 'Tasks' },
  { to: ROUTES.PROFILE, label: 'Profile & Settings' },
];

export function Sidebar() {
  const { mobileSidebarOpen, setMobileSidebarOpen } = useAppContext();

  return (
    <aside className={`app-sidebar${mobileSidebarOpen ? ' open' : ''}`}>
      <div className="sidebar-top">
        <span className="sidebar-brand">Campus Flow</span>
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
    </aside>
  );
}
