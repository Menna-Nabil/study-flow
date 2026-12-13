import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell } from 'lucide-react';
import { useNotificationsContext } from '../../context';
import { useClickOutside } from '../../hooks';
import { ROUTES, formatRelativeTime } from '../../utils';

const styles = {
  anchor: {
    position: 'relative',
    display: 'inline-flex',
    alignItems: 'center',
  },
  triggerBtn: {
    position: 'relative',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '40px',
    height: '40px',
    borderRadius: '12px',
    border: '1px solid var(--color-border)',
    backgroundColor: 'var(--color-surface)',
    color: 'var(--color-text)',
    cursor: 'pointer',
    transition:
      'transform 0.18s cubic-bezier(0.34, 1.56, 0.64, 1), border-color 0.18s ease, background-color 0.18s ease, color 0.18s ease',
  },
  unreadBadge: {
    position: 'absolute',
    top: '-4px',
    right: '-4px',
    minWidth: '18px',
    height: '18px',
    padding: '0 4px',
    borderRadius: '999px',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'linear-gradient(135deg, #ec4899 0%, #db2777 100%)',
    color: '#ffffff',
    fontSize: '10.5px',
    fontWeight: 700,
    lineHeight: 1,
    fontVariantNumeric: 'tabular-nums',
    letterSpacing: '-0.02em',
    boxShadow: '0 0 0 2px var(--color-surface), 0 3px 8px rgba(219, 39, 119, 0.42)',
    animation: 'bellDotPulse 2.2s infinite ease-in-out',
    pointerEvents: 'none',
  },
  panel: {
    position: 'absolute',
    top: 'calc(100% + 10px)',
    right: 0,
    width: '380px',
    maxWidth: '92vw',
    zIndex: 60,
    backgroundColor: 'var(--color-surface)',
    border: '1px solid var(--color-border)',
    borderRadius: '16px',
    padding: '16px',
    boxSizing: 'border-box',
    boxShadow: 'var(--shadow-md)',
    transformOrigin: 'top right',
    animation: 'popoverEnter 0.24s cubic-bezier(0.16, 1, 0.3, 1) forwards',
  },
  header: {
    display: 'flex',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: '12px',
    marginBottom: '12px',
  },
  titleGroup: {
    fontSize: '15px',
    color: 'var(--color-text)',
  },
  subtitle: {
    margin: '2px 0 0 0',
    fontSize: '13px',
    color: 'var(--color-text-muted)',
  },
  markAllBtn: {
    border: 'none',
    backgroundColor: 'transparent',
    color: 'var(--color-primary)',
    fontSize: '13px',
    fontWeight: 600,
    cursor: 'pointer',
    padding: '2px 4px',
    flexShrink: 0,
    transition: 'opacity 0.15s ease, transform 0.15s ease',
  },
  list: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    maxHeight: '420px',
    overflowY: 'auto',
    paddingRight: '4px',
  },
  rowDot: (isUnread) => ({
    width: '8px',
    height: '8px',
    borderRadius: '999px',
    marginTop: '6px',
    backgroundColor: '#db2777',
    flexShrink: 0,
    opacity: isUnread ? 1 : 0.22,
    transition: 'opacity 0.2s ease',
  }),
  content: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: '3px',
    minWidth: 0,
    flex: 1,
  },
  itemTitle: {
    fontSize: '13.5px',
    fontWeight: 600,
    lineHeight: 1.35,
    textAlign: 'left',
  },
  itemMessage: {
    fontSize: '12.5px',
    lineHeight: 1.4,
    textAlign: 'left',
    color: 'var(--color-text-muted)',
  },
  timeText: {
    fontSize: '11.5px',
    textAlign: 'left',
  },
};

const getTaskDetailsPath = (item) => {
  if (item?.route) return item.route;

  const taskId =
    item?.taskId ??
    item?.relatedTaskId ??
    item?.targetId ??
    item?.data?.taskId ??
    item?.meta?.taskId;

  if (!taskId) return null;

  if (ROUTES.TASK_DETAILS) {
    return String(ROUTES.TASK_DETAILS)
      .replace(':taskId', taskId)
      .replace(':id', taskId);
  }

  return `${ROUTES.TASKS || '/tasks'}/${taskId}`;
};

export function NotificationsPopover() {
  const {
    notifications,
    unreadCount,
    loading,
    markAsRead,
    markAllAsRead,
  } = useNotificationsContext();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);
  const navigate = useNavigate();

  useClickOutside(containerRef, () => setIsOpen(false), isOpen);

  const handleNotificationClick = async (item) => {
    if (!item.isRead) {
      await markAsRead(item.id);
    }
    setIsOpen(false);

    const detailsPath = getTaskDetailsPath(item);
    if (detailsPath) {
      navigate(detailsPath);
    }
  };

  return (
    <div ref={containerRef} style={styles.anchor}>
      <style>{`
        @keyframes popoverEnter {
          0% {
            opacity: 0;
            transform: translateY(-8px) scale(0.96);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        @keyframes bellDotPulse {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.12);
          }
        }
        .notif-trigger:hover {
          border-color: var(--color-primary-accent);
          background-color: var(--color-primary-soft);
          color: var(--color-primary);
        }
        .notif-trigger:active {
          transform: scale(0.93);
        }
        .notif-mark-all:hover {
          opacity: 0.78;
        }
        .notif-list .notif-row {
          display: flex !important;
          flex-direction: row !important;
          align-items: flex-start !important;
          justify-content: flex-start !important;
          gap: 10px !important;
          width: 100% !important;
          padding: 12px 14px !important;
          border-radius: 12px !important;
          text-align: left !important;
          box-sizing: border-box !important;
          cursor: pointer !important;
          transition: transform 0.18s ease, background-color 0.2s ease, border-color 0.2s ease !important;
        }
        .notif-list .notif-row.is-unread,
        .notif-list .notif-row.is-unread:hover,
        .notif-list .notif-row.is-unread:focus,
        .notif-list .notif-row.is-unread:focus-visible {
          background-color: var(--color-primary-soft) !important;
          border: 1px solid var(--color-primary-border-soft) !important;
          color: var(--color-text) !important;
        }
        .notif-list .notif-row.is-read,
        .notif-list .notif-row.is-read:hover,
        .notif-list .notif-row.is-read:focus,
        .notif-list .notif-row.is-read:focus-visible {
          background-color: var(--color-surface) !important;
          border: 1px solid var(--color-border) !important;
          color: var(--color-text) !important;
        }
        .notif-list .notif-row:hover {
          transform: translateX(3px) !important;
          border-color: var(--color-primary-accent) !important;
        }
        .notif-list .notif-row:focus,
        .notif-list .notif-row:focus-visible {
          outline: none !important;
          box-shadow: 0 0 0 2px var(--color-primary-ring) !important;
        }
        .notif-list .notif-row:active {
          transform: scale(0.99) !important;
        }
        .notif-list .notif-row .notif-title {
          color: var(--color-text) !important;
        }
        .notif-list .notif-row .notif-time {
          color: var(--color-text-muted) !important;
        }
        .notif-list {
          scrollbar-width: thin;
          scrollbar-color: var(--color-primary-accent) var(--color-surface-muted);
        }
        .notif-list::-webkit-scrollbar {
          width: 6px;
        }
        .notif-list::-webkit-scrollbar-track {
          background: var(--color-surface-muted);
          border-radius: 999px;
        }
        .notif-list::-webkit-scrollbar-thumb {
          background-color: var(--color-primary-accent);
          border-radius: 999px;
        }
        .notif-list::-webkit-scrollbar-thumb:hover {
          background-color: var(--color-primary);
        }
      `}</style>

      <button
        type="button"
        className="notif-trigger"
        style={styles.triggerBtn}
        aria-label={
          unreadCount > 0
            ? `Notifications (${unreadCount} unread)`
            : 'Notifications'
        }
        aria-expanded={isOpen}
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <Bell size={18} strokeWidth={1.75} aria-hidden="true" />
        {unreadCount > 0 && (
          <span style={styles.unreadBadge} aria-hidden="true">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <div style={styles.panel} role="dialog" aria-label="Notifications">
          <div style={styles.header}>
            <div style={styles.titleGroup}>
              <strong>Notifications</strong>
              <p style={styles.subtitle}>
                {unreadCount > 0
                  ? `${unreadCount} unread of ${notifications.length}`
                  : `${notifications.length} recent updates`}
              </p>
            </div>
            {unreadCount > 0 && (
              <button
                type="button"
                className="notif-mark-all"
                style={styles.markAllBtn}
                onClick={markAllAsRead}
              >
                Mark all as read
              </button>
            )}
          </div>

          <div className="notif-list" style={styles.list}>
            {loading ? (
              <p style={styles.subtitle}>Loading notifications...</p>
            ) : notifications.length === 0 ? (
              <p style={styles.subtitle}>No notifications yet.</p>
            ) : (
              notifications.map((item) => {
                const isUnread = !item.isRead;
                const timeText =
                  item.timeLabel || formatRelativeTime(item.createdAt);
                return (
                  <button
                    key={item.id}
                    type="button"
                    className={`notif-row ${isUnread ? 'is-unread' : 'is-read'}`}
                    onClick={() => handleNotificationClick(item)}
                  >
                    <span style={styles.rowDot(isUnread)} aria-hidden="true" />
                    <div style={styles.content}>
                      <span className="notif-title" style={styles.itemTitle}>
                        {item.title || item.message}
                      </span>
                      {item.title && item.message && (
                        <span style={styles.itemMessage}>{item.message}</span>
                      )}
                      {timeText && (
                        <small className="notif-time" style={styles.timeText}>
                          {timeText}
                        </small>
                      )}
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}
