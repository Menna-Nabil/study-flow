import { Link } from 'react-router-dom';
import { Menu, Moon, Plus, Sun } from 'lucide-react';
import { GlobalSearch, NotificationsPopover } from '../components/header';
import { useAppContext } from '../context';
import { ROUTES } from '../utils';

export function Header({ onQuickAdd }) {
  const { student, theme, toggleTheme, setMobileSidebarOpen } = useAppContext();

  const avatarInitials = student?.initials || 'CF';
  const avatarTitle = student?.fullName || student?.name || 'Profile and Settings';

  return (
    <header className="app-header cf-header">
      <style>{`
        .cf-header {
          animation: cfHeaderFadeIn 0.35s cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        @keyframes cfHeaderFadeIn {
          0% {
            opacity: 0;
            transform: translateY(-6px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .cf-header .btn {
          transition: transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1),
                      box-shadow 0.2s ease,
                      border-color 0.2s ease,
                      background-color 0.2s ease,
                      color 0.2s ease,
                      filter 0.2s ease;
        }
        .cf-header .btn-primary:hover {
          transform: translateY(-2px);
          filter: brightness(1.05);
          box-shadow: 0 10px 22px var(--color-primary-ring);
        }
        .cf-header .btn-primary:active {
          transform: translateY(0) scale(0.98);
        }
        .cf-header .cf-quick-add-btn svg {
          transition: transform 0.22s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        .cf-header .cf-quick-add-btn:hover svg {
          transform: rotate(90deg) scale(1.1);
        }

        [data-theme='dark'] .cf-header .cf-quick-add-btn {
          background-color: #492940 !important;
          border: 1.5px solid #F472B6 !important;
          color: #F472B6 !important;
          border-radius: 12px !important;
          font-weight: 600;
          box-shadow: 0 0 14px rgba(244, 114, 182, 0.22) !important;
        }
        [data-theme='dark'] .cf-header .cf-quick-add-btn:hover {
          transform: translateY(-2px);
          filter: none;
          background-color: rgba(244, 114, 182, 0.16) !important;
          border-color: #F472B6 !important;
          color: #F472B6 !important;
          box-shadow: 0 0 18px rgba(244, 114, 182, 0.35) !important;
        }
        [data-theme='dark'] .cf-header .cf-quick-add-btn:active {
          transform: translateY(0) scale(0.98);
        }

        .cf-header .header-actions .btn-secondary,
        .cf-header .header-left .btn-secondary,
        .cf-header .header-actions > div button,
        .cf-header .header-actions > button {
          transition: transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1),
                      border-color 0.2s ease,
                      background-color 0.2s ease,
                      color 0.2s ease,
                      box-shadow 0.2s ease;
        }

        .cf-header .header-actions .btn-secondary:hover,
        .cf-header .header-left .btn-secondary:hover,
        .cf-header .header-actions > div button:hover,
        .cf-header .header-actions > button:hover {
          transform: translateY(-2px);
          border-color: var(--color-primary-accent) !important;
          background-color: var(--color-primary-soft) !important;
          color: var(--color-primary) !important;
          box-shadow: 0 6px 16px var(--color-primary-ring) !important;
        }

        .cf-header .header-actions > div button:hover svg,
        .cf-header .header-actions .btn-secondary:hover svg {
          stroke: var(--color-primary);
          transform: scale(1.08);
        }

        .cf-header .header-actions > div button svg,
        .cf-header .header-actions .btn-secondary svg {
          transition: transform 0.2s ease, stroke 0.2s ease;
        }

        .cf-header .header-actions .btn-secondary:active,
        .cf-header .header-left .btn-secondary:active,
        .cf-header .header-actions > div button:active,
        .cf-header .header-actions > button:active {
          transform: scale(0.96);
        }

        .cf-header .avatar-circle {
          transition: transform 0.22s cubic-bezier(0.34, 1.56, 0.64, 1),
                      box-shadow 0.22s ease;
        }
        .cf-header .avatar-circle:hover {
          transform: translateY(-2px) scale(1.06) rotate(-3deg);
          box-shadow: 0 8px 20px var(--color-primary-ring);
        }

        @media (prefers-reduced-motion: reduce) {
          .cf-header,
          .cf-header .btn,
          .cf-header .cf-quick-add-btn svg,
          .cf-header .header-actions > div button svg,
          .cf-header .header-actions .btn-secondary svg,
          .cf-header .avatar-circle {
            animation: none;
            transition: none;
          }
          .cf-header .btn-primary:hover,
          .cf-header .cf-quick-add-btn:hover svg,
          .cf-header .header-actions .btn-secondary:hover,
          .cf-header .header-left .btn-secondary:hover,
          .cf-header .header-actions > div button:hover,
          .cf-header .header-actions > button:hover,
          .cf-header .header-actions > div button:hover svg,
          .cf-header .header-actions .btn-secondary:hover svg,
          .cf-header .avatar-circle:hover {
            transform: none;
          }
        }
      `}</style>

      <div className="header-left">
        <button
          type="button"
          className="btn btn-secondary mobile-only"
          aria-label="Open navigation menu"
          onClick={() => setMobileSidebarOpen(true)}
        >
          <Menu size={18} strokeWidth={1.75} aria-hidden="true" />
        </button>
        <GlobalSearch />
      </div>

      <div className="header-actions">
        <button
          type="button"
          className="btn btn-primary cf-quick-add-btn"
          onClick={onQuickAdd}
        >
          <Plus size={16} strokeWidth={2} aria-hidden="true" />
          <span>Quick add</span>
        </button>

        <button
          type="button"
          className="btn btn-secondary icon-btn"
          aria-label={
            theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'
          }
          onClick={toggleTheme}
        >
          {theme === 'light' ? (
            <Moon size={18} strokeWidth={1.75} aria-hidden="true" />
          ) : (
            <Sun size={18} strokeWidth={1.75} aria-hidden="true" />
          )}
        </button>

        <NotificationsPopover />

        <Link
          to={ROUTES.PROFILE}
          className="avatar-circle"
          title={avatarTitle}
          aria-label={avatarTitle}
        >
          {avatarInitials}
        </Link>
      </div>
    </header>
  );
}