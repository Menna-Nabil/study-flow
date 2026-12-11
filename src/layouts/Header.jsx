import { Link } from 'react-router-dom';
import { GlobalSearch, NotificationsPopover } from '../components/header';
import { useAppContext } from '../context';
import { ROUTES } from '../utils';

export function Header({ onQuickAdd }) {
  const { student, theme, toggleTheme, setMobileSidebarOpen } = useAppContext();

  return (
    <header className="app-header">
      <div className="header-left">
        <button
          type="button"
          className="btn btn-secondary mobile-only"
          aria-label="Open navigation menu"
          onClick={() => setMobileSidebarOpen(true)}
        >
          ☰
        </button>
        <GlobalSearch />
      </div>

      <div className="header-actions">
        <button
          type="button"
          className="btn btn-primary"
          onClick={onQuickAdd}
        >
          + Quick add
        </button>

        <button
          type="button"
          className="btn btn-secondary icon-btn"
          aria-label={
            theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'
          }
          onClick={toggleTheme}
        >
          {theme === 'light' ? '🌙' : '☀️'}
        </button>

        <NotificationsPopover />

        <Link
          to={ROUTES.PROFILE}
          className="avatar-circle"
          aria-label="Profile and Settings"
        >
          {student.initials}
        </Link>
      </div>
    </header>
  );
}
