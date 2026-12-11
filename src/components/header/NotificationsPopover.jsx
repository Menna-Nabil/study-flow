import { useRef, useState } from 'react';
import { useNotificationsContext } from '../../context';
import { useClickOutside } from '../../hooks';

/**
 * Header notifications bell button + recent updates popover.
 */
export function NotificationsPopover() {
  const { notifications, unreadCount, markAsRead, markAllAsRead } =
    useNotificationsContext();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);

  useClickOutside(containerRef, () => setIsOpen(false), isOpen);

  return (
    <div ref={containerRef} className="popover-anchor">
      <button
        type="button"
        className="btn btn-secondary icon-btn"
        aria-label="Notifications"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
          <path d="M13.73 21a2 2 0 0 1-3.46 0" />
        </svg>
        {unreadCount > 0 && <span className="unread-dot" aria-hidden="true" />}
      </button>

      {isOpen && (
        <div className="popover-panel notifications-popover">
          <div className="notifications-header">
            <div>
              <strong>Notifications</strong>
              <p className="page-subtitle">
                {notifications.length} recent updates
              </p>
            </div>
            {unreadCount > 0 && (
              <button
                type="button"
                className="btn-link"
                onClick={markAllAsRead}
              >
                Mark all as read
              </button>
            )}
          </div>

          <div className="notifications-list">
            {notifications.length === 0 ? (
              <p className="page-subtitle">No notifications yet.</p>
            ) : (
              notifications.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`notification-row${item.read ? '' : ' unread'}`}
                  onClick={() => markAsRead(item.id)}
                >
                  <span className="notification-dot-badge" aria-hidden="true">
                    •
                  </span>
                  <div className="notification-content">
                    <span className="notification-title">{item.title}</span>
                    <small className="page-subtitle">{item.timeLabel}</small>
                  </div>
                </button>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
