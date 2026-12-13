import { useMemo, useState } from "react";

function AdminNotifications() {
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: "application",
      icon: "📄",
      title: "New application received",
      message:
        "Jiya Singla has applied for the Deloitte Business Analyst placement drive.",
      time: "20 minutes ago",
      date: "Today",
      unread: true,
    },
    {
      id: 2,
      type: "recruiter",
      icon: "🏢",
      title: "New recruiter registered",
      message:
        "Infosys has registered as a new recruiter on the CPMS placement portal.",
      time: "1 hour ago",
      date: "Today",
      unread: true,
    },
    {
      id: 3,
      type: "drive",
      icon: "💼",
      title: "Placement drive published",
      message:
        "Microsoft Software Engineer placement drive has been published successfully.",
      time: "2 hours ago",
      date: "Today",
      unread: true,
    },
    {
      id: 4,
      type: "interview",
      icon: "🎤",
      title: "Interviews scheduled",
      message:
        "12 interviews have been scheduled for students participating in the current drives.",
      time: "4 hours ago",
      date: "Today",
      unread: false,
    },
    {
      id: 5,
      type: "selection",
      icon: "🏆",
      title: "Students selected",
      message:
        "8 students have been marked as selected this week across active placement drives.",
      time: "Yesterday",
      date: "21 Aug 2026",
      unread: false,
    },
    {
      id: 6,
      type: "drive",
      icon: "⏰",
      title: "Drive deadline approaching",
      message:
        "Deloitte Business Analyst applications will close on 30 Aug 2026.",
      time: "Yesterday",
      date: "21 Aug 2026",
      unread: false,
    },
    {
      id: 7,
      type: "system",
      icon: "⚙️",
      title: "System maintenance scheduled",
      message:
        "CPMS system maintenance is scheduled for 24 Aug 2026 from 11:00 PM to 12:00 AM.",
      time: "2 days ago",
      date: "20 Aug 2026",
      unread: false,
    },
  ]);

  const [activeFilter, setActiveFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [selectedNotification, setSelectedNotification] =
    useState(null);

  const unreadCount = notifications.filter(
    (item) => item.unread
  ).length;

  const filteredNotifications = useMemo(() => {
    return notifications.filter((notification) => {
      const matchesFilter =
        activeFilter === "All"
          ? true
          : activeFilter === "Unread"
          ? notification.unread
          : notification.type === activeFilter;

      const searchText = search.toLowerCase().trim();

      const matchesSearch =
        !searchText ||
        notification.title.toLowerCase().includes(searchText) ||
        notification.message.toLowerCase().includes(searchText);

      return matchesFilter && matchesSearch;
    });
  }, [notifications, activeFilter, search]);

  const markAsRead = (id) => {
    setNotifications((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              unread: false,
            }
          : item
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications((prev) =>
      prev.map((item) => ({
        ...item,
        unread: false,
      }))
    );
  };

  const deleteNotification = (id) => {
    setNotifications((prev) =>
      prev.filter((item) => item.id !== id)
    );

    if (
      selectedNotification &&
      selectedNotification.id === id
    ) {
      setSelectedNotification(null);
    }
  };

  const openNotification = (notification) => {
    markAsRead(notification.id);
    setSelectedNotification({
      ...notification,
      unread: false,
    });
  };

  const getTypeLabel = (type) => {
    const labels = {
      application: "Applications",
      recruiter: "Recruiters",
      drive: "Placement Drives",
      interview: "Interviews",
      selection: "Placements",
      system: "System",
    };

    return labels[type] || "General";
  };

  return (
    <div className="admin-notifications-page">

      {/* =====================================================
          HEADER
      ===================================================== */}

      <div className="admin-notification-page-header">

        <div>
          <span className="admin-notification-kicker">
            SYSTEM UPDATES
          </span>

          <h1>Notifications</h1>

          <p>
            Stay informed about placement activities,
            applications, recruiters and system updates.
          </p>
        </div>

        <button
          type="button"
          className="mark-all-btn"
          onClick={markAllAsRead}
          disabled={unreadCount === 0}
        >
          ✓ Mark all as read
        </button>

      </div>

      {/* =====================================================
          STATS
      ===================================================== */}

      <div className="notification-stats">

        <NotificationStat
          icon="♢"
          label="Total Notifications"
          value={notifications.length}
          type="blue"
        />

        <NotificationStat
          icon="●"
          label="Unread"
          value={unreadCount}
          type="red"
        />

        <NotificationStat
          icon="💼"
          label="Placement Updates"
          value={
            notifications.filter(
              (item) => item.type === "drive"
            ).length
          }
          type="purple"
        />

        <NotificationStat
          icon="🎤"
          label="Interview Updates"
          value={
            notifications.filter(
              (item) => item.type === "interview"
            ).length
          }
          type="orange"
        />

      </div>

      {/* =====================================================
          FILTER / SEARCH
      ===================================================== */}

      <section className="notification-toolbar">

        <div className="notification-filters">

          {[
            ["All", "All"],
            ["Unread", "Unread"],
            ["application", "Applications"],
            ["recruiter", "Recruiters"],
            ["drive", "Drives"],
            ["interview", "Interviews"],
          ].map(([value, label]) => (
            <button
              key={value}
              type="button"
              className={`notification-filter ${
                activeFilter === value
                  ? "active"
                  : ""
              }`}
              onClick={() => setActiveFilter(value)}
            >
              {label}

              {value === "Unread" && (
                <span className="filter-count">
                  {unreadCount}
                </span>
              )}
            </button>
          ))}

        </div>

        <div className="notification-search">
          <span>⌕</span>

          <input
            type="text"
            placeholder="Search notifications..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />

          {search && (
            <button
              type="button"
              className="clear-search"
              onClick={() => setSearch("")}
            >
              ×
            </button>
          )}
        </div>

      </section>

      {/* =====================================================
          NOTIFICATION LIST
      ===================================================== */}

      <section className="notification-panel">

        <div className="notification-panel-header">

          <div>
            <span className="notification-panel-kicker">
              ACTIVITY FEED
            </span>

            <h2>
              Recent Notifications
            </h2>
          </div>

          <span className="notification-count-label">
            {filteredNotifications.length}{" "}
            {filteredNotifications.length === 1
              ? "notification"
              : "notifications"}
          </span>

        </div>

        <div className="notification-list">

          {filteredNotifications.length === 0 ? (

            <div className="notification-empty">

              <div className="notification-empty-icon">
                ♢
              </div>

              <h3>
                No notifications found
              </h3>

              <p>
                Try changing your filter or search term.
              </p>

            </div>

          ) : (

            filteredNotifications.map(
              (notification) => (
                <NotificationRow
                  key={notification.id}
                  notification={notification}
                  typeLabel={getTypeLabel(
                    notification.type
                  )}
                  onOpen={() =>
                    openNotification(
                      notification
                    )
                  }
                  onRead={() =>
                    markAsRead(notification.id)
                  }
                  onDelete={() =>
                    deleteNotification(
                      notification.id
                    )
                  }
                />
              )
            )

          )}

        </div>

      </section>

      {/* =====================================================
          QUICK SUMMARY
      ===================================================== */}

      <section className="notification-summary-grid">

        <div className="notification-summary-card">

          <div className="summary-icon">
            📊
          </div>

          <div>
            <span>PLACEMENT ACTIVITY</span>

            <h3>
              Active recruitment is increasing
            </h3>

            <p>
              New drives, applications and recruiter
              registrations are being added regularly.
            </p>
          </div>

        </div>

        <div className="notification-summary-card">

          <div className="summary-icon purple">
            🔔
          </div>

          <div>
            <span>ACTION REQUIRED</span>

            <h3>
              {unreadCount} unread updates
            </h3>

            <p>
              Review unread notifications to keep
              track of important placement activities.
            </p>
          </div>

        </div>

      </section>

      {/* =====================================================
          DETAILS MODAL
      ===================================================== */}

      {selectedNotification && (

        <div
          className="admin-notification-overlay"
          onMouseDown={(event) => {
            if (
              event.target ===
              event.currentTarget
            ) {
              setSelectedNotification(null);
            }
          }}
        >

          <div className="admin-notification-modal">

            <div className="notification-modal-header">

              <div className="notification-modal-icon">
                {selectedNotification.icon}
              </div>

              <div>
                <span>
                  {getTypeLabel(
                    selectedNotification.type
                  )}
                </span>

                <h2>
                  {selectedNotification.title}
                </h2>

                <p>
                  {selectedNotification.date} ·{" "}
                  {selectedNotification.time}
                </p>
              </div>

              <button
                type="button"
                className="notification-modal-close"
                onClick={() =>
                  setSelectedNotification(null)
                }
              >
                ×
              </button>

            </div>

            <div className="notification-modal-body">

              <p>
                {selectedNotification.message}
              </p>

              <div className="notification-modal-info">

                <div>
                  <span>TYPE</span>

                  <strong>
                    {getTypeLabel(
                      selectedNotification.type
                    )}
                  </strong>
                </div>

                <div>
                  <span>STATUS</span>

                  <strong className="read-status">
                    Read
                  </strong>
                </div>

              </div>

            </div>

            <div className="notification-modal-actions">

              <button
                type="button"
                className="notification-modal-secondary"
                onClick={() =>
                  deleteNotification(
                    selectedNotification.id
                  )
                }
              >
                Delete
              </button>

              <button
                type="button"
                className="notification-modal-primary"
                onClick={() =>
                  setSelectedNotification(null)
                }
              >
                Done
              </button>

            </div>

          </div>

        </div>

      )}

      {/* =====================================================
          CSS
      ===================================================== */}

      <style>{`

        .admin-notifications-page {
          width: 100%;
          padding-bottom: 40px;
          animation: adminNotificationFade .25s ease;
        }

        @keyframes adminNotificationFade {
          from {
            opacity: 0;
            transform: translateY(6px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* HEADER */

        .admin-notification-page-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 20px;
          margin-bottom: 24px;
        }

        .admin-notification-kicker {
          display: block;
          color: #94a3b8;
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 1.4px;
          margin-bottom: 6px;
        }

        .admin-notification-page-header h1 {
          margin: 0;
          color: #0f172a;
          font-size: 30px;
          letter-spacing: -.8px;
        }

        .admin-notification-page-header p {
          margin: 7px 0 0;
          color: #64748b;
          font-size: 12px;
        }

        .mark-all-btn {
          border: 1px solid #dbe3ef;
          background: white;
          color: #2563eb;
          padding: 10px 14px;
          border-radius: 9px;
          font-size: 9px;
          font-weight: 800;
          cursor: pointer;
        }

        .mark-all-btn:hover:not(:disabled) {
          background: #eff6ff;
          border-color: #bfdbfe;
        }

        .mark-all-btn:disabled {
          opacity: .5;
          cursor: not-allowed;
        }

        /* STATS */

        .notification-stats {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 15px;
          margin-bottom: 20px;
        }

        .notification-stat {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 17px;
          background: white;
          border: 1px solid #e7ecf3;
          border-radius: 15px;
          box-shadow: 0 6px 22px rgba(15,23,42,.03);
        }

        .notification-stat-icon {
          width: 40px;
          height: 40px;
          border-radius: 11px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 15px;
          font-weight: 800;
        }

        .notification-stat.blue
        .notification-stat-icon {
          background: #dbeafe;
          color: #2563eb;
        }

        .notification-stat.red
        .notification-stat-icon {
          background: #fee2e2;
          color: #dc2626;
        }

        .notification-stat.purple
        .notification-stat-icon {
          background: #ede9fe;
          color: #7c3aed;
        }

        .notification-stat.orange
        .notification-stat-icon {
          background: #fef3c7;
          color: #a16207;
        }

        .notification-stat span {
          display: block;
          color: #94a3b8;
          font-size: 8px;
        }

        .notification-stat strong {
          display: block;
          margin-top: 4px;
          color: #172033;
          font-size: 18px;
        }

        /* TOOLBAR */

        .notification-toolbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 15px;
          padding: 5px;
          margin-bottom: 15px;
        }

        .notification-filters {
          display: flex;
          flex-wrap: wrap;
          gap: 5px;
        }

        .notification-filter {
          border: 1px solid transparent;
          background: #f1f5f9;
          color: #64748b;
          padding: 8px 10px;
          border-radius: 8px;
          font-size: 8px;
          font-weight: 700;
          cursor: pointer;
        }

        .notification-filter:hover {
          color: #2563eb;
        }

        .notification-filter.active {
          background: #2563eb;
          color: white;
        }

        .filter-count {
          margin-left: 5px;
          padding: 2px 5px;
          border-radius: 20px;
          background: rgba(255,255,255,.2);
        }

        .notification-filter:not(.active)
        .filter-count {
          background: #e2e8f0;
          color: #475569;
        }

        .notification-search {
          min-width: 240px;
          display: flex;
          align-items: center;
          gap: 7px;
          padding: 9px 11px;
          background: white;
          border: 1px solid #dbe3ef;
          border-radius: 9px;
        }

        .notification-search > span {
          color: #94a3b8;
          font-size: 13px;
        }

        .notification-search input {
          width: 100%;
          border: 0;
          outline: 0;
          background: transparent;
          color: #172033;
          font-size: 9px;
        }

        .clear-search {
          border: 0;
          background: #f1f5f9;
          color: #64748b;
          width: 20px;
          height: 20px;
          border-radius: 6px;
          cursor: pointer;
        }

        /* MAIN PANEL */

        .notification-panel {
          background: white;
          border: 1px solid #e7ecf3;
          border-radius: 18px;
          padding: 22px;
          box-shadow: 0 7px 25px rgba(15,23,42,.03);
          margin-bottom: 20px;
        }

        .notification-panel-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 15px;
          margin-bottom: 18px;
        }

        .notification-panel-kicker {
          color: #94a3b8;
          font-size: 8px;
          font-weight: 800;
          letter-spacing: 1.2px;
        }

        .notification-panel-header h2 {
          margin: 5px 0 0;
          color: #172033;
          font-size: 17px;
        }

        .notification-count-label {
          color: #94a3b8;
          font-size: 8px;
        }

        /* ROW */

        .notification-list {
          display: flex;
          flex-direction: column;
        }

        .notification-row {
          position: relative;
          display: grid;
          grid-template-columns: 43px 1fr auto;
          gap: 12px;
          align-items: flex-start;
          padding: 16px 0;
          border-top: 1px solid #edf1f5;
          cursor: pointer;
        }

        .notification-row:first-child {
          border-top: 0;
        }

        .notification-row:hover {
          background: #fbfcff;
        }

        .notification-row.unread {
          background: #f8fbff;
        }

        .notification-row.unread::before {
          content: "";
          position: absolute;
          left: -22px;
          top: 16px;
          bottom: 16px;
          width: 3px;
          border-radius: 4px;
          background: #2563eb;
        }

        .notification-row-icon {
          width: 40px;
          height: 40px;
          border-radius: 11px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #eff6ff;
          font-size: 17px;
        }

        .notification-row-content {
          min-width: 0;
        }

        .notification-title-line {
          display: flex;
          align-items: center;
          gap: 7px;
        }

        .notification-title-line strong {
          color: #172033;
          font-size: 11px;
        }

        .notification-unread-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #2563eb;
          flex-shrink: 0;
        }

        .notification-row-content p {
          margin: 5px 0;
          color: #64748b;
          font-size: 9px;
          line-height: 1.55;
        }

        .notification-row-meta {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .notification-row-meta span {
          color: #94a3b8;
          font-size: 7px;
        }

        .notification-type {
          color: #2563eb !important;
          background: #eff6ff;
          padding: 4px 6px;
          border-radius: 5px;
          font-weight: 700;
        }

        .notification-row-actions {
          display: flex;
          gap: 5px;
          align-items: center;
        }

        .notification-row-btn {
          border: 1px solid #dbe3ef;
          background: white;
          color: #2563eb;
          padding: 6px 8px;
          border-radius: 7px;
          font-size: 7px;
          font-weight: 700;
          cursor: pointer;
        }

        .notification-row-btn:hover {
          background: #eff6ff;
        }

        .notification-row-btn.delete {
          color: #dc2626;
        }

        .notification-empty {
          text-align: center;
          padding: 60px 20px;
        }

        .notification-empty-icon {
          font-size: 32px;
          color: #94a3b8;
        }

        .notification-empty h3 {
          margin: 12px 0 5px;
          color: #172033;
          font-size: 15px;
        }

        .notification-empty p {
          margin: 0;
          color: #94a3b8;
          font-size: 9px;
        }

        /* SUMMARY */

        .notification-summary-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
        }

        .notification-summary-card {
          display: flex;
          gap: 12px;
          align-items: flex-start;
          padding: 19px;
          background: white;
          border: 1px solid #e7ecf3;
          border-radius: 16px;
          box-shadow: 0 6px 22px rgba(15,23,42,.03);
        }

        .summary-icon {
          width: 40px;
          height: 40px;
          display: flex;
          justify-content: center;
          align-items: center;
          border-radius: 11px;
          background: #dbeafe;
          flex-shrink: 0;
        }

        .summary-icon.purple {
          background: #ede9fe;
        }

        .notification-summary-card > div:last-child > span {
          color: #94a3b8;
          font-size: 7px;
          font-weight: 800;
          letter-spacing: 1px;
        }

        .notification-summary-card h3 {
          margin: 5px 0;
          font-size: 12px;
          color: #172033;
        }

        .notification-summary-card p {
          margin: 0;
          color: #64748b;
          font-size: 8px;
          line-height: 1.55;
        }

        /* MODAL */

        .admin-notification-overlay {
          position: fixed;
          inset: 0;
          z-index: 99999;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          background: rgba(15,23,42,.62);
          backdrop-filter: blur(5px);
        }

        .admin-notification-modal {
          width: min(600px, 100%);
          background: white;
          border-radius: 20px;
          padding: 25px;
          box-shadow: 0 30px 90px rgba(15,23,42,.3);
          animation: notificationModalIn .2s ease;
        }

        @keyframes notificationModalIn {
          from {
            opacity: 0;
            transform: translateY(10px) scale(.98);
          }

          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        .notification-modal-header {
          display: grid;
          grid-template-columns: 50px 1fr auto;
          gap: 13px;
          align-items: start;
        }

        .notification-modal-icon {
          width: 50px;
          height: 50px;
          border-radius: 13px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #eff6ff;
          font-size: 20px;
        }

        .notification-modal-header > div:nth-child(2) > span {
          color: #2563eb;
          font-size: 7px;
          font-weight: 800;
          letter-spacing: 1px;
        }

        .notification-modal-header h2 {
          margin: 4px 0;
          font-size: 19px;
          color: #172033;
        }

        .notification-modal-header p {
          margin: 0;
          color: #94a3b8;
          font-size: 8px;
        }

        .notification-modal-close {
          width: 34px;
          height: 34px;
          border: 0;
          border-radius: 9px;
          background: #f1f5f9;
          color: #475569;
          cursor: pointer;
          font-size: 19px;
        }

        .notification-modal-body {
          margin-top: 22px;
        }

        .notification-modal-body > p {
          margin: 0;
          color: #475569;
          font-size: 10px;
          line-height: 1.7;
        }

        .notification-modal-info {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 10px;
          margin-top: 18px;
        }

        .notification-modal-info > div {
          padding: 12px;
          border: 1px solid #e8edf4;
          border-radius: 10px;
          background: #fafcff;
        }

        .notification-modal-info span {
          display: block;
          color: #94a3b8;
          font-size: 7px;
          font-weight: 800;
          margin-bottom: 5px;
        }

        .notification-modal-info strong {
          color: #475569;
          font-size: 9px;
        }

        .read-status {
          color: #15803d !important;
        }

        .notification-modal-actions {
          display: flex;
          justify-content: flex-end;
          gap: 8px;
          margin-top: 22px;
          padding-top: 17px;
          border-top: 1px solid #edf1f5;
        }

        .notification-modal-secondary,
        .notification-modal-primary {
          padding: 9px 13px;
          border-radius: 8px;
          font-size: 8px;
          font-weight: 800;
          cursor: pointer;
        }

        .notification-modal-secondary {
          border: 1px solid #fecaca;
          background: white;
          color: #dc2626;
        }

        .notification-modal-primary {
          border: 0;
          background: #2563eb;
          color: white;
        }

        /* RESPONSIVE */

        @media (max-width: 1050px) {
          .notification-stats {
            grid-template-columns: repeat(2, 1fr);
          }

          .notification-toolbar {
            flex-direction: column;
            align-items: stretch;
          }

          .notification-search {
            min-width: 0;
          }
        }

        @media (max-width: 700px) {
          .admin-notification-page-header {
            flex-direction: column;
          }

          .mark-all-btn {
            width: 100%;
          }

          .notification-stats {
            grid-template-columns: 1fr;
          }

          .notification-summary-grid {
            grid-template-columns: 1fr;
          }

          .notification-row {
            grid-template-columns: 40px 1fr;
          }

          .notification-row-actions {
            grid-column: 2;
          }

          .notification-row.unread::before {
            left: -10px;
          }
        }

        @media (max-width: 500px) {
          .notification-filters {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
          }

          .notification-filter {
            width: 100%;
          }

          .notification-row-actions {
            flex-wrap: wrap;
          }

          .notification-modal-info {
            grid-template-columns: 1fr;
          }

          .notification-modal-actions {
            flex-direction: column;
          }

          .notification-modal-secondary,
          .notification-modal-primary {
            width: 100%;
          }
        }

      `}</style>
    </div>
  );
}

/* =====================================================
   STAT COMPONENT
===================================================== */

function NotificationStat({
  icon,
  label,
  value,
  type,
}) {
  return (
    <div className={`notification-stat ${type}`}>

      <div className="notification-stat-icon">
        {icon}
      </div>

      <div>
        <span>{label}</span>
        <strong>{value}</strong>
      </div>

    </div>
  );
}

/* =====================================================
   NOTIFICATION ROW
===================================================== */

function NotificationRow({
  notification,
  typeLabel,
  onOpen,
  onRead,
  onDelete,
}) {
  return (
    <div
      className={`notification-row ${
        notification.unread ? "unread" : ""
      }`}
      onClick={onOpen}
    >

      <div className="notification-row-icon">
        {notification.icon}
      </div>

      <div className="notification-row-content">

        <div className="notification-title-line">

          <strong>
            {notification.title}
          </strong>

          {notification.unread && (
            <span className="notification-unread-dot" />
          )}

        </div>

        <p>
          {notification.message}
        </p>

        <div className="notification-row-meta">

          <span>
            {notification.time}
          </span>

          <span className="notification-type">
            {typeLabel}
          </span>

        </div>

      </div>

      <div
        className="notification-row-actions"
        onClick={(event) => {
          event.stopPropagation();
        }}
      >

        {notification.unread && (
          <button
            type="button"
            className="notification-row-btn"
            onClick={onRead}
          >
            Mark Read
          </button>
        )}

        <button
          type="button"
          className="notification-row-btn delete"
          onClick={onDelete}
        >
          Delete
        </button>

      </div>

    </div>
  );
}

export default AdminNotifications;