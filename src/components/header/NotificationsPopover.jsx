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
        🔔
        {unreadCount > 0 && <span className="unread-dot" aria-hidden="true" />}
      </button>

      {isOpen && (
        <div className="popover-panel notifications-popover">
          <div className="page-header" style={{ marginBottom: '0.75rem' }}>
            <div>
              <strong>Notifications</strong>
              <p className="page-subtitle">
                {notifications.length} recent updates
              </p>
            </div>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={markAllAsRead}
            >
              Mark all as read
            </button>
          </div>
          <div className="notifications-list">
            {notifications.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`notification-row${item.read ? '' : ' unread'}`}
                onClick={() => markAsRead(item.id)}
              >
                <span>{item.title}</span>
                <small>{item.timeLabel}</small>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
