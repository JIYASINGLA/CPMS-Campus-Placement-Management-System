import { useEffect, useMemo, useState } from "react";

/*
  =====================================================
  FALLBACK DATA
  -----------------------------------------------------
  Kept only so the UI does not break if the API is
  temporarily unavailable.

  Once your backend endpoint is connected, real data
  will replace this automatically.
  =====================================================
*/
const initialApplications = [
  {
    id: 1,
    company: "Microsoft",
    role: "Software Engineer",
    date: "18 Aug 2026",
    status: "Shortlisted",
    package: "₹12 LPA",
    location: "Bangalore",
    appliedVia: "Campus Placement Drive",
    nextStep: "Technical Interview",
    interviewDate: "26 Aug 2026",
    interviewTime: "11:00 AM",
    mode: "Online",
    skills: ["Python", "DSA", "SQL"],
    description:
      "Software Engineer role for graduate students working on scalable software products and engineering solutions.",
  },
  {
    id: 2,
    company: "Deloitte",
    role: "Business Analyst",
    date: "16 Aug 2026",
    status: "Interview",
    package: "₹8 LPA",
    location: "Gurugram",
    appliedVia: "Campus Placement Drive",
    nextStep: "HR Interview",
    interviewDate: "28 Aug 2026",
    interviewTime: "2:00 PM",
    mode: "Online",
    skills: ["SQL", "Excel", "Power BI"],
    description:
      "Business Analyst opportunity focused on technology consulting, analytics and business transformation.",
  },
  {
    id: 3,
    company: "Accenture",
    role: "Frontend Developer",
    date: "12 Aug 2026",
    status: "Applied",
    package: "₹6.5 LPA",
    location: "Pune",
    appliedVia: "Campus Placement Drive",
    nextStep: "Application Review",
    interviewDate: "-",
    interviewTime: "-",
    mode: "-",
    skills: ["React", "JavaScript", "HTML", "CSS"],
    description:
      "Frontend Developer position involving modern web applications and client-facing digital solutions.",
  },
  {
    id: 4,
    company: "TCS",
    role: "Graduate Engineer",
    date: "10 Aug 2026",
    status: "Selected",
    package: "₹7 LPA",
    location: "Pan India",
    appliedVia: "Campus Placement Drive",
    nextStep: "Offer Released",
    interviewDate: "-",
    interviewTime: "-",
    mode: "-",
    skills: ["Java", "Python", "SQL"],
    description:
      "Graduate Engineer opportunity with structured technical training and project-based career development.",
  },
  {
    id: 5,
    company: "Infosys",
    role: "Systems Engineer",
    date: "08 Aug 2026",
    status: "Rejected",
    package: "₹6.8 LPA",
    location: "Hyderabad",
    appliedVia: "Campus Placement Drive",
    nextStep: "Application Closed",
    interviewDate: "-",
    interviewTime: "-",
    mode: "-",
    skills: ["Java", "Cloud", "SQL"],
    description:
      "Systems Engineer opportunity for graduates interested in enterprise technology and software development.",
  },
];

function MyApplications() {
  const [applications, setApplications] =
    useState(initialApplications);

  const [activeFilter, setActiveFilter] =
    useState("All");

  const [search, setSearch] =
    useState("");

  const [selectedApplication, setSelectedApplication] =
    useState(null);

  // =====================================================
  // NEW: LOGGED-IN STUDENT
  // =====================================================

  const [currentUser, setCurrentUser] =
    useState(null);

  const [loadingApplications, setLoadingApplications] =
    useState(false);

  const [applicationError, setApplicationError] =
    useState("");

  // =====================================================
  // NEW: READ LOGGED-IN USER
  // =====================================================

  useEffect(() => {
    const storedUser =
      localStorage.getItem("currentUser");

    if (!storedUser) {
      setCurrentUser(null);
      return;
    }

    try {
      const parsedUser =
        JSON.parse(storedUser);

      setCurrentUser(parsedUser);
    } catch (error) {
      console.error(
        "Invalid currentUser data:",
        error
      );

      setCurrentUser(null);
    }
  }, []);

  // =====================================================
  // NEW: LOAD REAL APPLICATIONS
  // =====================================================

  useEffect(() => {
    const loadApplications = async () => {
      if (!currentUser?.studentId) {
        return;
      }

      try {
        setLoadingApplications(true);
        setApplicationError("");

        const API_BASE =
          import.meta.env.VITE_API_URL || "http://localhost:5000";

        const response = await fetch(
          `${API_BASE}/api/applications/student/${currentUser.studentId}`
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.message ||
            "Failed to load applications"
          );
        }

        /*
          Expected backend response:

          {
            success: true,
            applications: [...]
          }
        */

        const backendApplications =
          Array.isArray(data.applications)
            ? data.applications
            : [];

        /*
          If API returns data, use it.
          Otherwise show empty list instead of
          showing another student's applications.
        */
        setApplications(
          backendApplications
        );

      } catch (error) {
        console.error(
          "Application loading error:",
          error
        );

        setApplicationError(
          "Unable to load your applications."
        );

        /*
          IMPORTANT:
          We do not want another student's fake
          applications to appear.

          So when real API fails, clear the list.
        */
        setApplications([]);

      } finally {
        setLoadingApplications(false);
      }
    };

    loadApplications();
  }, [currentUser]);

  const filters = [
    "All",
    "Applied",
    "Shortlisted",
    "Interview",
    "Selected",
    "Rejected",
  ];

  const getStatusClass = (status) => {
    return String(status || "")
      .toLowerCase()
      .replace(/\s+/g, "-");
  };

  // =====================================================
  // FILTERED APPLICATIONS
  // =====================================================

  const filteredApplications = useMemo(() => {
    return applications.filter((application) => {
      const searchText =
        search.toLowerCase();

      const matchesSearch =
        String(application.company || "")
          .toLowerCase()
          .includes(searchText) ||
        String(application.role || "")
          .toLowerCase()
          .includes(searchText);

      const matchesFilter =
        activeFilter === "All" ||
        application.status === activeFilter;

      return (
        matchesSearch &&
        matchesFilter
      );
    });
  }, [
    applications,
    activeFilter,
    search,
  ]);

  // =====================================================
  // STATS
  // =====================================================

  const totalApplications =
    applications.length;

  const shortlisted =
    applications.filter(
      (item) =>
        item.status === "Shortlisted"
    ).length;

  const interviews =
    applications.filter(
      (item) =>
        item.status === "Interview"
    ).length;

  const selected =
    applications.filter(
      (item) =>
        item.status === "Selected"
    ).length;

  // =====================================================
  // WITHDRAW
  // =====================================================

  const handleWithdraw = async (id) => {
    const application =
      applications.find(
        (item) => item.id === id
      );

    if (!application) return;

    const confirmed =
      window.confirm(
        `Withdraw your application for ${application.company}?`
      );

    if (!confirmed) return;

    /*
      NOTE:
      This removes it from UI only for now.

      Later we should connect this button to:
      DELETE /api/applications/:applicationId
    */

    setApplications((prev) =>
      prev.filter(
        (item) => item.id !== id
      )
    );

    setSelectedApplication(null);

    alert(
      "Application withdrawn successfully."
    );
  };

  return (
    <div className="applications-page">

      {/* =====================================================
          HEADER
      ===================================================== */}

      <header className="applications-header">

        <div>
          <span className="applications-kicker">
            PLACEMENT TRACKING
          </span>

          <h1>
            My Applications
          </h1>

          <p>
            Track your placement applications,
            interview progress and selection status.
          </p>
        </div>

        <div className="applications-header-badge">
          <span>Active Applications</span>

          <strong>
            {
              applications.filter(
                (item) =>
                  item.status !== "Rejected" &&
                  item.status !== "Selected"
              ).length
            }
          </strong>
        </div>

      </header>

      {/* =====================================================
          LOAD ERROR
      ===================================================== */}

      {applicationError && (
        <div
          style={{
            marginBottom: "15px",
            padding: "12px 14px",
            borderRadius: "10px",
            background: "#fef2f2",
            border: "1px solid #fecaca",
            color: "#dc2626",
            fontSize: "10px",
          }}
        >
          {applicationError}
        </div>
      )}

      {/* =====================================================
          STATS
      ===================================================== */}

      <section className="application-stats">

        <ApplicationStat
          label="Total Applications"
          value={totalApplications}
          icon="◫"
          className="blue"
        />

        <ApplicationStat
          label="Shortlisted"
          value={shortlisted}
          icon="★"
          className="purple"
        />

        <ApplicationStat
          label="Interviews"
          value={interviews}
          icon="◷"
          className="orange"
        />

        <ApplicationStat
          label="Selected"
          value={selected}
          icon="✓"
          className="green"
        />

      </section>

      {/* =====================================================
          APPLICATION PIPELINE
      ===================================================== */}

      <section className="pipeline-card">

        <div className="pipeline-header">

          <div>
            <span className="panel-kicker">
              APPLICATION PIPELINE
            </span>

            <h2>
              Your Placement Journey
            </h2>
          </div>

          <span className="pipeline-count">
            {totalApplications} Applications
          </span>

        </div>

        <div className="pipeline">

          <PipelineStep
            number="01"
            title="Applied"
            count={applications.length}
            completed
          />

          <div className="pipeline-line active" />

          <PipelineStep
            number="02"
            title="Shortlisted"
            count={
              applications.filter(
                (item) =>
                  item.status ===
                    "Shortlisted" ||
                  item.status ===
                    "Interview" ||
                  item.status ===
                    "Selected"
              ).length
            }
            completed
          />

          <div className="pipeline-line active" />

          <PipelineStep
            number="03"
            title="Interview"
            count={
              applications.filter(
                (item) =>
                  item.status ===
                    "Interview" ||
                  item.status ===
                    "Selected"
              ).length
            }
            current
          />

          <div className="pipeline-line" />

          <PipelineStep
            number="04"
            title="Selected"
            count={selected}
          />

        </div>

      </section>

      {/* =====================================================
          SEARCH + FILTER
      ===================================================== */}

      <section className="application-controls">

        <div className="application-search">

          <span>⌕</span>

          <input
            type="text"
            placeholder="Search company or job role..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />

          {search && (
            <button
              type="button"
              onClick={() =>
                setSearch("")
              }
            >
              ×
            </button>
          )}

        </div>

        <div className="application-filters">

          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              className={
                activeFilter === filter
                  ? "application-filter active"
                  : "application-filter"
              }
              onClick={() =>
                setActiveFilter(filter)
              }
            >
              {filter}

              {filter !== "All" && (
                <span>
                  {
                    applications.filter(
                      (item) =>
                        item.status ===
                        filter
                    ).length
                  }
                </span>
              )}

            </button>
          ))}

        </div>

      </section>

      {/* =====================================================
          APPLICATION LIST
      ===================================================== */}

      <section className="applications-list-card">

        <div className="list-card-header">

          <div>
            <span className="panel-kicker">
              APPLICATION HISTORY
            </span>

            <h2>
              Your Applications
            </h2>
          </div>

          <span className="result-count">
            {filteredApplications.length} Results
          </span>

        </div>

        {loadingApplications ? (

          <div className="empty-applications">

            <div className="empty-icon">
              ...
            </div>

            <h3>
              Loading applications
            </h3>

            <p>
              Fetching your placement applications.
            </p>

          </div>

        ) : filteredApplications.length === 0 ? (

          <div className="empty-applications">

            <div className="empty-icon">
              🔎
            </div>

            <h3>
              No applications found
            </h3>

            <p>
              Try another company, role or status.
            </p>

            <button
              type="button"
              onClick={() => {
                setSearch("");
                setActiveFilter("All");
              }}
            >
              Clear Filters
            </button>

          </div>

        ) : (

          <div className="application-list">

            {filteredApplications.map(
              (application) => (

                <ApplicationRow
                  key={application.id}
                  application={application}
                  statusClass={getStatusClass(
                    application.status
                  )}
                  onView={() =>
                    setSelectedApplication(
                      application
                    )
                  }
                />

              )
            )}

          </div>

        )}

      </section>

      {/* =====================================================
          APPLICATION DETAILS MODAL
      ===================================================== */}

      {selectedApplication && (

        <div
          className="application-modal-overlay"
          onMouseDown={(e) => {
            if (
              e.target ===
              e.currentTarget
            ) {
              setSelectedApplication(
                null
              );
            }
          }}
        >

          <div className="application-modal">

            {/* MODAL HEADER */}

            <div className="application-modal-header">

              <div className="modal-company-avatar">
                {selectedApplication.company.charAt(
                  0
                )}
              </div>

              <div className="modal-company-info">

                <span className="panel-kicker">
                  APPLICATION DETAILS
                </span>

                <h2>
                  {selectedApplication.company}
                </h2>

                <p>
                  {selectedApplication.role}
                </p>

              </div>

              <button
                type="button"
                className="modal-close-button"
                onClick={() =>
                  setSelectedApplication(
                    null
                  )
                }
              >
                ×
              </button>

            </div>

            {/* STATUS */}

            <div className="modal-status-banner">

              <div>

                <span>
                  CURRENT STATUS
                </span>

                <strong
                  className={`modal-status ${getStatusClass(
                    selectedApplication.status
                  )}`}
                >
                  {selectedApplication.status}
                </strong>

              </div>

              <div>

                <span>
                  APPLIED ON
                </span>

                <strong>
                  {selectedApplication.date}
                </strong>

              </div>

            </div>

            {/* DETAILS GRID */}

            <div className="modal-details-grid">

              <ModalDetail
                label="Package"
                value={
                  selectedApplication.package
                }
              />

              <ModalDetail
                label="Location"
                value={
                  selectedApplication.location
                }
              />

              <ModalDetail
                label="Applied Via"
                value={
                  selectedApplication.appliedVia
                }
              />

              <ModalDetail
                label="Next Step"
                value={
                  selectedApplication.nextStep
                }
              />

            </div>

            {/* INTERVIEW */}

            {selectedApplication.status ===
              "Interview" && (

              <section className="modal-interview-card">

                <div className="interview-header">

                  <div className="interview-icon">
                    ◷
                  </div>

                  <div>

                    <span>
                      UPCOMING INTERVIEW
                    </span>

                    <h3>
                      {selectedApplication.nextStep}
                    </h3>

                  </div>

                </div>

                <div className="interview-grid">

                  <div>
                    <span>Date</span>

                    <strong>
                      {
                        selectedApplication.interviewDate
                      }
                    </strong>
                  </div>

                  <div>
                    <span>Time</span>

                    <strong>
                      {
                        selectedApplication.interviewTime
                      }
                    </strong>
                  </div>

                  <div>
                    <span>Mode</span>

                    <strong>
                      {
                        selectedApplication.mode
                      }
                    </strong>
                  </div>

                </div>

                <button
                  type="button"
                  className="join-interview-btn"
                  onClick={() =>
                    alert(
                      "Interview meeting link will be available here."
                    )
                  }
                >
                  Join Interview →
                </button>

              </section>

            )}

            {/* SELECTED */}

            {selectedApplication.status ===
              "Selected" && (

              <div className="selected-banner">

                <div className="selected-icon">
                  ✓
                </div>

                <div>

                  <strong>
                    Congratulations!
                  </strong>

                  <p>
                    You have been selected for this
                    placement opportunity.
                  </p>

                </div>

              </div>

            )}

            {/* REJECTED */}

            {selectedApplication.status ===
              "Rejected" && (

              <div className="rejected-banner">

                <div className="rejected-icon">
                  !
                </div>

                <div>

                  <strong>
                    Application Closed
                  </strong>

                  <p>
                    This application is no longer active.
                    Keep applying to new opportunities.
                  </p>

                </div>

              </div>

            )}

            {/* DESCRIPTION */}

            <section className="modal-description">

              <h3>
                About the Role
              </h3>

              <p>
                {selectedApplication.description}
              </p>

            </section>

            {/* SKILLS */}

            <section className="modal-description">

              <h3>
                Relevant Skills
              </h3>

              <div className="modal-skill-list">

                {(
                  Array.isArray(
                    selectedApplication.skills
                  )
                    ? selectedApplication.skills
                    : []
                ).map(
                  (skill) => (
                    <span key={skill}>
                      {skill}
                    </span>
                  )
                )}

              </div>

            </section>

            {/* FOOTER */}

            <div className="application-modal-footer">

              <button
                type="button"
                className="modal-secondary"
                onClick={() =>
                  setSelectedApplication(
                    null
                  )
                }
              >
                Close
              </button>

              {selectedApplication.status ===
                "Applied" && (

                <button
                  type="button"
                  className="withdraw-btn"
                  onClick={() =>
                    handleWithdraw(
                      selectedApplication.id
                    )
                  }
                >
                  Withdraw Application
                </button>

              )}

              {selectedApplication.status ===
                "Shortlisted" && (

                <button
                  type="button"
                  className="modal-primary"
                  onClick={() =>
                    alert(
                      "Interview preparation section opened."
                    )
                  }
                >
                  Prepare for Interview →
                </button>

              )}

              {selectedApplication.status ===
                "Interview" && (

                <button
                  type="button"
                  className="modal-primary"
                  onClick={() =>
                    alert(
                      "Interview details opened."
                    )
                  }
                >
                  View Interview →
                </button>

              )}

            </div>

          </div>

        </div>

      )}

      {/* =====================================================
          CSS
      ===================================================== */}

      <style>{`

        * {
          box-sizing: border-box;
        }

        .applications-page {
          width: 100%;
          padding-bottom: 40px;
          animation: applicationsFade .25s ease;
        }

        @keyframes applicationsFade {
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

        .applications-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 20px;
          margin-bottom: 25px;
        }

        .applications-kicker,
        .panel-kicker {
          display: block;
          color: #94a3b8;
          font-size: 8px;
          font-weight: 800;
          letter-spacing: 1.25px;
        }

        .applications-header h1 {
          margin: 5px 0 0;
          color: #0f172a;
          font-size: 30px;
          letter-spacing: -.8px;
        }

        .applications-header p {
          margin: 7px 0 0;
          color: #64748b;
          font-size: 13px;
        }

        .applications-header-badge {
          min-width: 145px;
          padding: 14px 16px;
          border-radius: 13px;
          border: 1px solid #dbeafe;
          background: #eff6ff;
          text-align: center;
        }

        .applications-header-badge span {
          display: block;
          color: #64748b;
          font-size: 8px;
        }

        .applications-header-badge strong {
          display: block;
          margin-top: 4px;
          color: #2563eb;
          font-size: 21px;
        }

        /* STATS */

        .application-stats {
          display: grid;
          grid-template-columns: repeat(4,1fr);
          gap: 15px;
          margin-bottom: 20px;
        }

        .application-stat {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 18px;
          background: white;
          border: 1px solid #e7ecf3;
          border-radius: 15px;
          box-shadow: 0 6px 22px rgba(15,23,42,.03);
        }

        .application-stat-icon {
          width: 42px;
          height: 42px;
          border-radius: 11px;
          display: flex;
          justify-content: center;
          align-items: center;
          font-weight: 800;
          font-size: 16px;
        }

        .application-stat.blue
        .application-stat-icon {
          background: #dbeafe;
          color: #2563eb;
        }

        .application-stat.purple
        .application-stat-icon {
          background: #ede9fe;
          color: #7c3aed;
        }

        .application-stat.orange
        .application-stat-icon {
          background: #fef3c7;
          color: #a16207;
        }

        .application-stat.green
        .application-stat-icon {
          background: #dcfce7;
          color: #15803d;
        }

        .application-stat span {
          display: block;
          color: #94a3b8;
          font-size: 8px;
        }

        .application-stat strong {
          display: block;
          margin-top: 4px;
          color: #172033;
          font-size: 23px;
        }

        /* PIPELINE */

        .pipeline-card {
          background: white;
          border: 1px solid #e7ecf3;
          border-radius: 18px;
          padding: 22px;
          margin-bottom: 20px;
          box-shadow: 0 6px 22px rgba(15,23,42,.03);
        }

        .pipeline-header,
        .list-card-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 15px;
          margin-bottom: 25px;
        }

        .pipeline-header h2,
        .list-card-header h2 {
          margin: 5px 0 0;
          color: #172033;
          font-size: 17px;
        }

        .pipeline-count,
        .result-count {
          color: #2563eb;
          background: #eff6ff;
          padding: 6px 8px;
          border-radius: 20px;
          font-size: 8px;
          font-weight: 800;
        }

        .pipeline {
          display: flex;
          align-items: center;
        }

        .pipeline-step {
          min-width: 110px;
          text-align: center;
        }

        .pipeline-number {
          width: 34px;
          height: 34px;
          margin: auto;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #f1f5f9;
          border: 2px solid #e2e8f0;
          color: #94a3b8;
          font-size: 9px;
          font-weight: 800;
        }

        .pipeline-step.completed
        .pipeline-number {
          background: #dcfce7;
          color: #15803d;
          border-color: #bbf7d0;
        }

        .pipeline-step.current
        .pipeline-number {
          background: #dbeafe;
          color: #2563eb;
          border-color: #93c5fd;
        }

        .pipeline-step h3 {
          margin: 7px 0 3px;
          font-size: 10px;
        }

        .pipeline-step span {
          color: #94a3b8;
          font-size: 8px;
        }

        .pipeline-line {
          flex: 1;
          height: 2px;
          background: #e5e7eb;
          margin: 0 5px;
        }

        .pipeline-line.active {
          background: #93c5fd;
        }

        /* CONTROLS */

        .application-controls {
          display: flex;
          justify-content: space-between;
          gap: 15px;
          padding: 14px;
          background: white;
          border: 1px solid #e7ecf3;
          border-radius: 15px;
          margin-bottom: 15px;
        }

        .application-search {
          width: 340px;
          display: flex;
          align-items: center;
          gap: 8px;
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          border-radius: 9px;
          padding: 0 10px;
        }

        .application-search span {
          color: #94a3b8;
          font-size: 17px;
        }

        .application-search input {
          width: 100%;
          border: 0;
          outline: none;
          background: transparent;
          padding: 10px 0;
          font-family: inherit;
          font-size: 9px;
        }

        .application-search button {
          border: 0;
          background: transparent;
          color: #94a3b8;
          cursor: pointer;
          font-size: 17px;
        }

        .application-filters {
          display: flex;
          gap: 6px;
          flex-wrap: wrap;
        }

        .application-filter {
          border: 1px solid #e2e8f0;
          background: white;
          color: #64748b;
          padding: 8px 10px;
          border-radius: 8px;
          font-size: 8px;
          font-weight: 700;
          cursor: pointer;
        }

        .application-filter.active {
          background: #2563eb;
          border-color: #2563eb;
          color: white;
        }

        .application-filter span {
          margin-left: 3px;
        }

        /* LIST */

        .applications-list-card {
          background: white;
          border: 1px solid #e7ecf3;
          border-radius: 18px;
          padding: 22px;
          box-shadow: 0 6px 22px rgba(15,23,42,.03);
        }

        .application-list {
          display: flex;
          flex-direction: column;
        }

        .application-row {
          display: grid;
          grid-template-columns: 45px 1.4fr 1fr 150px auto;
          gap: 15px;
          align-items: center;
          padding: 16px 0;
          border-top: 1px solid #edf1f5;
        }

        .application-row:first-child {
          border-top: 0;
        }

        .application-company-logo {
          width: 42px;
          height: 42px;
          border-radius: 11px;
          display: flex;
          justify-content: center;
          align-items: center;
          background: linear-gradient(135deg,#dbeafe,#ede9fe);
          color: #2563eb;
          font-size: 15px;
          font-weight: 900;
        }

        .application-company h3 {
          margin: 0;
          color: #172033;
          font-size: 11px;
        }

        .application-company p {
          margin: 4px 0 0;
          color: #64748b;
          font-size: 9px;
        }

        .application-date span,
        .application-location span {
          display: block;
          color: #94a3b8;
          font-size: 7px;
          margin-bottom: 4px;
          font-weight: 800;
        }

        .application-date strong,
        .application-location strong {
          color: #475569;
          font-size: 9px;
        }

        .application-status {
          display: inline-flex;
          padding: 6px 8px;
          border-radius: 20px;
          font-size: 7px;
          font-weight: 800;
        }

        .application-status.applied {
          background: #dbeafe;
          color: #2563eb;
        }

        .application-status.shortlisted {
          background: #ede9fe;
          color: #7c3aed;
        }

        .application-status.interview {
          background: #fef3c7;
          color: #a16207;
        }

        .application-status.selected {
          background: #dcfce7;
          color: #15803d;
        }

        .application-status.rejected {
          background: #fee2e2;
          color: #dc2626;
        }

        .view-application-btn {
          border: 1px solid #dbe3ef;
          background: white;
          color: #2563eb;
          padding: 8px 10px;
          border-radius: 8px;
          font-size: 8px;
          font-weight: 700;
          cursor: pointer;
        }

        .view-application-btn:hover {
          background: #eff6ff;
        }

        /* EMPTY */

        .empty-applications {
          text-align: center;
          padding: 55px 20px;
        }

        .empty-icon {
          font-size: 32px;
        }

        .empty-applications h3 {
          margin: 10px 0 5px;
          font-size: 16px;
        }

        .empty-applications p {
          margin: 0 0 14px;
          color: #94a3b8;
          font-size: 9px;
        }

        .empty-applications button {
          border: 0;
          background: #2563eb;
          color: white;
          padding: 9px 13px;
          border-radius: 8px;
          font-size: 9px;
          font-weight: 700;
          cursor: pointer;
        }

        /* MODAL */

        .application-modal-overlay {
          position: fixed;
          inset: 0;
          z-index: 99999;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 20px;
          background: rgba(15,23,42,.62);
          backdrop-filter: blur(5px);
        }

        .application-modal {
          width: min(730px,100%);
          max-height: 90vh;
          overflow-y: auto;
          background: white;
          border-radius: 20px;
          padding: 25px;
          box-shadow: 0 30px 90px rgba(15,23,42,.3);
          animation: modalApplicationIn .2s ease;
        }

        @keyframes modalApplicationIn {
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
          display: grid;
          grid-template-columns: 52px 1fr auto;
          gap: 13px;
          align-items: center;
        }

        .modal-company-avatar {
          width: 52px;
          height: 52px;
          display: flex;
          justify-content: center;
          align-items: center;
          border-radius: 13px;
          background: linear-gradient(135deg,#dbeafe,#ede9fe);
          color: #2563eb;
          font-size: 18px;
          font-weight: 900;
        }

        .modal-company-info h2 {
          margin: 4px 0;
          color: #172033;
          font-size: 19px;
        }

        .modal-company-info p {
          margin: 0;
          color: #64748b;
          font-size: 9px;
        }

        .modal-close-button {
          width: 34px;
          height: 34px;
          border: 0;
          border-radius: 9px;
          background: #f1f5f9;
          color: #475569;
          font-size: 20px;
          cursor: pointer;
        }

        /* STATUS */

        .modal-status-banner {
          display: flex;
          justify-content: space-between;
          gap: 20px;
          margin: 22px 0;
          padding: 14px;
          border: 1px solid #edf1f5;
          border-radius: 12px;
          background: #fafcff;
        }

        .modal-status-banner span {
          display: block;
          color: #94a3b8;
          font-size: 7px;
          font-weight: 800;
          letter-spacing: .7px;
          margin-bottom: 5px;
        }

        .modal-status-banner > div:last-child {
          text-align: right;
        }

        .modal-status-banner strong:last-child {
          color: #475569;
          font-size: 9px;
        }

        .modal-status {
          display: inline-flex;
          padding: 5px 8px;
          border-radius: 20px;
          font-size: 8px;
        }

        .modal-status.shortlisted {
          background: #ede9fe;
          color: #7c3aed;
        }

        .modal-status.interview {
          background: #fef3c7;
          color: #a16207;
        }

        .modal-status.applied {
          background: #dbeafe;
          color: #2563eb;
        }

        .modal-status.selected {
          background: #dcfce7;
          color: #15803d;
        }

        .modal-status.rejected {
          background: #fee2e2;
          color: #dc2626;
        }

        /* DETAILS */

        .modal-details-grid {
          display: grid;
          grid-template-columns: repeat(4,1fr);
          gap: 10px;
        }

        .modal-detail {
          padding: 12px;
          background: #f8fafc;
          border: 1px solid #e8edf4;
          border-radius: 10px;
        }

        .modal-detail span {
          display: block;
          color: #94a3b8;
          font-size: 7px;
          margin-bottom: 5px;
          font-weight: 800;
        }

        .modal-detail strong {
          color: #475569;
          font-size: 9px;
        }

        /* INTERVIEW */

        .modal-interview-card {
          margin-top: 17px;
          padding: 15px;
          border: 1px solid #fde68a;
          border-radius: 13px;
          background: #fffbeb;
        }

        .interview-header {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .interview-icon {
          width: 35px;
          height: 35px;
          border-radius: 9px;
          background: #fef3c7;
          color: #a16207;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .interview-header span {
          color: #a16207;
          font-size: 7px;
          font-weight: 800;
        }

        .interview-header h3 {
          margin: 3px 0 0;
          font-size: 11px;
        }

        .interview-grid {
          display: grid;
          grid-template-columns: repeat(3,1fr);
          gap: 10px;
          margin-top: 13px;
        }

        .interview-grid span {
          display: block;
          color: #a16207;
          font-size: 7px;
          margin-bottom: 4px;
        }

        .interview-grid strong {
          color: #475569;
          font-size: 9px;
        }

        .join-interview-btn {
          margin-top: 13px;
          border: 0;
          background: #d97706;
          color: white;
          padding: 8px 11px;
          border-radius: 8px;
          font-size: 8px;
          font-weight: 700;
          cursor: pointer;
        }

        /* SELECTED / REJECTED */

        .selected-banner,
        .rejected-banner {
          display: flex;
          gap: 10px;
          align-items: center;
          margin-top: 17px;
          padding: 13px;
          border-radius: 11px;
        }

        .selected-banner {
          background: #f0fdf4;
          border: 1px solid #dcfce7;
        }

        .rejected-banner {
          background: #fef2f2;
          border: 1px solid #fee2e2;
        }

        .selected-icon,
        .rejected-icon {
          width: 31px;
          height: 31px;
          border-radius: 9px;
          display: flex;
          justify-content: center;
          align-items: center;
          font-weight: 800;
        }

        .selected-icon {
          background: #dcfce7;
          color: #15803d;
        }

        .rejected-icon {
          background: #fee2e2;
          color: #dc2626;
        }

        .selected-banner strong,
        .rejected-banner strong {
          display: block;
          font-size: 10px;
        }

        .selected-banner p,
        .rejected-banner p {
          margin: 3px 0 0;
          color: #64748b;
          font-size: 8px;
        }

        /* DESCRIPTION */

        .modal-description {
          margin-top: 19px;
        }

        .modal-description h3 {
          margin: 0 0 7px;
          font-size: 11px;
          color: #172033;
        }

        .modal-description p {
          margin: 0;
          color: #64748b;
          font-size: 9px;
          line-height: 1.7;
        }

        .modal-skill-list {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
        }

        .modal-skill-list span {
          padding: 6px 8px;
          background: #eff6ff;
          color: #2563eb;
          border-radius: 7px;
          font-size: 8px;
          font-weight: 700;
        }

        /* FOOTER */

        .application-modal-footer {
          display: flex;
          justify-content: flex-end;
          gap: 8px;
          padding-top: 18px;
          margin-top: 20px;
          border-top: 1px solid #edf1f5;
        }

        .modal-secondary,
        .modal-primary,
        .withdraw-btn {
          padding: 10px 13px;
          border-radius: 8px;
          font-size: 8px;
          font-weight: 800;
          cursor: pointer;
        }

        .modal-secondary {
          border: 1px solid #dbe3ef;
          background: white;
          color: #475569;
        }

        .modal-primary {
          border: 0;
          background: #2563eb;
          color: white;
        }

        .withdraw-btn {
          border: 1px solid #fecaca;
          background: #fff;
          color: #dc2626;
        }

        /* RESPONSIVE */

        @media (max-width: 1050px) {

          .application-stats {
            grid-template-columns: repeat(2,1fr);
          }

          .application-controls {
            flex-direction: column;
          }

          .application-search {
            width: 100%;
          }

          .application-row {
            grid-template-columns: 45px 1fr 1fr auto;
          }

          .application-date {
            display: none;
          }

        }

        @media (max-width: 750px) {

          .applications-header {
            flex-direction: column;
          }

          .applications-header-badge {
            width: 100%;
          }

          .pipeline {
            min-width: 580px;
          }

          .pipeline-card {
            overflow-x: auto;
          }

          .application-row {
            grid-template-columns: 45px 1fr;
          }

          .application-location {
            display: none;
          }

          .application-status-wrapper,
          .application-row > button {
            grid-column: 2;
          }

          .modal-details-grid {
            grid-template-columns: repeat(2,1fr);
          }

        }

        @media (max-width: 500px) {

          .application-stats {
            grid-template-columns: 1fr;
          }

          .modal-details-grid,
          .interview-grid {
            grid-template-columns: 1fr;
          }

          .modal-status-banner {
            flex-direction: column;
          }

          .modal-status-banner > div:last-child {
            text-align: left;
          }

          .application-modal-footer {
            flex-direction: column;
          }

          .modal-secondary,
          .modal-primary,
          .withdraw-btn {
            width: 100%;
          }

        }

      `}</style>

    </div>
  );
}


/* =====================================================
   APPLICATION STAT
===================================================== */

function ApplicationStat({
  label,
  value,
  icon,
  className,
}) {
  return (
    <div
      className={`application-stat ${className}`}
    >

      <div className="application-stat-icon">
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
   PIPELINE STEP
===================================================== */

function PipelineStep({
  number,
  title,
  count,
  completed = false,
  current = false,
}) {
  return (
    <div
      className={`pipeline-step ${
        completed ? "completed" : ""
      } ${
        current ? "current" : ""
      }`}
    >

      <div className="pipeline-number">
        {completed ? "✓" : number}
      </div>

      <h3>
        {title}
      </h3>

      <span>
        {count} Applications
      </span>

    </div>
  );
}


/* =====================================================
   APPLICATION ROW
===================================================== */

function ApplicationRow({
  application,
  statusClass,
  onView,
}) {
  return (
    <div className="application-row">

      <div className="application-company-logo">
        {String(
          application.company || "C"
        ).charAt(0)}
      </div>

      <div className="application-company">

        <h3>
          {application.company}
        </h3>

        <p>
          {application.role}
        </p>

      </div>

      <div className="application-date">

        <span>
          APPLIED DATE
        </span>

        <strong>
          {application.date}
        </strong>

      </div>

      <div className="application-status-wrapper">

        <span
          className={`application-status ${statusClass}`}
        >
          {application.status}
        </span>

      </div>

      <button
        type="button"
        className="view-application-btn"
        onClick={onView}
      >
        View Details →
      </button>

    </div>
  );
}


/* =====================================================
   MODAL DETAIL
===================================================== */

function ModalDetail({
  label,
  value,
}) {
  return (
    <div className="modal-detail">

      <span>
        {label}
      </span>

      <strong>
        {value}
      </strong>

    </div>
  );
}

export default MyApplications;