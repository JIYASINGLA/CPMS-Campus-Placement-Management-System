import { useState } from "react";

import Students from "./admin/Students";
import Teachers from "./admin/Teachers";
import AdminPlacementDrives from "./admin/AdminPlacementDrives";
import AdminApplications from "./admin/AdminApplications";
import AdminInterviews from "./admin/AdminInterviews";
import Placements from "./admin/Placements";
import ReportsAnalytics from "./admin/ReportsAnalytics";
import AdminNotifications from "./admin/AdminNotifications";
import AdminSettings from "./admin/AdminSettings";

function AdminDashboard() {
  const [activeMenu, setActiveMenu] = useState("Dashboard");

  /* =====================================================
     SIDEBAR MENU
  ===================================================== */

  const menuItems = [
    { name: "Dashboard", icon: "▦" },
    { name: "Students", icon: "♙" },
    { name: "Teachers", icon: "♖" },
    { name: "Placement Drives", icon: "◈" },
    { name: "Applications", icon: "▤" },
    { name: "Interviews", icon: "◷" },
    { name: "Placements", icon: "★" },
    { name: "Reports & Analytics", icon: "◫" },
    { name: "Notifications", icon: "♢" },
    { name: "Settings", icon: "⚙" },
  ];

  /* =====================================================
     DASHBOARD DATA
  ===================================================== */

  const stats = [
    {
      title: "Total Students",
      value: "1,250",
      subtitle: "Registered students",
      change: "+8.4%",
      icon: "♙",
      className: "blue",
    },
    {
      title: "Active Recruiters",
      value: "48",
      subtitle: "Companies on platform",
      change: "+12.5%",
      icon: "▣",
      className: "purple",
    },
    {
      title: "Active Drives",
      value: "12",
      subtitle: "Currently running",
      change: "+3 this month",
      icon: "◈",
      className: "orange",
    },
    {
      title: "Students Placed",
      value: "486",
      subtitle: "Placement achieved",
      change: "38.9%",
      icon: "★",
      className: "green",
    },
  ];

  const drives = [
    {
      company: "Microsoft",
      role: "Software Engineer",
      package: "₹12 LPA",
      applicants: 184,
      deadline: "28 Aug 2026",
      status: "Active",
    },
    {
      company: "Deloitte",
      role: "Business Analyst",
      package: "₹8 LPA",
      applicants: 142,
      deadline: "30 Aug 2026",
      status: "Active",
    },
    {
      company: "Accenture",
      role: "Frontend Developer",
      package: "₹6.5 LPA",
      applicants: 210,
      deadline: "02 Sep 2026",
      status: "Active",
    },
    {
      company: "TCS",
      role: "Graduate Engineer",
      package: "₹7 LPA",
      applicants: 275,
      deadline: "05 Sep 2026",
      status: "Upcoming",
    },
  ];

  const applications = [
    {
      name: "Jiya Singla",
      initials: "JS",
      company: "Deloitte",
      role: "Business Analyst",
      status: "Shortlisted",
      time: "2 hours ago",
    },
    {
      name: "Rahul Sharma",
      initials: "RS",
      company: "Microsoft",
      role: "Software Engineer",
      status: "Applied",
      time: "4 hours ago",
    },
    {
      name: "Ananya Gupta",
      initials: "AG",
      company: "Accenture",
      role: "Frontend Developer",
      status: "Interview",
      time: "Yesterday",
    },
    {
      name: "Arjun Kumar",
      initials: "AK",
      company: "TCS",
      role: "Graduate Engineer",
      status: "Selected",
      time: "Yesterday",
    },
  ];

  const activities = [
    {
      icon: "▣",
      title: "New recruiter registered",
      message: "Infosys has joined the placement portal.",
      time: "20 min ago",
    },
    {
      icon: "◈",
      title: "Placement drive created",
      message: "Microsoft drive was published successfully.",
      time: "1 hour ago",
    },
    {
      icon: "◷",
      title: "Interviews scheduled",
      message: "12 student interviews were scheduled.",
      time: "2 hours ago",
    },
    {
      icon: "★",
      title: "Students selected",
      message: "8 students were selected this week.",
      time: "Yesterday",
    },
  ];

  const monthlyData = [
    { month: "Apr", value: 42 },
    { month: "May", value: 58 },
    { month: "Jun", value: 72 },
    { month: "Jul", value: 96 },
    { month: "Aug", value: 118 },
  ];

  /* =====================================================
     PAGE CHANGE
  ===================================================== */

  const changePage = (page) => {
    setActiveMenu(page);
  };

  /* =====================================================
     HEADER DATA
  ===================================================== */

  const pageHeaderData = {
    Dashboard: {
      eyebrow: "PLACEMENT OFFICER PORTAL",
      title: "Good Evening, Admin 👋",
      description:
        "Monitor placement activities, students and recruiters from one central dashboard.",
    },

    Students: {
      eyebrow: "STUDENT MANAGEMENT",
      title: "Students",
      description:
        "View and manage students registered with the placement cell.",
    },

    Teachers: {
      eyebrow: "TEACHER MANAGEMENT",
      title: "Teachers",
      description:
        "Manage faculty members and their involvement in the placement process  .",
    },

    "Placement Drives": {
      eyebrow: "DRIVE MANAGEMENT",
      title: "Placement Drives",
      description:
        "Create and manage campus placement opportunities.",
    },

    Applications: {
      eyebrow: "APPLICATION MANAGEMENT",
      title: "Applications",
      description:
        "Review and monitor student placement applications.",
    },

    Interviews: {
      eyebrow: "INTERVIEW MANAGEMENT",
      title: "Interviews",
      description:
        "Schedule and manage student interviews.",
    },

    Placements: {
      eyebrow: "PLACEMENT OUTCOMES",
      title: "Placements",
      description:
        "Track selected students and placement results.",
    },

    "Reports & Analytics": {
      eyebrow: "DATA & ANALYTICS",
      title: "Reports & Analytics",
      description:
        "Analyze placement performance and recruitment trends.",
    },

    Notifications: {
      eyebrow: "SYSTEM UPDATES",
      title: "Notifications",
      description:
        "Stay updated with important placement activities.",
    },

    Settings: {
      eyebrow: "SYSTEM CONFIGURATION",
      title: "Settings",
      description:
        "Manage administrator and CPMS settings.",
    },
  };

  const currentHeader =
    pageHeaderData[activeMenu] || pageHeaderData.Dashboard;

  /* =====================================================
     PAGE RENDERING
  ===================================================== */

  const renderCurrentPage = () => {
    if (activeMenu === "Dashboard") {
      return null;
    }

    switch (activeMenu) {
      case "Students":
        return <Students />;

      case "Teachers":
        return <Teachers />;

      case "Placement Drives":
        return <AdminPlacementDrives />;

      case "Applications":
        return <AdminApplications />;

      case "Interviews":
        return <AdminInterviews />;

      case "Placements":
        return <Placements />;

      case "Reports & Analytics":
        return <ReportsAnalytics />;

      case "Notifications":
        return <AdminNotifications />;

      case "Settings":
        return <AdminSettings />;

      default:
        return null;
    }
  };

  const isDashboard = activeMenu === "Dashboard";

  return (
    <div className="admin-dashboard">

      {/* =====================================================
          SIDEBAR
      ===================================================== */}

      <aside className="admin-sidebar">

        <div className="admin-brand">
          <div className="admin-brand-logo">
            CP
          </div>

          <div>
            <h2>CPMS</h2>
            <span>Admin Portal</span>
          </div>
        </div>

        <div className="admin-menu-label">
          MAIN MENU
        </div>

        <nav className="admin-navigation">

          {menuItems.map((item) => (
            <button
              type="button"
              key={item.name}
              className={`admin-menu-item ${
                activeMenu === item.name ? "active" : ""
              }`}
              onClick={() => changePage(item.name)}
            >

              <span className="admin-menu-icon">
                {item.icon}
              </span>

              <span className="admin-menu-text">
                {item.name}
              </span>

            </button>
          ))}

        </nav>

        <div className="admin-sidebar-footer">

          <div className="admin-help-card">

            <div className="help-icon">
              ?
            </div>

            <div>
              <strong>Need Help?</strong>

              <span>
                Contact Placement Cell
              </span>
            </div>

          </div>

          <button
            type="button"
            className="admin-logout"
            onClick={() => window.location.reload()}
          >
            <span>↪</span>
            Logout
          </button>

        </div>

      </aside>

      {/* =====================================================
          MAIN
      ===================================================== */}

      <main className="admin-main">

        {/* ===================================================
            HEADER
        =================================================== */}

        <header className="admin-header">

          <div className="admin-heading">

            

            <h1>
              Admin Portal
            </h1>

            

          </div>

          <div className="admin-header-actions">

            <button
              type="button"
              className="admin-notification"
              onClick={() =>
                changePage("Notifications")
              }
              title="Notifications"
            >
              ♢
              <span className="notification-indicator" />
            </button>

            <div className="admin-user">

              <div className="admin-user-avatar">
                PO
              </div>

              <div className="admin-user-info">
                <strong>
                  Placement Officer
                </strong>

                <span>
                  Administrator
                </span>
              </div>

              <span className="admin-user-arrow">
                ▾
              </span>

            </div>

          </div>

        </header>

        {/* ===================================================
            CHILD PAGE
        =================================================== */}

        {!isDashboard ? (

          <div className="admin-child-page">
            {renderCurrentPage()}
          </div>

        ) : (

          <>
            {/* =================================================
                KPI
            ================================================= */}

            <section className="admin-kpi-grid">

              {stats.map((stat) => (
                <div
                  className={`admin-kpi-card ${stat.className}`}
                  key={stat.title}
                >

                  <div className="admin-kpi-top">

                    <div>
                      <span>
                        {stat.title}
                      </span>

                      <small>
                        {stat.subtitle}
                      </small>
                    </div>

                    <div className="admin-kpi-icon">
                      {stat.icon}
                    </div>

                  </div>

                  <div className="admin-kpi-bottom">

                    <strong>
                      {stat.value}
                    </strong>

                    <span>
                      {stat.change}
                    </span>

                  </div>

                </div>
              ))}

            </section>

            {/* =================================================
                ANALYTICS
            ================================================= */}

            <section className="admin-top-grid">

              <div className="admin-panel analytics-panel">

                <div className="panel-header">

                  <div>
                    <span className="panel-label">
                      PLACEMENT ANALYTICS
                    </span>

                    <h2>
                      Placement Performance
                    </h2>
                  </div>

                  <select className="year-select">
                    <option>2026</option>
                    <option>2025</option>
                    <option>2024</option>
                  </select>

                </div>

                <div className="chart-wrapper">

                  <div className="chart-y">
                    <span>120</span>
                    <span>90</span>
                    <span>60</span>
                    <span>30</span>
                    <span>0</span>
                  </div>

                  <div className="chart-main">

                    <div className="chart-grid-lines">
                      <div />
                      <div />
                      <div />
                      <div />
                      <div />
                    </div>

                    <div className="chart-bars">

                      {monthlyData.map((item) => (
                        <div
                          className="chart-column"
                          key={item.month}
                        >

                          <div className="chart-value">
                            {item.value}
                          </div>

                          <div
                            className="chart-bar"
                            style={{
                              height: `${item.value * 1.55}px`,
                            }}
                          />

                          <span>
                            {item.month}
                          </span>

                        </div>
                      ))}

                    </div>

                  </div>

                </div>

              </div>

              {/* STATUS */}

              <div className="admin-panel status-panel">

                <div className="panel-header">

                  <div>
                    <span className="panel-label">
                      PLACEMENT STATUS
                    </span>

                    <h2>
                      Student Distribution
                    </h2>
                  </div>

                </div>

                <StatusRow
                  label="Placed"
                  value={486}
                  total={1250}
                  type="green"
                />

                <StatusRow
                  label="Interview Stage"
                  value={342}
                  total={1250}
                  type="blue"
                />

                <StatusRow
                  label="Application Stage"
                  value={271}
                  total={1250}
                  type="purple"
                />

                <StatusRow
                  label="Not Placed"
                  value={151}
                  total={1250}
                  type="gray"
                />

                <div className="placement-rate">

                  <div>
                    <span>
                      Overall Placement Rate
                    </span>

                    <strong>
                      38.9%
                    </strong>
                  </div>

                </div>

              </div>

            </section>

            {/* =================================================
                DRIVES
            ================================================= */}

            <section className="admin-panel drives-panel">

              <div className="panel-header">

                <div>
                  <span className="panel-label">
                    OPPORTUNITIES
                  </span>

                  <h2>
                    Placement Drives
                  </h2>
                </div>

                <button
                  type="button"
                  className="panel-link"
                  onClick={() =>
                    changePage("Placement Drives")
                  }
                >
                  Manage Drives →
                </button>

              </div>

              <div className="admin-drive-table">

                <div className="admin-drive-header">

                  <span>Company</span>
                  <span>Position</span>
                  <span>Applicants</span>
                  <span>Package</span>
                  <span>Deadline</span>
                  <span>Status</span>

                </div>

                {drives.map((drive) => (
                  <div
                    className="admin-drive-row"
                    key={drive.company}
                  >

                    <div className="drive-company">

                      <div className="drive-company-icon">
                        {drive.company.charAt(0)}
                      </div>

                      <strong>
                        {drive.company}
                      </strong>

                    </div>

                    <span>
                      {drive.role}
                    </span>

                    <span>
                      {drive.applicants}
                    </span>

                    <strong>
                      {drive.package}
                    </strong>

                    <span>
                      {drive.deadline}
                    </span>

                    <span
                      className={`drive-badge ${
                        drive.status.toLowerCase()
                      }`}
                    >
                      {drive.status}
                    </span>

                  </div>
                ))}

              </div>

            </section>

            {/* =================================================
                APPLICATIONS + ACTIVITY
            ================================================= */}

            <section className="admin-middle-grid">

              <div className="admin-panel">

                <div className="panel-header">

                  <div>
                    <span className="panel-label">
                      APPLICATION MANAGEMENT
                    </span>

                    <h2>
                      Recent Applications
                    </h2>
                  </div>

                  <button
                    type="button"
                    className="panel-link"
                    onClick={() =>
                      changePage("Applications")
                    }
                  >
                    View All →
                  </button>

                </div>

                <div className="admin-application-list">

                  {applications.map((application) => (
                    <div
                      className="admin-application"
                      key={application.name}
                    >

                      <div className="application-avatar">
                        {application.initials}
                      </div>

                      <div className="application-details">

                        <strong>
                          {application.name}
                        </strong>

                        <span>
                          {application.company} ·{" "}
                          {application.role}
                        </span>

                      </div>

                      <span
                        className={`application-status ${
                          application.status.toLowerCase()
                        }`}
                      >
                        {application.status}
                      </span>

                      <small>
                        {application.time}
                      </small>

                    </div>
                  ))}

                </div>

              </div>

              {/* ACTIVITY */}

              <div className="admin-panel">

                <div className="panel-header">

                  <div>
                    <span className="panel-label">
                      SYSTEM ACTIVITY
                    </span>

                    <h2>
                      Recent Activity
                    </h2>
                  </div>

                  <span className="live-badge">
                    ● Live
                  </span>

                </div>

                <div className="admin-activity-list">

                  {activities.map((activity, index) => (
                    <div
                      className="admin-activity-row"
                      key={index}
                    >

                      <div className="activity-symbol">
                        {activity.icon}
                      </div>

                      <div>

                        <strong>
                          {activity.title}
                        </strong>

                        <p>
                          {activity.message}
                        </p>

                        <span>
                          {activity.time}
                        </span>

                      </div>

                    </div>
                  ))}

                </div>

              </div>

            </section>

            {/* =================================================
                QUICK ACTIONS
            ================================================= */}

            <section className="admin-panel quick-panel">

              <div className="panel-header">

                <div>
                  <span className="panel-label">
                    ADMINISTRATION
                  </span>

                  <h2>
                    Quick Actions
                  </h2>
                </div>

              </div>

              <div className="admin-quick-grid">

                <AdminQuickAction
                  icon="♙"
                  title="Manage Students"
                  description="View and manage student profiles"
                  onClick={() =>
                    changePage("Students")
                  }
                />

                <AdminQuickAction
                  icon="▣"
                  title="Manage Recruiters"
                  description="Review recruiting companies"
                  onClick={() =>
                    changePage("Recruiters")
                  }
                />

                <AdminQuickAction
                  icon="◈"
                  title="Create Placement Drive"
                  description="Publish a new company drive"
                  onClick={() =>
                    changePage("Placement Drives")
                  }
                />

                <AdminQuickAction
                  icon="◫"
                  title="Placement Reports"
                  description="Analyze placement performance"
                  onClick={() =>
                    changePage("Reports & Analytics")
                  }
                />

              </div>

            </section>
          </>

        )}

      </main>

      {/* =====================================================
          CSS
      ===================================================== */}

      <style>{`

        * {
          box-sizing: border-box;
        }

        body {
          margin: 0;
        }

        .admin-dashboard {
          min-height: 100vh;
          display: flex;
          background: #f6f8fc;
          color: #172033;
          font-family:
            Inter,
            -apple-system,
            BlinkMacSystemFont,
            "Segoe UI",
            sans-serif;
        }

        /* SIDEBAR */

        .admin-sidebar {
          width: 260px;
          min-height: 100vh;
          background: #0f172a;
          color: white;
          padding: 24px 16px;
          position: sticky;
          top: 0;
          height: 100vh;
          display: flex;
          flex-direction: column;
          flex-shrink: 0;
        }

        .admin-brand {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 5px 9px 30px;
        }
.student-portal-title {
  font-size: 30px;
  font-weight: 900;
  letter-spacing: -0.8px;

  background: linear-gradient(
    90deg,
    #7dd3fc 0%,
    #38bdf8 45%,
    #1d4ed8 100%
  );

  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;

  display: inline-block;
}
        .admin-brand-logo {
          width: 45px;
          height: 45px;
          border-radius: 14px;
          display: flex;
          justify-content: center;
          align-items: center;
          background:
            linear-gradient(
              135deg,
              #2563eb,
              #4f46e5
            );
          color: white;
          font-size: 15px;
          font-weight: 900;
          box-shadow:
            0 10px 25px
            rgba(37,99,235,.28);
        }

        .admin-brand h2 {
          margin: 0;
          font-size: 20px;
          letter-spacing: -.3px;
        }

        .admin-brand span {
          display: block;
          color: #94a3b8;
          font-size: 10px;
          margin-top: 2px;
        }

        .admin-menu-label {
          color: #64748b;
          padding: 0 13px 10px;
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 1.3px;
        }

        .admin-navigation {
          display: flex;
          flex-direction: column;
          gap: 5px;
        }

        .admin-menu-item {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 12px;
          border: 0;
          background: transparent;
          color: #cbd5e1;
          padding: 12px 13px;
          border-radius: 10px;
          cursor: pointer;
          text-align: left;
          font-size: 13px;
          transition: .2s ease;
        }

        .admin-menu-item:hover {
          background: #1e293b;
          color: white;
          transform: translateX(2px);
        }

        .admin-menu-item.active {
          background:
            linear-gradient(
              90deg,
              #2563eb,
              #3b82f6
            );
          color: white;
          box-shadow:
            0 8px 20px
            rgba(37,99,235,.18);
        }

        .admin-menu-icon {
          width: 22px;
          text-align: center;
          font-size: 15px;
        }

        .admin-menu-text {
          flex: 1;
        }

        .admin-sidebar-footer {
          margin-top: auto;
        }

        .admin-help-card {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 12px;
          border-radius: 13px;
          background: #172033;
          border: 1px solid #27344b;
          margin-bottom: 11px;
        }

        .help-icon {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #25314a;
          font-weight: 800;
        }

        .admin-help-card strong {
          display: block;
          font-size: 11px;
        }

        .admin-help-card span {
          display: block;
          color: #94a3b8;
          margin-top: 3px;
          font-size: 8px;
        }

        .admin-logout {
          width: 100%;
          border: 1px solid #2b3951;
          background: transparent;
          color: #cbd5e1;
          border-radius: 10px;
          padding: 10px;
          font-size: 12px;
          cursor: pointer;
        }

        .admin-logout:hover {
          background: #1e293b;
          color: white;
        }

        /* MAIN */

        .admin-main {
          flex: 1;
          min-width: 0;
          padding: 30px 34px 50px;
        }

        .admin-child-page {
          width: 100%;
          animation: adminPageEnter .2s ease;
        }

        @keyframes adminPageEnter {
          from {
            opacity: 0;
            transform: translateY(5px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .admin-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 20px;
          margin-bottom: 27px;
        }

        .admin-eyebrow {
          color: #94a3b8;
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 1.4px;
        }

        .admin-heading h1 {
          margin: 6px 0 0;
          color: #0f172a;
          font-size: 29px;
          letter-spacing: -.8px;
        }

        .admin-heading p {
          margin: 7px 0 0;
          color: #64748b;
          font-size: 12px;
        }

        .admin-header-actions {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .admin-notification {
          width: 42px;
          height: 42px;
          border: 1px solid #e5e7eb;
          background: white;
          border-radius: 11px;
          cursor: pointer;
          position: relative;
          color: #334155;
          font-size: 17px;
        }

        .notification-indicator {
          position: absolute;
          right: 8px;
          top: 7px;
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #ef4444;
        }

        .admin-user {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 7px 10px 7px 7px;
          border: 1px solid #e5e7eb;
          background: white;
          border-radius: 13px;
        }

        .admin-user-avatar {
          width: 38px;
          height: 38px;
          border-radius: 11px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #dbeafe;
          color: #2563eb;
          font-size: 11px;
          font-weight: 900;
        }

        .admin-user-info strong {
          display: block;
          font-size: 11px;
        }

        .admin-user-info span {
          display: block;
          color: #94a3b8;
          margin-top: 2px;
          font-size: 8px;
        }

        .admin-user-arrow {
          color: #94a3b8;
          font-size: 10px;
        }

        /* KPI */

        .admin-kpi-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 16px;
          margin-bottom: 20px;
        }

        .admin-kpi-card {
          background: white;
          border: 1px solid #e7ecf3;
          border-radius: 17px;
          padding: 19px;
          box-shadow:
            0 7px 25px
            rgba(15,23,42,.035);
          position: relative;
          overflow: hidden;
        }

        .admin-kpi-card::after {
          content: "";
          position: absolute;
          right: -25px;
          bottom: -35px;
          width: 90px;
          height: 90px;
          border-radius: 50%;
          background:
            rgba(37,99,235,.035);
        }

        .admin-kpi-card.blue {
          border-left: 4px solid #2563eb;
        }

        .admin-kpi-card.purple {
          border-left: 4px solid #7c3aed;
        }

        .admin-kpi-card.orange {
          border-left: 4px solid #f59e0b;
        }

        .admin-kpi-card.green {
          border-left: 4px solid #16a34a;
        }

        .admin-kpi-top {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
        }

        .admin-kpi-top > div:first-child > span {
          display: block;
          color: #475569;
          font-size: 10px;
          font-weight: 700;
        }

        .admin-kpi-top small {
          display: block;
          color: #94a3b8;
          font-size: 8px;
          margin-top: 4px;
        }

        .admin-kpi-icon {
          width: 36px;
          height: 36px;
          border-radius: 10px;
          display: flex;
          justify-content: center;
          align-items: center;
          font-size: 15px;
          background: #f8fafc;
        }

        .admin-kpi-card.blue .admin-kpi-icon {
          background: #dbeafe;
          color: #2563eb;
        }

        .admin-kpi-card.purple .admin-kpi-icon {
          background: #ede9fe;
          color: #7c3aed;
        }

        .admin-kpi-card.orange .admin-kpi-icon {
          background: #fef3c7;
          color: #a16207;
        }

        .admin-kpi-card.green .admin-kpi-icon {
          background: #dcfce7;
          color: #15803d;
        }

        .admin-kpi-bottom {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          margin-top: 18px;
        }

        .admin-kpi-bottom strong {
          color: #0f172a;
          font-size: 27px;
          letter-spacing: -.5px;
        }

        .admin-kpi-bottom span {
          color: #16a34a;
          font-size: 8px;
          font-weight: 800;
          margin-bottom: 4px;
        }

        /* PANEL */

        .admin-panel {
          background: white;
          border: 1px solid #e7ecf3;
          border-radius: 18px;
          padding: 22px;
          box-shadow:
            0 7px 25px
            rgba(15,23,42,.03);
          margin-bottom: 20px;
        }

        .panel-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 15px;
          margin-bottom: 19px;
        }

        .panel-label {
          color: #94a3b8;
          font-size: 8px;
          font-weight: 800;
          letter-spacing: 1.2px;
        }

        .panel-header h2 {
          margin: 5px 0 0;
          color: #172033;
          font-size: 17px;
          letter-spacing: -.2px;
        }

        .panel-link {
          border: 0;
          background: transparent;
          color: #2563eb;
          font-size: 9px;
          font-weight: 800;
          cursor: pointer;
          white-space: nowrap;
        }

        /* TOP GRID */

        .admin-top-grid {
          display: grid;
          grid-template-columns: 1.4fr .8fr;
          gap: 20px;
        }

        .admin-top-grid .admin-panel {
          margin-bottom: 20px;
        }

        .year-select {
          padding: 7px 10px;
          border: 1px solid #dbe3ef;
          border-radius: 8px;
          background: white;
          color: #475569;
          font-size: 9px;
        }

        /* CHART */

        .chart-wrapper {
          height: 275px;
          display: flex;
          gap: 13px;
        }

        .chart-y {
          height: 100%;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding-bottom: 24px;
          color: #94a3b8;
          font-size: 7px;
        }

        .chart-main {
          flex: 1;
          position: relative;
        }

        .chart-grid-lines {
          position: absolute;
          inset: 0 0 25px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }

        .chart-grid-lines div {
          height: 1px;
          background: #edf1f5;
        }

        .chart-bars {
          position: relative;
          z-index: 2;
          height: 100%;
          display: flex;
          justify-content: space-around;
          align-items: flex-end;
          padding: 0 15px;
        }

        .chart-column {
          height: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: flex-end;
          gap: 7px;
        }

        .chart-value {
          color: #64748b;
          font-size: 8px;
          font-weight: 700;
        }

        .chart-bar {
          width: 38px;
          min-height: 20px;
          border-radius: 8px 8px 3px 3px;
          background:
            linear-gradient(
              180deg,
              #60a5fa,
              #2563eb
            );
        }

        .chart-column > span {
          color: #64748b;
          font-size: 8px;
        }

        /* STATUS */

        .status-panel {
          min-height: 100%;
        }

        .status-row {
          margin-bottom: 17px;
        }

        .status-row-top {
          display: flex;
          justify-content: space-between;
          margin-bottom: 6px;
        }

        .status-row-top span {
          color: #475569;
          font-size: 9px;
        }

        .status-row-top strong {
          color: #2563eb;
          font-size: 9px;
        }

        .status-track {
          height: 8px;
          background: #edf2f7;
          border-radius: 20px;
          overflow: hidden;
        }

        .status-fill {
          height: 100%;
          border-radius: inherit;
        }

        .status-fill.green {
          background: #16a34a;
        }

        .status-fill.blue {
          background: #2563eb;
        }

        .status-fill.purple {
          background: #7c3aed;
        }

        .status-fill.gray {
          background: #94a3b8;
        }

        .placement-rate {
          border-top: 1px solid #edf1f5;
          padding-top: 15px;
          margin-top: 5px;
        }

        .placement-rate div {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .placement-rate span {
          color: #64748b;
          font-size: 9px;
        }

        .placement-rate strong {
          color: #16a34a;
          font-size: 18px;
        }

        /* DRIVES */

        .admin-drive-table {
          overflow-x: auto;
        }

        .admin-drive-header,
        .admin-drive-row {
          min-width: 780px;
          display: grid;
          grid-template-columns:
            1.3fr
            1.5fr
            .7fr
            .7fr
            1fr
            .75fr;
          gap: 14px;
          align-items: center;
        }

        .admin-drive-header {
          padding: 10px 0;
          border-bottom: 1px solid #edf1f5;
          color: #94a3b8;
          font-size: 8px;
          font-weight: 800;
          text-transform: uppercase;
        }

        .admin-drive-row {
          padding: 14px 0;
          border-bottom: 1px solid #edf1f5;
          color: #475569;
          font-size: 9px;
        }

        .admin-drive-row:last-child {
          border-bottom: 0;
        }

        .drive-company {
          display: flex;
          align-items: center;
          gap: 9px;
        }

        .drive-company-icon {
          width: 35px;
          height: 35px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #eff6ff;
          color: #2563eb;
          font-weight: 800;
        }

        .drive-company strong {
          color: #172033;
          font-size: 10px;
        }

        .drive-badge {
          width: fit-content;
          padding: 5px 8px;
          border-radius: 20px;
          font-size: 7px;
          font-weight: 800;
        }

        .drive-badge.active {
          background: #dcfce7;
          color: #15803d;
        }

        .drive-badge.upcoming {
          background: #dbeafe;
          color: #2563eb;
        }

        /* MIDDLE */

        .admin-middle-grid {
          display: grid;
          grid-template-columns: 1.15fr .85fr;
          gap: 20px;
        }

        .admin-middle-grid .admin-panel {
          margin-bottom: 20px;
        }

        /* APPLICATIONS */

        .admin-application-list {
          display: flex;
          flex-direction: column;
        }

        .admin-application {
          display: grid;
          grid-template-columns: 38px 1fr auto auto;
          gap: 10px;
          align-items: center;
          padding: 13px 0;
          border-top: 1px solid #edf1f5;
        }

        .admin-application:first-child {
          border-top: 0;
        }

        .application-avatar {
          width: 35px;
          height: 35px;
          border-radius: 10px;
          background: #dbeafe;
          color: #2563eb;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 9px;
          font-weight: 800;
        }

        .application-details strong {
          display: block;
          font-size: 10px;
        }

        .application-details span {
          display: block;
          color: #94a3b8;
          margin-top: 3px;
          font-size: 8px;
        }

        .application-status {
          padding: 5px 8px;
          border-radius: 20px;
          font-size: 7px;
          font-weight: 800;
        }

        .application-status.applied {
          background: #f1f5f9;
          color: #64748b;
        }

        .application-status.shortlisted {
          background: #dcfce7;
          color: #15803d;
        }

        .application-status.interview {
          background: #fef3c7;
          color: #a16207;
        }

        .application-status.selected {
          background: #dbeafe;
          color: #2563eb;
        }

        .admin-application small {
          color: #94a3b8;
          font-size: 7px;
        }

        /* ACTIVITY */

        .live-badge {
          padding: 5px 8px;
          border-radius: 20px;
          background: #dcfce7;
          color: #15803d;
          font-size: 7px;
          font-weight: 800;
        }

        .admin-activity-list {
          display: flex;
          flex-direction: column;
        }

        .admin-activity-row {
          display: flex;
          gap: 11px;
          padding: 12px 0;
          border-top: 1px solid #edf1f5;
        }

        .admin-activity-row:first-child {
          border-top: 0;
        }

        .activity-symbol {
          width: 33px;
          height: 33px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #f1f5f9;
          color: #2563eb;
          font-size: 14px;
          flex-shrink: 0;
        }

        .admin-activity-row strong {
          display: block;
          font-size: 9px;
        }

        .admin-activity-row p {
          margin: 3px 0;
          color: #64748b;
          font-size: 8px;
        }

        .admin-activity-row span {
          color: #94a3b8;
          font-size: 7px;
        }

        /* QUICK */

        .quick-panel {
          margin-bottom: 0;
        }

        .admin-quick-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 12px;
        }

        .admin-quick-action {
          border: 1px solid #e8edf4;
          background: #fafcff;
          border-radius: 14px;
          padding: 16px;
          text-align: left;
          cursor: pointer;
          transition: .2s ease;
        }

        .admin-quick-action:hover {
          background: #eff6ff;
          border-color: #bfdbfe;
          transform: translateY(-2px);
        }

        .quick-action-icon {
          width: 37px;
          height: 37px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: white;
          color: #2563eb;
          font-size: 15px;
          margin-bottom: 11px;
        }

        .admin-quick-action strong {
          display: block;
          color: #172033;
          font-size: 10px;
        }

        .admin-quick-action p {
          margin: 4px 0 0;
          color: #94a3b8;
          font-size: 8px;
          line-height: 1.5;
        }

        /* RESPONSIVE */

        @media (max-width: 1200px) {
          .admin-top-grid,
          .admin-middle-grid {
            grid-template-columns: 1fr;
          }

          .admin-kpi-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .admin-quick-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 850px) {
          .admin-sidebar {
            width: 78px;
            padding: 20px 10px;
          }

          .admin-brand h2,
          .admin-brand span,
          .admin-menu-label,
          .admin-menu-text,
          .admin-help-card,
          .admin-logout {
            display: none;
          }

          .admin-brand {
            justify-content: center;
            padding-bottom: 25px;
          }

          .admin-menu-item {
            justify-content: center;
            padding: 13px;
          }

          .admin-main {
            padding: 22px;
          }
        }

        @media (max-width: 600px) {
          .admin-header {
            flex-direction: column;
          }

          .admin-header-actions {
            width: 100%;
          }

          .admin-user {
            margin-left: auto;
          }

          .admin-kpi-grid,
          .admin-quick-grid {
            grid-template-columns: 1fr;
          }

          .admin-application {
            grid-template-columns: 38px 1fr;
          }

          .application-status,
          .admin-application small {
            grid-column: 2;
            width: fit-content;
          }
        }

      `}</style>

    </div>
  );
}

/* =====================================================
   STATUS ROW
===================================================== */

function StatusRow({
  label,
  value,
  total,
  type,
}) {
  const percentage = Math.round((value / total) * 100);

  return (
    <div className="status-row">

      <div className="status-row-top">

        <span>
          {label}
        </span>

        <strong>
          {value} · {percentage}%
        </strong>

      </div>

      <div className="status-track">

        <div
          className={`status-fill ${type}`}
          style={{
            width: `${percentage}%`,
          }}
        />

      </div>

    </div>
  );
}

/* =====================================================
   QUICK ACTION
===================================================== */

function AdminQuickAction({
  icon,
  title,
  description,
  onClick,
}) {
  return (
    <button
      type="button"
      className="admin-quick-action"
      onClick={onClick}
    >

      <div className="quick-action-icon">
        {icon}
      </div>

      <strong>
        {title}
      </strong>

      <p>
        {description}
      </p>

    </button>
  );
}

export default AdminDashboard;