import { useMemo, useState } from "react";
import { usePlacement } from "../../context/PlacementContext";

/* =========================================================
   MAIN COMPONENT
========================================================= */

function StudentNotifications() {
  /* =====================================================
     REAL DATA FROM PLACEMENT CONTEXT
  ===================================================== */

  const {
    notifications: contextNotifications = [],
    currentUser,
    notificationsLoading = false,
  } = usePlacement();

  /* =====================================================
     LOCAL UI STATE
  ===================================================== */

  const [activeFilter, setActiveFilter] =
    useState("All");

  /*
    We keep a local list only for UI actions such as:
    - mark as read
    - delete
    - clear all

    The original notification data comes from PlacementContext.
  */
  const [removedNotificationIds, setRemovedNotificationIds] =
    useState([]);

  const [readNotificationIds, setReadNotificationIds] =
    useState([]);

  /* =====================================================
     NORMALIZE NOTIFICATIONS
  ===================================================== */

  const notifications = useMemo(() => {
    if (!currentUser?.studentId) {
      return [];
    }

    return contextNotifications
      .filter((notification) => {
        /*
          If notification has a studentId, show it only
          to that student.

          If studentId is missing, keep it available so
          existing notification records still work.
        */
        if (
          notification.studentId === undefined ||
          notification.studentId === null
        ) {
          return true;
        }

        return (
          Number(notification.studentId) ===
          Number(currentUser.studentId)
        );
      })
      .filter(
        (notification) =>
          !removedNotificationIds.includes(
            notification.id
          )
      )
      .map((notification) => ({
        ...notification,

        id:
          notification.id ??
          notification.notificationId ??
          notification.notification_id,

        icon:
          notification.icon ||
          "🔔",

        title:
          notification.title ||
          "Notification",

        message:
          notification.message ||
          "",

        time:
          notification.time ||
          notification.createdAt ||
          "Recently",

        unread:
          readNotificationIds.includes(
            notification.id
          )
            ? false
            : Boolean(notification.unread),

        type:
          notification.type ||
          "General",
      }));
  }, [
    contextNotifications,
    currentUser,
    removedNotificationIds,
    readNotificationIds,
  ]);

  /* =====================================================
     UNREAD COUNT
  ===================================================== */

  const unreadCount = useMemo(() => {
    return notifications.filter(
      (item) => item.unread
    ).length;
  }, [notifications]);

  /* =====================================================
     FILTERED NOTIFICATIONS
  ===================================================== */

  const filteredNotifications = useMemo(() => {
    if (activeFilter === "Unread") {
      return notifications.filter(
        (item) => item.unread
      );
    }

    return notifications;
  }, [
    notifications,
    activeFilter,
  ]);

  /* =====================================================
     MARK ONE AS READ
  ===================================================== */

  const markAsRead = (id) => {
    if (!id) {
      return;
    }

    setReadNotificationIds((previous) => {
      if (previous.includes(id)) {
        return previous;
      }

      return [
        ...previous,
        id,
      ];
    });
  };

  /* =====================================================
     MARK ALL AS READ
  ===================================================== */

  const markAllAsRead = () => {
    const unreadIds = notifications
      .filter(
        (notification) =>
          notification.unread
      )
      .map(
        (notification) =>
          notification.id
      );

    setReadNotificationIds((previous) => [
      ...new Set([
        ...previous,
        ...unreadIds,
      ]),
    ]);
  };

  /* =====================================================
     DELETE NOTIFICATION
  ===================================================== */

  const deleteNotification = (id) => {
    if (!id) {
      return;
    }

    setRemovedNotificationIds(
      (previous) => {
        if (previous.includes(id)) {
          return previous;
        }

        return [
          ...previous,
          id,
        ];
      }
    );

    setReadNotificationIds(
      (previous) =>
        previous.filter(
          (notificationId) =>
            notificationId !== id
        )
    );
  };

  /* =====================================================
     CLEAR ALL
  ===================================================== */

  const clearAll = () => {
    if (notifications.length === 0) {
      return;
    }

    const confirmed = window.confirm(
      "Are you sure you want to clear all notifications?"
    );

    if (!confirmed) {
      return;
    }

    setRemovedNotificationIds(
      notifications.map(
        (notification) =>
          notification.id
      )
    );

    setReadNotificationIds(
      notifications.map(
        (notification) =>
          notification.id
      )
    );
  };

  /* =====================================================
     LATEST UPDATE
  ===================================================== */

  const latestUpdate =
    notifications.length > 0
      ? "Today"
      : "--";

  /* =====================================================
     RETURN
  ===================================================== */

  return (
    <div className="student-notifications-page">

      {/* =================================================
          HEADER
      ================================================= */}

      <header className="notifications-page-header">

        <div>

          <span className="notifications-kicker">
            UPDATES
          </span>

          <div className="notifications-title-row">

            <div>

              <h1>
                Notifications
              </h1>

              <p>
                Stay updated with your
                placement activities,
                applications and interviews.
              </p>

            </div>

            <div className="notification-count-badge">

              {unreadCount}

              <span>
                unread
              </span>

            </div>

          </div>

        </div>

        <div className="notifications-header-actions">

          <button
            type="button"
            className="secondary-notification-btn"
            onClick={markAllAsRead}
            disabled={
              unreadCount === 0
            }
          >
            ✓ Mark all as read
          </button>

          <button
            type="button"
            className="clear-notifications-btn"
            onClick={clearAll}
            disabled={
              notifications.length === 0
            }
          >
            Clear all
          </button>

        </div>

      </header>

      {/* =================================================
          SUMMARY CARDS
      ================================================= */}

      <section className="notification-summary-grid">

        <SummaryCard
          icon="🔔"
          label="Total Notifications"
          value={notifications.length}
          type="blue"
        />

        <SummaryCard
          icon="●"
          label="Unread"
          value={unreadCount}
          type="red"
        />

        <SummaryCard
          icon="✓"
          label="Read"
          value={
            notifications.length -
            unreadCount
          }
          type="green"
        />

        <SummaryCard
          icon="⚡"
          label="Latest Update"
          value={latestUpdate}
          type="purple"
        />

      </section>

      {/* =================================================
          FILTER
      ================================================= */}

      <div className="notification-filter-bar">

        <div className="notification-filter-tabs">

          <button
            type="button"
            className={
              activeFilter === "All"
                ? "notification-filter active"
                : "notification-filter"
            }
            onClick={() =>
              setActiveFilter("All")
            }
          >
            All

            <span>
              {notifications.length}
            </span>

          </button>

          <button
            type="button"
            className={
              activeFilter === "Unread"
                ? "notification-filter active"
                : "notification-filter"
            }
            onClick={() =>
              setActiveFilter("Unread")
            }
          >
            Unread

            <span>
              {unreadCount}
            </span>

          </button>

        </div>

        <span className="notification-filter-info">
          {filteredNotifications.length} updates
        </span>

      </div>

      {/* =================================================
          NOTIFICATION LIST
      ================================================= */}

      <section className="notifications-panel">

        <div className="notifications-panel-header">

          <div>

            <span className="panel-kicker">
              ACTIVITY CENTER
            </span>

            <h2>
              Recent Updates
            </h2>

          </div>

          {unreadCount > 0 && (
            <span className="live-notification-badge">
              ● {unreadCount} new
            </span>
          )}

        </div>

        {/* ================= LOADING ================= */}

        {notificationsLoading ? (

          <div className="notification-empty">

            <div className="notification-empty-icon">
              ◷
            </div>

            <h3>
              Loading notifications
            </h3>

            <p>
              Fetching your latest placement updates.
            </p>

          </div>

        ) : filteredNotifications.length === 0 ? (

          /* ================= EMPTY ================= */

          <div className="notification-empty">

            <div className="notification-empty-icon">

              {activeFilter === "Unread"
                ? "✓"
                : "🔔"}

            </div>

            <h3>

              {activeFilter === "Unread"
                ? "You're all caught up"
                : "No notifications"}

            </h3>

            <p>

              {activeFilter === "Unread"
                ? "There are no unread notifications right now."
                : "Your placement updates will appear here."}

            </p>

            {activeFilter === "Unread" && (
              <button
                type="button"
                onClick={() =>
                  setActiveFilter("All")
                }
              >
                View All Notifications
              </button>
            )}

          </div>

        ) : (

          /* ================= LIST ================= */

          <div className="notification-list">

            {filteredNotifications.map(
              (notification) => (

                <NotificationItem
                  key={
                    notification.id
                  }
                  notification={
                    notification
                  }
                  onRead={() =>
                    markAsRead(
                      notification.id
                    )
                  }
                  onDelete={() =>
                    deleteNotification(
                      notification.id
                    )
                  }
                />

              )
            )}

          </div>

        )}

      </section>

      {/* =================================================
          FOOTER INFO
      ================================================= */}

      <div className="notification-security">

        <div className="security-icon">
          🔒
        </div>

        <div>

          <strong>
            Notifications are up to date
          </strong>

          <p>
            CPMS will notify you about
            important placement activities,
            interviews and applications.
          </p>

        </div>

      </div>

      {/* =================================================
          CSS
      ================================================= */}

      <style>{`

        * {
          box-sizing: border-box;
        }

        .student-notifications-page {
          width: 100%;
          padding-bottom: 40px;
          animation: notificationFade .25s ease;
        }

        @keyframes notificationFade {
          from {
            opacity: 0;
            transform: translateY(7px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* HEADER */

        .notifications-page-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 20px;
          margin-bottom: 25px;
        }

        .notifications-kicker {
          display: block;
          color: #94a3b8;
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 1.4px;
          margin-bottom: 7px;
        }

        .notifications-title-row {
          display: flex;
          align-items: center;
          gap: 18px;
        }

        .notifications-page-header h1 {
          margin: 0;
          color: #0f172a;
          font-size: 30px;
          letter-spacing: -.8px;
        }

        .notifications-page-header p {
          margin: 7px 0 0;
          color: #64748b;
          font-size: 13px;
        }

        .notification-count-badge {
          min-width: 58px;
          height: 58px;
          border-radius: 15px;
          background: #eff6ff;
          color: #2563eb;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          font-size: 19px;
          font-weight: 800;
          border: 1px solid #dbeafe;
        }

        .notification-count-badge span {
          color: #64748b;
          font-size: 7px;
          font-weight: 600;
          margin-top: 1px;
        }

        .notifications-header-actions {
          display: flex;
          gap: 8px;
        }

        .secondary-notification-btn,
        .clear-notifications-btn {
          padding: 10px 13px;
          border-radius: 9px;
          font-size: 9px;
          font-weight: 800;
          cursor: pointer;
        }

        .secondary-notification-btn {
          border: 1px solid #dbe3ef;
          background: white;
          color: #2563eb;
        }

        .secondary-notification-btn:hover:not(:disabled) {
          background: #eff6ff;
        }

        .clear-notifications-btn {
          border: 1px solid #fee2e2;
          background: white;
          color: #dc2626;
        }

        .clear-notifications-btn:hover:not(:disabled) {
          background: #fef2f2;
        }

        .secondary-notification-btn:disabled,
        .clear-notifications-btn:disabled {
          opacity: .45;
          cursor: not-allowed;
        }

        /* SUMMARY */

        .notification-summary-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 15px;
          margin-bottom: 20px;
        }

        .notification-summary-card {
          display: flex;
          align-items: center;
          gap: 12px;
          background: white;
          border: 1px solid #e7ecf3;
          border-radius: 15px;
          padding: 16px;
          box-shadow: 0 6px 22px rgba(15,23,42,.03);
        }

        .summary-icon {
          width: 40px;
          height: 40px;
          border-radius: 11px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 15px;
          font-weight: 800;
        }

        .notification-summary-card.blue .summary-icon {
          background: #dbeafe;
          color: #2563eb;
        }

        .notification-summary-card.red .summary-icon {
          background: #fee2e2;
          color: #dc2626;
        }

        .notification-summary-card.green .summary-icon {
          background: #dcfce7;
          color: #15803d;
        }

        .notification-summary-card.purple .summary-icon {
          background: #ede9fe;
          color: #7c3aed;
        }

        .summary-content span {
          display: block;
          color: #94a3b8;
          font-size: 7px;
          font-weight: 800;
          letter-spacing: .7px;
        }

        .summary-content strong {
          display: block;
          margin-top: 4px;
          color: #172033;
          font-size: 18px;
        }

        /* FILTER */

        .notification-filter-bar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 15px;
        }

        .notification-filter-tabs {
          display: flex;
          gap: 5px;
          padding: 5px;
          background: #f1f5f9;
          border-radius: 10px;
        }

        .notification-filter {
          border: 0;
          background: transparent;
          color: #64748b;
          padding: 8px 12px;
          border-radius: 7px;
          font-size: 8px;
          font-weight: 800;
          cursor: pointer;
        }

        .notification-filter.active {
          color: #2563eb;
          background: white;
          box-shadow: 0 2px 8px rgba(15,23,42,.06);
        }

        .notification-filter span {
          margin-left: 4px;
        }

        .notification-filter-info {
          color: #94a3b8;
          font-size: 8px;
        }

        /* PANEL */

        .notifications-panel {
          background: white;
          border: 1px solid #e7ecf3;
          border-radius: 18px;
          padding: 22px;
          box-shadow: 0 7px 25px rgba(15,23,42,.03);
          margin-bottom: 20px;
        }

        .notifications-panel-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 17px;
        }

        .panel-kicker {
          color: #94a3b8;
          font-size: 8px;
          font-weight: 800;
          letter-spacing: 1.2px;
        }

        .notifications-panel-header h2 {
          margin: 5px 0 0;
          color: #172033;
          font-size: 17px;
        }

        .live-notification-badge {
          padding: 6px 8px;
          border-radius: 20px;
          background: #dcfce7;
          color: #15803d;
          font-size: 7px;
          font-weight: 800;
        }

        /* NOTIFICATION LIST */

        .notification-list {
          display: flex;
          flex-direction: column;
        }

        .notification-item {
          display: flex;
          align-items: flex-start;
          gap: 13px;
          padding: 16px 5px;
          border-top: 1px solid #edf1f5;
          position: relative;
          transition: .2s ease;
          cursor: pointer;
        }

        .notification-item:first-child {
          border-top: 0;
        }

        .notification-item:hover {
          background: #fafcff;
        }

        .notification-item.unread {
          background: #f8fbff;
        }

        .notification-item.unread::before {
          content: "";
          position: absolute;
          left: -5px;
          top: 17px;
          bottom: 17px;
          width: 3px;
          border-radius: 3px;
          background: #2563eb;
        }

        .notification-icon {
          width: 43px;
          height: 43px;
          border-radius: 12px;
          background: #eff6ff;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 18px;
          flex-shrink: 0;
        }

        .notification-content {
          flex: 1;
          min-width: 0;
        }

        .notification-title-row {
          display: flex;
          align-items: center;
          gap: 7px;
        }

        .notification-title-row strong {
          color: #172033;
          font-size: 11px;
        }

        .unread-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #2563eb;
          flex-shrink: 0;
        }

        .notification-content p {
          margin: 5px 0;
          color: #64748b;
          font-size: 9px;
          line-height: 1.5;
        }

        .notification-content > span {
          color: #94a3b8;
          font-size: 8px;
        }

        /* ACTIONS */

        .notification-actions {
          display: flex;
          align-items: center;
          gap: 6px;
          padding-left: 10px;
        }

        .notification-action-btn {
          border: 1px solid #dbe3ef;
          background: white;
          color: #2563eb;
          padding: 6px 8px;
          border-radius: 7px;
          font-size: 7px;
          font-weight: 700;
          cursor: pointer;
        }

        .notification-action-btn:hover {
          background: #eff6ff;
        }

        .notification-action-btn.delete {
          color: #dc2626;
        }

        .notification-action-btn.delete:hover {
          background: #fef2f2;
        }

        /* EMPTY */

        .notification-empty {
          text-align: center;
          padding: 50px 20px;
        }

        .notification-empty-icon {
          width: 60px;
          height: 60px;
          border-radius: 18px;
          background: #eff6ff;
          color: #2563eb;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto;
          font-size: 25px;
        }

        .notification-empty h3 {
          margin: 13px 0 5px;
          color: #172033;
          font-size: 15px;
        }

        .notification-empty p {
          margin: 0 auto 15px;
          color: #94a3b8;
          font-size: 9px;
          max-width: 350px;
        }

        .notification-empty button {
          border: 0;
          background: #2563eb;
          color: white;
          padding: 9px 13px;
          border-radius: 8px;
          font-size: 8px;
          font-weight: 700;
          cursor: pointer;
        }

        /* SECURITY */

        .notification-security {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 14px 16px;
          border-radius: 13px;
          background: #f8fafc;
          border: 1px solid #e8edf4;
        }

        .security-icon {
          width: 34px;
          height: 34px;
          border-radius: 9px;
          background: #dcfce7;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 13px;
          flex-shrink: 0;
        }

        .notification-security strong {
          display: block;
          color: #475569;
          font-size: 9px;
        }

        .notification-security p {
          margin: 3px 0 0;
          color: #94a3b8;
          font-size: 8px;
        }

        /* RESPONSIVE */

        @media (max-width: 1050px) {

          .notification-summary-grid {
            grid-template-columns: repeat(2, 1fr);
          }

        }

        @media (max-width: 750px) {

          .notifications-page-header {
            flex-direction: column;
          }

          .notifications-header-actions {
            width: 100%;
          }

          .secondary-notification-btn,
          .clear-notifications-btn {
            flex: 1;
          }

          .notifications-title-row {
            align-items: flex-start;
          }

          .notification-summary-grid {
            grid-template-columns: 1fr;
          }

          .notification-actions {
            flex-direction: column;
            align-items: stretch;
          }

        }

        @media (max-width: 550px) {

          .notification-item {
            flex-wrap: wrap;
          }

          .notification-actions {
            width: 100%;
            padding-left: 56px;
            flex-direction: row;
          }

          .notification-action-btn {
            flex: 1;
          }

        }

      `}</style>

    </div>
  );
}

/* =========================================================
   SUMMARY CARD
========================================================= */

function SummaryCard({
  icon,
  label,
  value,
  type,
}) {
  return (
    <div
      className={`notification-summary-card ${type}`}
    >

      <div className="summary-icon">
        {icon}
      </div>

      <div className="summary-content">

        <span>
          {label}
        </span>

        <strong>
          {value}
        </strong>

      </div>

    </div>
  );
}

/* =========================================================
   NOTIFICATION ITEM
========================================================= */

function NotificationItem({
  notification,
  onRead,
  onDelete,
}) {
  return (
    <div
      className={`notification-item ${
        notification.unread
          ? "unread"
          : ""
      }`}
      onClick={() => {
        if (notification.unread) {
          onRead();
        }
      }}
    >

      <div className="notification-icon">
        {notification.icon}
      </div>

      <div className="notification-content">

        <div className="notification-title-row">

          <strong>
            {notification.title}
          </strong>

          {notification.unread && (
            <span className="unread-dot"></span>
          )}

        </div>

        <p>
          {notification.message}
        </p>

        <span>
          {notification.time}
          {" · "}
          {notification.type}
        </span>

      </div>

      <div
        className="notification-actions"
        onClick={(event) =>
          event.stopPropagation()
        }
      >

        {notification.unread && (
          <button
            type="button"
            className="notification-action-btn"
            onClick={onRead}
          >
            Mark Read
          </button>
        )}

        <button
          type="button"
          className="notification-action-btn delete"
          onClick={onDelete}
        >
          Delete
        </button>

      </div>

    </div>
  );
}

export default StudentNotifications;