import { Link, NavLink } from 'react-router-dom';
import { ProgressBar } from '../components/common';
import { useAppContext, useTasksContext } from '../context';
import { ROUTES, TASK_STATUS } from '../utils';

const NAV_ITEMS = [
  { to: ROUTES.DASHBOARD, label: 'Dashboard', end: true, icon: '▦' },
  { to: ROUTES.COURSES, label: 'Courses', icon: '📖' },
  { to: ROUTES.TASKS, label: 'Tasks', icon: '☑' },
  { to: ROUTES.PROFILE, label: 'Profile & Settings', icon: '⚙' },
];

export function Sidebar() {
  const { student, mobileSidebarOpen, setMobileSidebarOpen } = useAppContext();
  const { tasks } = useTasksContext();

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(
    (task) => task.status === TASK_STATUS.DONE
  ).length;

  return (
    <>
      {mobileSidebarOpen && (
        <div
          className="sidebar-backdrop mobile-only"
          onClick={() => setMobileSidebarOpen(false)}
          aria-hidden="true"
        />
      )}
      <aside className={`app-sidebar${mobileSidebarOpen ? ' open' : ''}`}>
        <div className="sidebar-top">
          <Link
            to={ROUTES.DASHBOARD}
            className="sidebar-brand"
            onClick={() => setMobileSidebarOpen(false)}
          >
            <span className="brand-badge" aria-hidden="true">
              ✦
            </span>
            <span>Campus Flow</span>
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
              <span className="sidebar-link__icon" aria-hidden="true">
                {item.icon}
              </span>
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="card sidebar-progress">
            <small className="eyebrow">THIS SEMESTER</small>
            <ProgressBar
              value={completedTasks}
              max={totalTasks}
              label="Course progress"
            />
            <small className="page-subtitle">
              {completedTasks} of {totalTasks} tasks completed
            </small>
          </div>

          <Link
            to={ROUTES.PROFILE}
            className="card sidebar-profile"
            onClick={() => setMobileSidebarOpen(false)}
          >
            <span className="avatar-circle">{student.initials}</span>
            <div className="sidebar-profile__info">
              <strong>{student.fullName}</strong>
              <small className="page-subtitle">{student.major}</small>
            </div>
            <span className="sidebar-profile__more" aria-hidden="true">
              ⋯
            </span>
          </Link>
        </div>
      </aside>
    </>
  );
}
