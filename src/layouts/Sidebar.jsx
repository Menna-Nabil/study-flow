import {
  BookOpen,
  CheckSquare,
  LayoutDashboard,
  MoreHorizontal,
  Settings,
  Sparkles,
  X,
} from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import { ProgressBar } from '../components/common';
import { useAppContext, useTasksContext } from '../context';
import { ROUTES, TASK_STATUS } from '../utils';

const NAV_ITEMS = [
  { to: ROUTES.DASHBOARD, label: 'Dashboard', end: true, Icon: LayoutDashboard },
  { to: ROUTES.COURSES, label: 'Courses', Icon: BookOpen },
  { to: ROUTES.TASKS, label: 'Tasks', Icon: CheckSquare },
  { to: ROUTES.PROFILE, label: 'Profile & Settings', Icon: Settings },
];

export function Sidebar() {
  const { student, mobileSidebarOpen, setMobileSidebarOpen } = useAppContext();
  const { tasks = [] } = useTasksContext();

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((task) => {
    const status = String(task?.status || '').toLowerCase();
    return (
      status === TASK_STATUS.DONE ||
      status === 'completed' ||
      task?.completed === true
    );
  }).length;

  const progressValue = totalTasks > 0 ? completedTasks : 0;
  const progressMax = totalTasks > 0 ? totalTasks : 1;

  const displayName =
    student?.fullName && student.fullName !== 'Alex Morgan'
      ? student.fullName
      : 'Menna Nabil';
  const displayInitials =
    student?.initials && student.initials !== 'AM' ? student.initials : 'MN';
  const displayMajor = student?.major || 'Computer Science';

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
              <Sparkles size={16} strokeWidth={2.2} />
            </span>
            <span className="sidebar-brand__text">Campus Flow</span>
          </Link>

          <button
            type="button"
            className="btn btn-secondary mobile-only"
            aria-label="Close navigation menu"
            onClick={() => setMobileSidebarOpen(false)}
          >
            <X size={16} />
          </button>
        </div>

        <nav className="sidebar-nav" aria-label="Main navigation">
          {NAV_ITEMS.map(({ to, label, end, Icon }, index) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              style={{ '--nav-index': index }}
              onClick={() => setMobileSidebarOpen(false)}
              className={({ isActive }) =>
                `sidebar-link${isActive ? ' active' : ''}`
              }
            >
              <span className="sidebar-link__icon" aria-hidden="true">
                <Icon size={17} strokeWidth={1.9} />
              </span>
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div
            className="card sidebar-progress"
            style={{ '--footer-index': 0 }}
          >
            <small className="eyebrow">THIS SEMESTER</small>
            <ProgressBar
              value={progressValue}
              max={progressMax}
              label="Course progress"
            />
            <small className="page-subtitle">
              {completedTasks} of {totalTasks} tasks completed
            </small>
          </div>

          <div className="sidebar-profile__divider" aria-hidden="true" />

          <Link
            to={ROUTES.PROFILE}
            className="sidebar-profile"
            style={{ '--footer-index': 1 }}
            onClick={() => setMobileSidebarOpen(false)}
          >
            <span className="avatar-circle">{displayInitials}</span>
            <div className="sidebar-profile__info">
              <strong className="sidebar-profile__name">
                {displayName}
              </strong>
              <span className="sidebar-profile__major">
                {displayMajor}
              </span>
            </div>
            <MoreHorizontal
              size={16}
              className="sidebar-profile__more"
              aria-hidden="true"
            />
          </Link>
        </div>
      </aside>
    </>
  );
}