import { useCallback, useEffect, useMemo, useState } from "react";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

/* =========================================================
   ADMIN APPLICATIONS
========================================================= */

function AdminApplications({ activeMenu, setActiveMenu }) {
  const [filter, setFilter] = useState("All");
  const [selectedApplication, setSelectedApplication] = useState(null);

  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  const [updatingStatus, setUpdatingStatus] = useState(false);

  /* =========================================================
     FETCH APPLICATIONS
  ========================================================= */

  const fetchApplications = useCallback(
    async (showLoader = true) => {
      try {
        if (showLoader) {
          setLoading(true);
        } else {
          setRefreshing(true);
        }

        setError("");

        const response = await fetch(
          `${API_BASE_URL}/api/applications`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
            },
          }
        );

        if (!response.ok) {
          throw new Error(
            `Server returned ${response.status}`
          );
        }

        const data = await response.json();

        /*
          Supports either:

          {
            applications: [...]
          }

          OR

          [...]
        */

        const applicationData = Array.isArray(data)
          ? data
          : Array.isArray(data.applications)
          ? data.applications
          : [];

        setApplications(
          applicationData.map(normalizeApplication)
        );
      } catch (err) {
        console.error(
          "Failed to fetch applications:",
          err
        );

        setError(
          "Unable to load applications from the server."
        );
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    []
  );

  /* =========================================================
     NORMALIZE DATABASE DATA
  ========================================================= */

  const normalizeApplication = (item) => {
    const studentName =
      item.student ||
      item.studentName ||
      item.name ||
      "Unknown Student";

    const company =
      item.company ||
      item.companyName ||
      "Unknown Company";

    const role =
      item.role ||
      item.jobRole ||
      item.position ||
      "Not specified";

    const status =
      item.status ||
      "Applied";

    return {
      id:
        item.id ||
        item.applicationId,

      student: studentName,

      studentId:
        item.studentId ||
        item.student_id ||
        item.registrationNo ||
        item.rollNo ||
        "N/A",

      initials:
        item.initials ||
        getInitials(studentName),

      company,

      role,

      date:
        formatDate(
          item.date ||
            item.appliedDate ||
            item.applied_at ||
            item.createdAt ||
            item.created_at
        ),

      rawDate:
        item.date ||
        item.appliedDate ||
        item.applied_at ||
        item.createdAt ||
        item.created_at,

      status: normalizeStatus(status),

      cgpa:
        item.cgpa !== undefined &&
        item.cgpa !== null
          ? String(item.cgpa)
          : "N/A",

      branch:
        item.branch ||
        item.department ||
        item.course ||
        "N/A",

      semester:
        item.semester ||
        item.currentSemester ||
        "N/A",

      email:
        item.email ||
        item.studentEmail ||
        "",

      phone:
        item.phone ||
        item.studentPhone ||
        "",

      applicationId:
        item.applicationId ||
        item.id,
    };
  };

  /* =========================================================
     LOAD ON PAGE OPEN
  ========================================================= */

  useEffect(() => {
    fetchApplications(true);
  }, [fetchApplications]);

  /* =========================================================
     AUTO REFRESH
     =========================================================

     Every 10 seconds the page checks the database.

     This means if a student submits an application from
     another browser/window, admin will see it automatically.
  */

  useEffect(() => {
    const interval = setInterval(() => {
      fetchApplications(false);
    }, 10000);

    return () => clearInterval(interval);
  }, [fetchApplications]);

  /* =========================================================
     STATUS COUNTS
  ========================================================= */

  const totalApplications = applications.length;

  const shortlistedApplications =
    applications.filter(
      (item) => item.status === "Shortlisted"
    ).length;

  const interviewApplications =
    applications.filter(
      (item) => item.status === "Interview"
    ).length;

  const selectedApplications =
    applications.filter(
      (item) => item.status === "Selected"
    ).length;

  /* =========================================================
     FILTER
  ========================================================= */

  const visibleApplications = useMemo(() => {
    if (filter === "All") {
      return applications;
    }

    return applications.filter(
      (item) => item.status === filter
    );
  }, [applications, filter]);

  /* =========================================================
     UPDATE APPLICATION STATUS
  ========================================================= */

  const updateApplicationStatus = async (
    application,
    newStatus
  ) => {
    if (!application?.id) {
      alert(
        "Application ID is missing. Cannot update status."
      );
      return;
    }

    try {
      setUpdatingStatus(true);

      const response = await fetch(
        `${API_BASE_URL}/api/applications/${application.id}/status`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            status: newStatus,
          }),
        }
      );

      if (!response.ok) {
        const errorData =
          await response.json().catch(() => ({}));

        throw new Error(
          errorData.message ||
            `Server returned ${response.status}`
        );
      }

      /*
        Update local UI immediately.
        Database has already been updated by backend.
      */

      setApplications((prev) =>
        prev.map((item) =>
          item.id === application.id
            ? {
                ...item,
                status: newStatus,
              }
            : item
        )
      );

      setSelectedApplication((prev) =>
        prev
          ? {
              ...prev,
              status: newStatus,
            }
          : prev
      );

      alert(
        `${application.student} is now ${newStatus}.`
      );
    } catch (err) {
      console.error(
        "Failed to update application:",
        err
      );

      alert(
        err.message ||
          "Failed to update application status."
      );
    } finally {
      setUpdatingStatus(false);
    }
  };

  /* =========================================================
     CLOSE MODAL
  ========================================================= */

  const closeModal = () => {
    setSelectedApplication(null);
  };

  /* =========================================================
     LOADING
  ========================================================= */

  if (loading) {
    return (
      <>
        <div className="applications-admin-page">
          <div className="admin-page-header">
            <div>
              <span className="page-kicker">
                APPLICATION MANAGEMENT
              </span>

              <h2>Applications</h2>

              <p>
                Loading placement applications...
              </p>
            </div>

            <div className="application-header-badge loading-badge">
              CONNECTING
            </div>
          </div>

          <div className="applications-loading-card">
            <div className="loading-spinner"></div>

            <h3>
              Loading applications
            </h3>

            <p>
              Fetching the latest data from CPMS database.
            </p>
          </div>
        </div>

        <AdminApplicationsCSS />
      </>
    );
  }

  /* =========================================================
     MAIN UI
  ========================================================= */

  return (
    <>
      <div className="applications-admin-page">

        {/* =====================================================
            HEADER
        ===================================================== */}

        <div className="admin-page-header">

          <div>
            <span className="page-kicker">
              APPLICATION MANAGEMENT
            </span>

            <h2>
              Applications
            </h2>

            <p>
              Review and manage all placement applications.
            </p>
          </div>

          <div className="application-header-actions">

            <div className="application-header-badge">
              LIVE APPLICATIONS
            </div>

            <button
              type="button"
              className="refresh-applications-btn"
              onClick={() =>
                fetchApplications(false)
              }
              disabled={refreshing}
            >
              {refreshing
                ? "Refreshing..."
                : "↻ Refresh"}
            </button>

          </div>

        </div>

        {/* =====================================================
            ERROR
        ===================================================== */}

        {error && (
          <div className="application-error">

            <div>
              <strong>
                Database connection issue
              </strong>

              <p>
                {error}
              </p>
            </div>

            <button
              type="button"
              onClick={() =>
                fetchApplications(true)
              }
            >
              Retry
            </button>

          </div>
        )}

        {/* =====================================================
            STATS
        ===================================================== */}

        <div className="application-admin-stats">

          <Stat
            value={totalApplications}
            label="Total Applications"
          />

          <Stat
            value={shortlistedApplications}
            label="Shortlisted"
          />

          <Stat
            value={interviewApplications}
            label="Interviews"
          />

          <Stat
            value={selectedApplications}
            label="Selected"
          />

        </div>

        {/* =====================================================
            TABLE CARD
        ===================================================== */}

        <div className="admin-table-card">

          {/* ===================================================
              FILTER TOOLBAR
          =================================================== */}

          <div className="application-table-toolbar">

            <div>
              <span className="toolbar-label">
                APPLICATIONS
              </span>

              <h3>
                Student Applications
              </h3>

              <small className="application-count">
                Showing{" "}
                {visibleApplications.length}{" "}
                of{" "}
                {applications.length}{" "}
                applications
              </small>
            </div>

            <div className="filter-buttons">

              {[
                "All",
                "Applied",
                "Shortlisted",
                "Interview",
                "Selected",
              ].map((status) => (
                <button
                  type="button"
                  key={status}
                  className={
                    filter === status
                      ? "filter-active"
                      : ""
                  }
                  onClick={() =>
                    setFilter(status)
                  }
                >
                  {status}
                </button>
              ))}

            </div>

          </div>

          {/* ===================================================
              TABLE
          =================================================== */}

          <div className="admin-data-table-wrapper">

            <table className="admin-data-table">

              <thead>
                <tr>
                  <th>Student</th>
                  <th>Company</th>
                  <th>Role</th>
                  <th>Applied Date</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>

                {visibleApplications.length === 0 ? (

                  <tr>
                    <td
                      colSpan="6"
                      className="empty-table"
                    >
                      <div className="empty-state">

                        <div className="empty-state-icon">
                          ◌
                        </div>

                        <strong>
                          No applications found
                        </strong>

                        <span>
                          There are no applications
                          matching this filter.
                        </span>

                      </div>
                    </td>
                  </tr>

                ) : (

                  visibleApplications.map(
                    (item) => (

                      <tr key={item.id}>

                        {/* STUDENT */}

                        <td>

                          <div className="application-person">

                            <div className="application-avatar">
                              {item.initials}
                            </div>

                            <div>

                              <strong>
                                {item.student}
                              </strong>

                              <small>
                                {item.studentId}
                              </small>

                            </div>

                          </div>

                        </td>

                        {/* COMPANY */}

                        <td>
                          <strong className="company-name">
                            {item.company}
                          </strong>
                        </td>

                        {/* ROLE */}

                        <td>
                          {item.role}
                        </td>

                        {/* DATE */}

                        <td>
                          {item.date}
                        </td>

                        {/* STATUS */}

                        <td>

                          <span
                            className={`status-pill ${getStatusClass(
                              item.status
                            )}`}
                          >
                            {item.status}
                          </span>

                        </td>

                        {/* ACTION */}

                        <td>

                          <button
                            type="button"
                            className="table-view-btn"
                            onClick={() =>
                              setSelectedApplication(
                                item
                              )
                            }
                          >
                            Review
                          </button>

                        </td>

                      </tr>

                    )
                  )

                )}

              </tbody>

            </table>

          </div>

        </div>

      </div>

      {/* =====================================================
          REVIEW APPLICATION MODAL
      ===================================================== */}

      {selectedApplication && (

        <div
          className="application-modal-overlay"
          onMouseDown={(event) => {

            if (
              event.target ===
              event.currentTarget
            ) {
              closeModal();
            }

          }}
        >

          <div className="application-modal">

            {/* =================================================
                HEADER
            ================================================= */}

            <div className="application-modal-header">

              <div className="application-modal-person">

                <div className="application-modal-avatar">
                  {selectedApplication.initials}
                </div>

                <div>

                  <span className="modal-kicker">
                    APPLICATION REVIEW
                  </span>

                  <h2>
                    {selectedApplication.student}
                  </h2>

                  <p>
                    {selectedApplication.studentId}
                  </p>

                </div>

              </div>

              <button
                type="button"
                className="application-modal-close"
                onClick={closeModal}
                aria-label="Close"
              >
                ×
              </button>

            </div>

            {/* =================================================
                STATUS BANNER
            ================================================= */}

            <div className="application-review-banner">

              <div>

                <span>
                  APPLICATION STATUS
                </span>

                <strong
                  className={`review-status-text ${getStatusClass(
                    selectedApplication.status
                  )}`}
                >
                  {selectedApplication.status}
                </strong>

              </div>

              <div className="review-company">
                {selectedApplication.company}
              </div>

            </div>

            {/* =================================================
                DETAILS
            ================================================= */}

            <div className="application-info-grid">

              <ApplicationInfo
                label="Company"
                value={
                  selectedApplication.company
                }
              />

              <ApplicationInfo
                label="Job Role"
                value={
                  selectedApplication.role
                }
              />

              <ApplicationInfo
                label="Applied Date"
                value={
                  selectedApplication.date
                }
              />

              <ApplicationInfo
                label="CGPA"
                value={
                  selectedApplication.cgpa
                }
              />

              <ApplicationInfo
                label="Branch"
                value={
                  selectedApplication.branch
                }
              />

              <ApplicationInfo
                label="Semester"
                value={
                  selectedApplication.semester
                }
              />

              {selectedApplication.email && (
                <ApplicationInfo
                  label="Email"
                  value={
                    selectedApplication.email
                  }
                />
              )}

              {selectedApplication.phone && (
                <ApplicationInfo
                  label="Phone"
                  value={
                    selectedApplication.phone
                  }
                />
              )}

            </div>

            {/* =================================================
                APPLICATION SUMMARY
            ================================================= */}

            <div className="application-summary">

              <span className="summary-label">
                APPLICATION SUMMARY
              </span>

              <h3>
                {selectedApplication.student}
                {" "}
                applied for
                {" "}
                {selectedApplication.role}
                {" "}
                at
                {" "}
                {selectedApplication.company}.
              </h3>

              <p>
                The student's application is
                currently marked as{" "}
                <strong>
                  {selectedApplication.status}
                </strong>.
                Placement officers can review
                the application and move it to
                the next stage.
              </p>

            </div>

            {/* =================================================
                ACTIONS
            ================================================= */}

            <div className="application-modal-actions">

              <button
                type="button"
                className="application-secondary-btn"
                onClick={closeModal}
                disabled={updatingStatus}
              >
                Close
              </button>

              {selectedApplication.status ===
                "Applied" && (

                <button
                  type="button"
                  className="application-primary-btn"
                  disabled={updatingStatus}
                  onClick={() =>
                    updateApplicationStatus(
                      selectedApplication,
                      "Shortlisted"
                    )
                  }
                >
                  {updatingStatus
                    ? "Updating..."
                    : "Shortlist"}
                </button>

              )}

              {selectedApplication.status ===
                "Shortlisted" && (

                <button
                  type="button"
                  className="application-primary-btn"
                  disabled={updatingStatus}
                  onClick={() =>
                    updateApplicationStatus(
                      selectedApplication,
                      "Interview"
                    )
                  }
                >
                  {updatingStatus
                    ? "Updating..."
                    : "Schedule Interview"}
                </button>

              )}

              {selectedApplication.status ===
                "Interview" && (

                <button
                  type="button"
                  className="application-primary-btn"
                  disabled={updatingStatus}
                  onClick={() =>
                    updateApplicationStatus(
                      selectedApplication,
                      "Selected"
                    )
                  }
                >
                  {updatingStatus
                    ? "Updating..."
                    : "Mark Selected"}
                </button>

              )}

              {selectedApplication.status ===
                "Selected" && (

                <div className="selected-complete-message">
                  ✓ Student Selected
                </div>

              )}

            </div>

          </div>

        </div>

      )}

      <AdminApplicationsCSS />

    </>
  );
}

/* =========================================================
   GET INITIALS
========================================================= */

function getInitials(name) {
  if (!name) {
    return "ST";
  }

  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map(
      (word) =>
        word.charAt(0).toUpperCase()
    )
    .join("");
}

/* =========================================================
   NORMALIZE STATUS
========================================================= */

function normalizeStatus(status) {
  const value = String(status || "")
    .trim()
    .toLowerCase();

  if (value === "applied") {
    return "Applied";
  }

  if (
    value === "shortlisted" ||
    value === "shortlist"
  ) {
    return "Shortlisted";
  }

  if (
    value === "interview" ||
    value === "interview scheduled"
  ) {
    return "Interview";
  }

  if (
    value === "selected" ||
    value === "placed"
  ) {
    return "Selected";
  }

  return "Applied";
}

/* =========================================================
   STATUS CLASS
========================================================= */

function getStatusClass(status) {
  return String(status)
    .toLowerCase()
    .replace(/\s+/g, "-");
}

/* =========================================================
   FORMAT DATE
========================================================= */

function formatDate(dateValue) {
  if (!dateValue) {
    return "N/A";
  }

  const date = new Date(dateValue);

  if (Number.isNaN(date.getTime())) {
    return String(dateValue);
  }

  return date.toLocaleDateString(
    "en-IN",
    {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }
  );
}

/* =========================================================
   STAT
========================================================= */

function Stat({ value, label }) {
  return (
    <div className="application-admin-stat">

      <span>
        {label}
      </span>

      <strong>
        {value}
      </strong>

    </div>
  );
}

/* =========================================================
   APPLICATION INFO
========================================================= */

function ApplicationInfo({
  label,
  value,
}) {
  return (
    <div className="application-info">

      <span>
        {label}
      </span>

      <strong>
        {value}
      </strong>

    </div>
  );
}

/* =========================================================
   CSS
========================================================= */

function AdminApplicationsCSS() {
  return (
    <style>{`

      .applications-admin-page {
        width: 100%;
        animation: applicationsFade .25s ease;
      }

      @keyframes applicationsFade {
        from {
          opacity: 0;
          transform: translateY(6px);
        }

        to {
          opacity: 1;
          transform: translateY(0);
        }
      }

      /* =====================================================
         HEADER
      ===================================================== */

      .admin-page-header {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        gap: 20px;
        margin-bottom: 25px;
      }

      .page-kicker {
        color: #94a3b8;
        font-size: 9px;
        font-weight: 800;
        letter-spacing: 1.3px;
      }

      .admin-page-header h2 {
        margin: 5px 0;
        font-size: 27px;
        color: #0f172a;
      }

      .admin-page-header p {
        margin: 0;
        color: #64748b;
        font-size: 12px;
      }

      .application-header-actions {
        display: flex;
        align-items: center;
        gap: 8px;
      }

      .application-header-badge {
        padding: 8px 11px;
        background: #dcfce7;
        color: #15803d;
        border-radius: 20px;
        font-size: 7px;
        font-weight: 800;
        white-space: nowrap;
      }

      .loading-badge {
        background: #fef3c7;
        color: #a16207;
      }

      .refresh-applications-btn {
        border: 1px solid #dbe3ef;
        background: white;
        color: #475569;
        padding: 8px 11px;
        border-radius: 8px;
        font-size: 8px;
        font-weight: 700;
        cursor: pointer;
      }

      .refresh-applications-btn:hover {
        background: #f8fafc;
      }

      .refresh-applications-btn:disabled {
        opacity: .6;
        cursor: not-allowed;
      }

      /* =====================================================
         ERROR
      ===================================================== */

      .application-error {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 15px;
        margin-bottom: 18px;
        padding: 13px 15px;
        border: 1px solid #fecaca;
        background: #fef2f2;
        border-radius: 11px;
      }

      .application-error strong {
        display: block;
        color: #991b1b;
        font-size: 10px;
      }

      .application-error p {
        margin: 4px 0 0;
        color: #b91c1c;
        font-size: 8px;
      }

      .application-error button {
        border: 1px solid #fecaca;
        background: white;
        color: #dc2626;
        padding: 7px 10px;
        border-radius: 7px;
        font-size: 8px;
        font-weight: 700;
        cursor: pointer;
      }

      /* =====================================================
         STATS
      ===================================================== */

      .application-admin-stats {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 15px;
        margin-bottom: 20px;
      }

      .application-admin-stat {
        padding: 18px;
        background: white;
        border: 1px solid #e7ecf3;
        border-radius: 15px;
        box-shadow: 0 6px 22px rgba(15,23,42,.03);
      }

      .application-admin-stat span {
        display: block;
        color: #94a3b8;
        font-size: 8px;
      }

      .application-admin-stat strong {
        display: block;
        margin-top: 7px;
        font-size: 23px;
        color: #0f172a;
      }

      /* =====================================================
         TABLE CARD
      ===================================================== */

      .admin-table-card {
        background: white;
        border: 1px solid #e7ecf3;
        border-radius: 18px;
        padding: 20px;
        box-shadow: 0 7px 25px rgba(15,23,42,.03);
      }

      .application-table-toolbar {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        gap: 15px;
        margin-bottom: 18px;
      }

      .toolbar-label {
        display: block;
        color: #94a3b8;
        font-size: 8px;
        font-weight: 800;
        letter-spacing: 1.1px;
      }

      .application-table-toolbar h3 {
        margin: 5px 0 2px;
        font-size: 16px;
        color: #172033;
      }

      .application-count {
        color: #94a3b8;
        font-size: 7px;
      }

      /* =====================================================
         FILTERS
      ===================================================== */

      .filter-buttons {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        justify-content: flex-end;
      }

      .filter-buttons button {
        border: 1px solid #dbe3ef;
        background: white;
        color: #64748b;
        padding: 8px 10px;
        border-radius: 8px;
        cursor: pointer;
        font-size: 8px;
        font-weight: 700;
        transition: .2s ease;
      }

      .filter-buttons button:hover {
        background: #f8fafc;
      }

      .filter-buttons button.filter-active {
        background: #eff6ff;
        color: #2563eb;
        border-color: #bfdbfe;
      }

      /* =====================================================
         TABLE
      ===================================================== */

      .admin-data-table-wrapper {
        overflow-x: auto;
      }

      .admin-data-table {
        width: 100%;
        border-collapse: collapse;
        min-width: 850px;
      }

      .admin-data-table th {
        text-align: left;
        color: #94a3b8;
        font-size: 8px;
        font-weight: 800;
        padding: 11px;
        border-bottom: 1px solid #edf1f5;
        text-transform: uppercase;
      }

      .admin-data-table td {
        padding: 14px 11px;
        border-bottom: 1px solid #edf1f5;
        font-size: 9px;
        color: #475569;
      }

      .admin-data-table tbody tr {
        transition: .15s ease;
      }

      .admin-data-table tbody tr:hover {
        background: #fafcff;
      }

      .application-person {
        display: flex;
        align-items: center;
        gap: 9px;
      }

      .application-avatar {
        width: 35px;
        height: 35px;
        border-radius: 10px;
        display: flex;
        align-items: center;
        justify-content: center;
        background: #dbeafe;
        color: #2563eb;
        font-size: 9px;
        font-weight: 800;
        flex-shrink: 0;
      }

      .application-person strong {
        display: block;
        color: #172033;
        font-size: 10px;
      }

      .application-person small {
        display: block;
        color: #94a3b8;
        font-size: 7px;
        margin-top: 3px;
      }

      .company-name {
        color: #172033;
      }

      /* =====================================================
         STATUS
      ===================================================== */

      .status-pill {
        display: inline-block;
        padding: 5px 8px;
        border-radius: 20px;
        font-size: 7px;
        font-weight: 800;
      }

      .status-pill.applied {
        background: #f1f5f9;
        color: #64748b;
      }

      .status-pill.shortlisted {
        background: #dcfce7;
        color: #15803d;
      }

      .status-pill.interview {
        background: #fef3c7;
        color: #a16207;
      }

      .status-pill.selected {
        background: #dbeafe;
        color: #2563eb;
      }

      .table-view-btn {
        border: 1px solid #dbe3ef;
        background: white;
        color: #2563eb;
        padding: 6px 9px;
        border-radius: 7px;
        cursor: pointer;
        font-size: 8px;
        font-weight: 700;
      }

      .table-view-btn:hover {
        background: #eff6ff;
      }

      /* =====================================================
         EMPTY STATE
      ===================================================== */

      .empty-table {
        padding: 45px !important;
      }

      .empty-state {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 5px;
      }

      .empty-state-icon {
        width: 42px;
        height: 42px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 50%;
        background: #f1f5f9;
        color: #94a3b8;
        font-size: 20px;
        margin-bottom: 5px;
      }

      .empty-state strong {
        color: #334155;
        font-size: 10px;
      }

      .empty-state span {
        color: #94a3b8;
        font-size: 8px;
      }

      /* =====================================================
         LOADING
      ===================================================== */

      .applications-loading-card {
        min-height: 300px;
        background: white;
        border: 1px solid #e7ecf3;
        border-radius: 18px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        box-shadow: 0 7px 25px rgba(15,23,42,.03);
      }

      .loading-spinner {
        width: 32px;
        height: 32px;
        border: 3px solid #dbeafe;
        border-top-color: #2563eb;
        border-radius: 50%;
        animation: applicationSpin .8s linear infinite;
      }

      @keyframes applicationSpin {
        to {
          transform: rotate(360deg);
        }
      }

      .applications-loading-card h3 {
        margin: 15px 0 4px;
        color: #172033;
        font-size: 13px;
      }

      .applications-loading-card p {
        margin: 0;
        color: #94a3b8;
        font-size: 8px;
      }

      /* =====================================================
         MODAL
      ===================================================== */

      .application-modal-overlay {
        position: fixed;
        inset: 0;
        z-index: 99999;
        background: rgba(15,23,42,.62);
        backdrop-filter: blur(5px);
        display: flex;
        justify-content: center;
        align-items: center;
        padding: 20px;
      }

      .application-modal {
        width: min(620px, 100%);
        max-height: 90vh;
        overflow-y: auto;
        background: white;
        border-radius: 20px;
        padding: 25px;
        box-shadow: 0 30px 90px rgba(15,23,42,.28);
        animation: applicationModalIn .2s ease;
      }

      @keyframes applicationModalIn {
        from {
          opacity: 0;
          transform: translateY(10px) scale(.98);
        }

        to {
          opacity: 1;
          transform: translateY(0) scale(1);
        }
      }

      .application-modal-header {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        gap: 15px;
        margin-bottom: 20px;
      }

      .application-modal-person {
        display: flex;
        align-items: center;
        gap: 12px;
      }

      .application-modal-avatar {
        width: 52px;
        height: 52px;
        border-radius: 13px;
        background: linear-gradient(
          135deg,
          #dbeafe,
          #ede9fe
        );
        color: #2563eb;
        display: flex;
        justify-content: center;
        align-items: center;
        font-size: 15px;
        font-weight: 900;
      }

      .modal-kicker {
        color: #2563eb;
        font-size: 8px;
        font-weight: 800;
        letter-spacing: 1.2px;
      }

      .application-modal-person h2 {
        margin: 4px 0;
        font-size: 20px;
        color: #0f172a;
      }

      .application-modal-person p {
        margin: 0;
        color: #64748b;
        font-size: 9px;
      }

      .application-modal-close {
        width: 34px;
        height: 34px;
        border: 0;
        border-radius: 9px;
        background: #f1f5f9;
        color: #475569;
        font-size: 19px;
        cursor: pointer;
      }

      .application-modal-close:hover {
        background: #e2e8f0;
      }

      /* =====================================================
         REVIEW BANNER
      ===================================================== */

      .application-review-banner {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 15px;
        padding: 13px 15px;
        border: 1px solid #e8edf4;
        background: #fafcff;
        border-radius: 11px;
        margin-bottom: 15px;
      }

      .application-review-banner span {
        display: block;
        color: #94a3b8;
        font-size: 7px;
        font-weight: 800;
        letter-spacing: .8px;
        margin-bottom: 4px;
      }

      .application-review-banner strong {
        font-size: 10px;
      }

      .review-status-text.applied {
        color: #64748b;
      }

      .review-status-text.shortlisted {
        color: #15803d;
      }

      .review-status-text.interview {
        color: #a16207;
      }

      .review-status-text.selected {
        color: #2563eb;
      }

      .review-company {
        padding: 7px 10px;
        border-radius: 20px;
        background: #eff6ff;
        color: #2563eb;
        font-size: 8px;
        font-weight: 800;
      }

      /* =====================================================
         INFO
      ===================================================== */

      .application-info-grid {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 10px;
      }

      .application-info {
        padding: 12px;
        border: 1px solid #edf1f5;
        border-radius: 10px;
        background: #fafcff;
      }

      .application-info span {
        display: block;
        color: #94a3b8;
        font-size: 8px;
        margin-bottom: 4px;
      }

      .application-info strong {
        display: block;
        color: #172033;
        font-size: 10px;
        word-break: break-word;
      }

      /* =====================================================
         SUMMARY
      ===================================================== */

      .application-summary {
        margin-top: 18px;
        padding: 15px;
        border-radius: 11px;
        background: #eff6ff;
        border: 1px solid #dbeafe;
      }

      .summary-label {
        color: #2563eb;
        font-size: 7px;
        font-weight: 800;
        letter-spacing: 1px;
      }

      .application-summary h3 {
        margin: 6px 0 7px;
        color: #172033;
        font-size: 11px;
        line-height: 1.5;
      }

      .application-summary p {
        margin: 0;
        color: #64748b;
        font-size: 8px;
        line-height: 1.6;
      }

      /* =====================================================
         MODAL ACTIONS
      ===================================================== */

      .application-modal-actions {
        display: flex;
        justify-content: flex-end;
        align-items: center;
        gap: 8px;
        margin-top: 20px;
        padding-top: 16px;
        border-top: 1px solid #edf1f5;
      }

      .application-secondary-btn,
      .application-primary-btn {
        padding: 10px 13px;
        border-radius: 9px;
        font-size: 9px;
        font-weight: 800;
        cursor: pointer;
      }

      .application-secondary-btn {
        border: 1px solid #dbe3ef;
        background: white;
        color: #475569;
      }

      .application-secondary-btn:hover {
        background: #f8fafc;
      }

      .application-primary-btn {
        border: 0;
        background: #2563eb;
        color: white;
      }

      .application-primary-btn:hover {
        background: #1d4ed8;
      }

      .application-primary-btn:disabled,
      .application-secondary-btn:disabled {
        opacity: .6;
        cursor: not-allowed;
      }

      .selected-complete-message {
        padding: 10px 13px;
        border-radius: 9px;
        background: #dcfce7;
        color: #15803d;
        font-size: 9px;
        font-weight: 800;
      }

      /* =====================================================
         RESPONSIVE
      ===================================================== */

      @media (max-width: 900px) {

        .application-admin-stats {
          grid-template-columns: repeat(2, 1fr);
        }

        .application-table-toolbar {
          flex-direction: column;
        }

        .filter-buttons {
          justify-content: flex-start;
        }

      }

      @media (max-width: 600px) {

        .admin-page-header {
          flex-direction: column;
        }

        .application-header-actions {
          width: 100%;
          justify-content: space-between;
        }

        .application-admin-stats {
          grid-template-columns: 1fr;
        }

        .application-info-grid {
          grid-template-columns: 1fr;
        }

        .application-review-banner {
          flex-direction: column;
          align-items: flex-start;
        }

        .application-modal-actions {
          flex-direction: column;
        }

        .application-secondary-btn,
        .application-primary-btn,
        .selected-complete-message {
          width: 100%;
          text-align: center;
        }

        .application-error {
          flex-direction: column;
          align-items: flex-start;
        }

      }

    `}</style>
  );
}

export default AdminApplications;