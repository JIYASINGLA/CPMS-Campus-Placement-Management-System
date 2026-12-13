import { useState, useEffect } from "react";

import StudentProfile from "./student/StudentProfile";
import StudentResume from "./student/StudentResume";
import PlacementDrives from "./student/PlacementDrives";
import MyApplications from "./student/MyApplications";
import StudentInterviews from "./student/StudentInterviews";
import StudentSkills from "./student/StudentSkills";
import StudentNotifications from "./student/StudentNotifications";

function StudentDashboard() {
  const [activeMenu, setActiveMenu] = useState("Dashboard");

  // =====================================================
  // LOGGED-IN USER
  // =====================================================

  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("currentUser");

    if (storedUser) {
      try {
        const user = JSON.parse(storedUser);
        setCurrentUser(user);
      } catch (error) {
        console.error("Invalid currentUser data:", error);
      }
    }
  }, []);

  // =====================================================
  // MENU
  // =====================================================

  const menuItems = [
    { name: "Dashboard", icon: "▦" },
    { name: "My Profile", icon: "◉" },
    { name: "My Resume", icon: "▤" },
    { name: "Placement Drives", icon: "▣" },
    { name: "My Applications", icon: "◫" },
    { name: "Interviews", icon: "◷" },
    { name: "My Skills", icon: "◇" },
    { name: "Notifications", icon: "♢" },
  ];

  // =====================================================
  // STATIC DASHBOARD DATA
  // =====================================================

  const drives = [
    {
      company: "Microsoft",
      role: "Software Engineer",
      package: "₹12 LPA",
      location: "Bangalore",
      deadline: "28 Aug 2026",
      status: "Eligible",
      logo: "M",
    },
    {
      company: "Deloitte",
      role: "Business Analyst",
      package: "₹8 LPA",
      location: "Gurugram",
      deadline: "30 Aug 2026",
      status: "Eligible",
      logo: "D",
    },
    {
      company: "Accenture",
      role: "Frontend Developer",
      package: "₹6.5 LPA",
      location: "Pune",
      deadline: "02 Sep 2026",
      status: "Applied",
      logo: "A",
    },
  ];

  const activities = [
    {
      icon: "✓",
      title: "Application shortlisted",
      description: "You have been shortlisted for Deloitte.",
      time: "2 hours ago",
    },
    {
      icon: "◷",
      title: "Interview scheduled",
      description: "Technical interview with Accenture.",
      time: "Yesterday",
    },
    {
      icon: "↑",
      title: "Resume updated",
      description: "Your resume was updated successfully.",
      time: "2 days ago",
    },
    {
      icon: "★",
      title: "New drive available",
      description: "Microsoft opened a new placement drive.",
      time: "3 days ago",
    },
  ];

  const skills = [
    { name: "Python", value: 88 },
    { name: "SQL", value: 82 },
    { name: "React", value: 76 },
    { name: "Java", value: 68 },
    { name: "Communication", value: 74 },
  ];

  const getStatusClass = (status) => {
    if (status === "Eligible") return "status eligible";
    if (status === "Applied") return "status applied";
    return "status";
  };

  // =====================================================
  // PAGE RENDERING
  // =====================================================

  const renderPage = () => {
    switch (activeMenu) {
      case "My Profile":
        return <StudentProfile />;

      case "My Resume":
        return <StudentResume />;

      case "Placement Drives":
        return <PlacementDrives />;

      case "My Applications":
        return <MyApplications />;

      case "Interviews":
        return <StudentInterviews />;

      case "My Skills":
        return <StudentSkills />;

      case "Notifications":
        return <StudentNotifications />;

      case "Dashboard":
      default:
        return (
          <DashboardHome
            setActiveMenu={setActiveMenu}
            drives={drives}
            activities={activities}
            skills={skills}
            getStatusClass={getStatusClass}
            currentUser={currentUser}
          />
        );
    }
  };

  // =====================================================
  // DYNAMIC USER DATA
  // =====================================================

  const studentName = currentUser?.name || "Student";

  const studentInitials = studentName
    .split(" ")
    .filter(Boolean)
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const studentClass =
    currentUser?.className || "B.Tech CSE";

  // =====================================================
  // RETURN
  // =====================================================

  return (
    <div className="student-dashboard">

      {/* =====================================================
          SIDEBAR
      ===================================================== */}

      <aside className="student-sidebar">
        <div className="sidebar-brand">
          <div className="sidebar-logo">CP</div>

          <div>
            <h2>CPMS</h2>
            <span>Student Portal</span>
          </div>
        </div>

        <div className="sidebar-section-title">
          MAIN MENU
        </div>

        <nav className="student-nav">
          {menuItems.map((item) => (
            <button
              key={item.name}
              type="button"
              className={`student-nav-item ${
                activeMenu === item.name ? "active" : ""
              }`}
              onClick={() => setActiveMenu(item.name)}
            >
              <span className="nav-icon">
                {item.icon}
              </span>

              <span>
                {item.name}
              </span>
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="support-card">
            <div className="support-icon">?</div>

            <div>
              <strong>Need Help?</strong>
              <p>Contact Placement Cell</p>
            </div>
          </div>

          <button
            type="button"
            className="logout-btn"
            onClick={() => {
              localStorage.removeItem("currentUser");
              localStorage.removeItem("token");
              window.location.href = "/login";
            }}
          >
            <span>↪</span>
            Logout
          </button>
        </div>
      </aside>

      {/* =====================================================
          MAIN
      ===================================================== */}

      <main className="student-main">

        {/* TOPBAR */}

        <header className="student-topbar">
          <div>
            <h1 className="student-portal-title">
  Student Portal
</h1>

          
          </div>

          <div className="topbar-actions">

            <button
              type="button"
              className="notification-btn"
              onClick={() =>
                setActiveMenu("Notifications")
              }
            >
              ♢
              <span className="notification-dot"></span>
            </button>

            <button
              type="button"
              className="student-profile-mini profile-click"
              onClick={() =>
                setActiveMenu("My Profile")
              }
            >
              <div className="profile-avatar">
                {studentInitials || "ST"}
              </div>

              <div className="profile-mini-text">
                <strong>{studentName}</strong>
                <span>{studentClass}</span>
              </div>

              <span className="profile-arrow">
                ▾
              </span>
            </button>

          </div>
        </header>

        {/* CURRENT PAGE */}

        {renderPage()}

      </main>

      {/* =====================================================
          CSS
      ===================================================== */}

      <style>{`
        * {
          box-sizing: border-box;
        }

        .student-dashboard {
          min-height: 100vh;
          display: flex;
          background: #f6f8fc;
          color: #172033;
          font-family: Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        }

        /* ================= SIDEBAR ================= */

        .student-sidebar {
          width: 260px;
          min-height: 100vh;
          background: #0f172a;
          color: white;
          padding: 24px 16px;
          display: flex;
          flex-direction: column;
          position: sticky;
          top: 0;
          height: 100vh;
          flex-shrink: 0;
        }

        .sidebar-brand {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 6px 10px 30px;
        }

        .sidebar-logo {
          width: 44px;
          height: 44px;
          border-radius: 13px;
          background: linear-gradient(135deg, #2563eb, #4f46e5);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 16px;
          font-weight: 800;
          box-shadow: 0 10px 25px rgba(37, 99, 235, 0.3);
        }

        .sidebar-brand h2 {
          margin: 0;
          font-size: 20px;
          letter-spacing: -0.4px;
        }

        .sidebar-brand span {
          display: block;
          color: #94a3b8;
          font-size: 11px;
          margin-top: 2px;
        }

        .sidebar-section-title {
          color: #64748b;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 1.4px;
          padding: 0 13px 10px;
        }

        .student-nav {
          display: flex;
          flex-direction: column;
          gap: 5px;
        }

        .student-nav-item {
          border: 0;
          background: transparent;
          color: #cbd5e1;
          width: 100%;
          text-align: left;
          display: flex;
          align-items: center;
          gap: 13px;
          padding: 13px 14px;
          border-radius: 11px;
          cursor: pointer;
          font-size: 14px;
          transition: 0.2s ease;
        }

        .student-nav-item:hover {
          background: #1e293b;
          color: white;
          transform: translateX(2px);
        }

        .student-nav-item.active {
          background: linear-gradient(90deg, #2563eb, #3b82f6);
          color: white;
          box-shadow: 0 8px 20px rgba(37, 99, 235, 0.18);
        }

        .nav-icon {
          width: 20px;
          font-size: 16px;
          text-align: center;
        }

        .sidebar-bottom {
          margin-top: auto;
        }

        .support-card {
          display: flex;
          gap: 10px;
          align-items: center;
          padding: 13px;
          border-radius: 13px;
          background: #172033;
          border: 1px solid #243047;
          margin-bottom: 12px;
        }

        .support-icon {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #25314a;
          font-weight: 700;
        }

        .support-card strong {
          font-size: 12px;
        }

        .support-card p {
          margin: 3px 0 0;
          color: #94a3b8;
          font-size: 10px;
        }

        .logout-btn {
          width: 100%;
          border: 1px solid #29364e;
          background: transparent;
          color: #cbd5e1;
          padding: 11px;
          border-radius: 10px;
          cursor: pointer;
          font-size: 13px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          transition: 0.2s ease;
        }

        .logout-btn:hover {
          background: #1e293b;
          color: white;
        }

        /* ================= MAIN ================= */

        .student-main {
          flex: 1;
          min-width: 0;
          padding: 30px 34px 50px;
          overflow-x: hidden;
        }

        .student-topbar {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 20px;
          margin-bottom: 27px;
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
        .page-label {
          margin: 0 0 6px;
          color: #64748b;
          font-size: 12px;
          font-weight: 600;
        }

        .student-topbar h1 {
          margin: 0;
          font-size: 28px;
          letter-spacing: -0.8px;
        }

        .topbar-subtitle {
          margin: 8px 0 0;
          color: #64748b;
          font-size: 13px;
        }

        .topbar-actions {
          display: flex;
          align-items: center;
          gap: 14px;
        }

        .notification-btn {
          width: 42px;
          height: 42px;
          border-radius: 12px;
          border: 1px solid #e5e7eb;
          background: white;
          cursor: pointer;
          font-size: 18px;
          position: relative;
          color: #334155;
        }

        .notification-btn:hover {
          background: #f8fafc;
        }

        .notification-dot {
          position: absolute;
          right: 9px;
          top: 8px;
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #ef4444;
        }

        .student-profile-mini {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 7px 10px 7px 7px;
          background: white;
          border: 1px solid #e5e7eb;
          border-radius: 13px;
        }

        .profile-click {
          cursor: pointer;
          text-align: left;
        }

        .profile-click:hover {
          background: #f8fafc;
        }

        .profile-avatar {
          width: 37px;
          height: 37px;
          border-radius: 11px;
          background: #dbeafe;
          color: #2563eb;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 12px;
          font-weight: 800;
        }

        .profile-mini-text strong {
          display: block;
          font-size: 12px;
        }

        .profile-mini-text span {
          display: block;
          font-size: 10px;
          color: #64748b;
          margin-top: 2px;
        }

        .profile-arrow {
          color: #94a3b8;
          font-size: 12px;
          margin-left: 4px;
        }

        /* ================= DASHBOARD ================= */

        .hero-grid {
          display: grid;
          grid-template-columns: 1.5fr 1fr;
          gap: 20px;
          margin-bottom: 20px;
        }

        .profile-card,
        .readiness-card,
        .student-stat-card,
        .dashboard-panel {
          background: white;
          border: 1px solid #e8edf5;
          box-shadow: 0 8px 30px rgba(15, 23, 42, 0.04);
        }

        .profile-card {
          border-radius: 18px;
          padding: 24px;
        }

        .profile-card-top {
          display: flex;
          align-items: center;
          gap: 17px;
        }

        .large-avatar {
          width: 66px;
          height: 66px;
          border-radius: 17px;
          background: linear-gradient(135deg, #dbeafe, #e0e7ff);
          color: #1d4ed8;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 20px;
          font-weight: 800;
          flex-shrink: 0;
        }

        .profile-main-info {
          flex: 1;
        }

        .profile-main-info h2 {
          margin: 0;
          font-size: 20px;
        }

        .profile-main-info p {
          margin: 5px 0 10px;
          color: #64748b;
          font-size: 12px;
        }

        .profile-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 7px;
        }

        .profile-tags span {
          padding: 5px 9px;
          border-radius: 20px;
          background: #f1f5f9;
          color: #475569;
          font-size: 10px;
          font-weight: 600;
        }

        .edit-profile-btn {
          border: 1px solid #dbe3ef;
          background: white;
          color: #2563eb;
          font-weight: 600;
          font-size: 11px;
          padding: 9px 12px;
          border-radius: 9px;
          cursor: pointer;
        }

        .edit-profile-btn:hover {
          background: #eff6ff;
        }

        .profile-divider {
          height: 1px;
          background: #edf1f6;
          margin: 21px 0;
        }

        .profile-meta {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 16px;
        }

        .profile-meta span {
          display: block;
          color: #94a3b8;
          font-size: 10px;
          margin-bottom: 5px;
        }

        .profile-meta strong {
          font-size: 11px;
        }

        .placement-ready {
          color: #16a34a;
        }

        /* ================= READINESS ================= */

        .readiness-card {
          border-radius: 18px;
          padding: 24px;
          background: linear-gradient(135deg, #0f172a, #172554);
          color: white;
          border: 0;
        }

        .card-heading-row {
          display: flex;
          justify-content: space-between;
          gap: 20px;
        }

        .card-label {
          color: #93c5fd;
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 1.4px;
          margin: 0 0 7px;
        }

        .card-heading-row h2 {
          margin: 0;
          font-size: 18px;
        }

        .readiness-icon {
          width: 39px;
          height: 39px;
          border-radius: 11px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(255,255,255,0.1);
        }

        .readiness-content {
          display: flex;
          gap: 18px;
          align-items: center;
          margin-top: 15px;
        }

        .readiness-ring {
          width: 105px;
          height: 105px;
          position: relative;
          flex-shrink: 0;
        }

        .readiness-svg {
          width: 100%;
          height: 100%;
          transform: rotate(-90deg);
        }

        .ring-bg {
          fill: none;
          stroke: rgba(255,255,255,0.12);
          stroke-width: 9;
        }

        .ring-progress {
          fill: none;
          stroke: #60a5fa;
          stroke-width: 9;
          stroke-linecap: round;
        }

        .ring-value {
          position: absolute;
          inset: 0;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
        }

        .ring-value strong {
          font-size: 20px;
        }

        .ring-value span {
          font-size: 9px;
          color: #bfdbfe;
        }

        .readiness-text p {
          margin: 0 0 12px;
          color: #cbd5e1;
          font-size: 11px;
          line-height: 1.6;
        }

        .improve-btn {
          border: 0;
          background: white;
          color: #1d4ed8;
          padding: 8px 11px;
          border-radius: 8px;
          font-weight: 700;
          font-size: 10px;
          cursor: pointer;
        }

        /* ================= STATS ================= */

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 18px;
          margin-bottom: 20px;
        }

        .student-stat-card {
          padding: 19px;
          border-radius: 16px;
        }

        .student-stat-card.blue {
          border-left: 4px solid #2563eb;
        }

        .student-stat-card.purple {
          border-left: 4px solid #7c3aed;
        }

        .student-stat-card.orange {
          border-left: 4px solid #f59e0b;
        }

        .student-stat-card.green {
          border-left: 4px solid #16a34a;
        }

        .stat-card-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          color: #64748b;
          font-size: 11px;
        }

        .stat-icon {
          width: 31px;
          height: 31px;
          border-radius: 9px;
          background: #f8fafc;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
        }

        .student-stat-card h2 {
          margin: 10px 0 5px;
          font-size: 28px;
        }

        .student-stat-card p {
          margin: 0;
          color: #94a3b8;
          font-size: 10px;
        }

        .student-stat-card p strong {
          color: #475569;
        }

        /* ================= PANELS ================= */

        .dashboard-main-grid {
          display: grid;
          grid-template-columns: 1.45fr 0.8fr;
          gap: 20px;
          margin-bottom: 20px;
        }

        .dashboard-panel {
          border-radius: 18px;
          padding: 22px;
        }

        .panel-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 15px;
          margin-bottom: 18px;
        }

        .panel-eyebrow {
          color: #94a3b8;
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 1.25px;
        }

        .panel-header h2 {
          margin: 4px 0 0;
          font-size: 17px;
          letter-spacing: -0.2px;
        }

        .view-all-btn {
          border: 0;
          background: transparent;
          color: #2563eb;
          font-size: 10px;
          font-weight: 700;
          cursor: pointer;
          white-space: nowrap;
          padding-top: 4px;
        }

        .live-indicator {
          color: #16a34a;
          font-size: 10px;
          font-weight: 700;
        }

        /* ================= DRIVES ================= */

        .drive-list {
          display: flex;
          flex-direction: column;
        }

        .drive-row {
          display: grid;
          grid-template-columns: 40px 1.15fr 1fr 1fr auto;
          gap: 12px;
          align-items: center;
          padding: 15px 0;
          border-top: 1px solid #eef2f7;
        }

        .drive-row:first-child {
          border-top: 0;
        }

        .company-logo,
        .mini-company-logo {
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 800;
        }

        .company-logo {
          width: 39px;
          height: 39px;
          border-radius: 11px;
          background: #eff6ff;
          color: #2563eb;
        }

        .drive-company h3 {
          margin: 0;
          font-size: 12px;
        }

        .drive-company p {
          margin: 4px 0 0;
          color: #64748b;
          font-size: 10px;
        }

        .drive-info {
          display: flex;
          flex-direction: column;
          gap: 5px;
          color: #475569;
          font-size: 10px;
        }

        .drive-deadline small {
          display: block;
          color: #94a3b8;
          font-size: 8px;
          margin-bottom: 3px;
        }

        .drive-deadline strong {
          font-size: 10px;
        }

        .drive-action {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 7px;
        }

        .status {
          padding: 4px 8px;
          border-radius: 20px;
          font-size: 8px;
          font-weight: 800;
          background: #f1f5f9;
          color: #475569;
        }

        .status.eligible {
          background: #dcfce7;
          color: #15803d;
        }

        .status.applied {
          background: #dbeafe;
          color: #2563eb;
        }

        .apply-btn {
          border: 0;
          background: #eff6ff;
          color: #2563eb;
          font-weight: 700;
          border-radius: 8px;
          padding: 7px 10px;
          font-size: 9px;
          cursor: pointer;
        }

        /* ================= ACTIVITY ================= */

        .activity-list {
          display: flex;
          flex-direction: column;
        }

        .activity-item {
          display: flex;
          gap: 12px;
          padding: 13px 0;
          border-top: 1px solid #eef2f7;
        }

        .activity-item:first-child {
          border-top: 0;
        }

        .activity-icon {
          width: 31px;
          height: 31px;
          border-radius: 10px;
          background: #f1f5f9;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #2563eb;
          font-size: 12px;
          flex-shrink: 0;
        }

        .activity-content strong {
          font-size: 11px;
        }

        .activity-content p {
          margin: 4px 0;
          color: #64748b;
          font-size: 9px;
          line-height: 1.5;
        }

        .activity-content span {
          color: #94a3b8;
          font-size: 8px;
        }

        /* ================= BOTTOM ================= */

        .bottom-grid {
          display: grid;
          grid-template-columns: 1.25fr 0.85fr;
          gap: 20px;
          margin-bottom: 20px;
        }

        .application-timeline {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-top: 30px;
        }

        .timeline-step {
          display: flex;
          align-items: center;
          gap: 9px;
          min-width: 0;
        }

        .timeline-dot {
          width: 30px;
          height: 30px;
          border-radius: 50%;
          border: 2px solid #dbe2ea;
          background: white;
          color: #94a3b8;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 10px;
          font-weight: 800;
          flex-shrink: 0;
        }

        .timeline-step.completed .timeline-dot {
          background: #dcfce7;
          border-color: #bbf7d0;
          color: #15803d;
        }

        .timeline-step.current .timeline-dot {
          background: #dbeafe;
          border-color: #93c5fd;
          color: #2563eb;
        }

        .timeline-step strong {
          display: block;
          font-size: 10px;
        }

        .timeline-step span {
          display: block;
          color: #94a3b8;
          font-size: 8px;
          margin-top: 3px;
        }

        .timeline-line {
          flex: 1;
          height: 2px;
          background: #e5e7eb;
          margin: 0 7px;
        }

        .active-line {
          background: #93c5fd;
        }

        /* ================= SKILLS ================= */

        .skill-list {
          display: flex;
          flex-direction: column;
          gap: 15px;
        }

        .skill-top {
          display: flex;
          justify-content: space-between;
          margin-bottom: 6px;
          font-size: 10px;
        }

        .skill-top strong {
          color: #2563eb;
        }

        .skill-bar {
          height: 7px;
          background: #eef2f7;
          border-radius: 20px;
          overflow: hidden;
        }

        .skill-progress {
          height: 100%;
          background: linear-gradient(90deg, #2563eb, #60a5fa);
          border-radius: 20px;
        }

        /* ================= RECOMMENDATIONS ================= */

        .recommendations-panel {
          margin-bottom: 20px;
        }

        .ai-badge {
          padding: 6px 9px;
          border-radius: 20px;
          background: #eef2ff;
          color: #4f46e5;
          font-size: 9px;
          font-weight: 800;
        }

        .recommendation-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 14px;
        }

        .recommendation-card {
          border: 1px solid #e8edf5;
          border-radius: 14px;
          padding: 15px;
          background: #fbfcfe;
        }

        .recommendation-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .mini-company-logo {
          width: 34px;
          height: 34px;
          border-radius: 10px;
          background: white;
          color: #2563eb;
          border: 1px solid #e5e7eb;
        }

        .match-score {
          background: #dcfce7;
          color: #15803d;
          padding: 5px 8px;
          border-radius: 20px;
          font-size: 8px;
          font-weight: 800;
        }

        .recommendation-card h3 {
          margin: 14px 0 3px;
          font-size: 13px;
        }

        .recommendation-card p {
          margin: 0;
          color: #64748b;
          font-size: 10px;
        }

        .recommendation-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 5px;
          margin: 12px 0;
        }

        .recommendation-tags span {
          padding: 5px 7px;
          border-radius: 6px;
          background: #f1f5f9;
          color: #475569;
          font-size: 8px;
          font-weight: 600;
        }

        .recommendation-btn {
          width: 100%;
          border: 1px solid #dbe3ef;
          background: white;
          color: #2563eb;
          padding: 8px;
          border-radius: 8px;
          font-size: 9px;
          font-weight: 700;
          cursor: pointer;
        }

        /* ================= RESPONSIVE ================= */

        @media (max-width: 1250px) {
          .hero-grid,
          .dashboard-main-grid,
          .bottom-grid {
            grid-template-columns: 1fr;
          }

          .stats-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .recommendation-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .drive-row {
            grid-template-columns: 40px 1fr 1fr;
          }

          .drive-info,
          .drive-deadline,
          .drive-action {
            grid-column: span 1;
          }
        }

        @media (max-width: 900px) {
          .student-sidebar {
            width: 78px;
            padding: 20px 10px;
          }

          .sidebar-brand h2,
          .sidebar-brand span,
          .sidebar-section-title,
          .student-nav-item span:not(.nav-icon),
          .support-card,
          .logout-btn {
            display: none;
          }

          .sidebar-brand {
            justify-content: center;
            padding-bottom: 25px;
          }

          .student-nav-item {
            justify-content: center;
            padding: 13px;
          }

          .student-main {
            padding: 22px;
          }

          .profile-meta {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 650px) {
          .student-topbar {
            flex-direction: column;
          }

          .topbar-actions {
            width: 100%;
          }

          .student-profile-mini {
            margin-left: auto;
          }

          .stats-grid {
            grid-template-columns: 1fr;
          }

          .recommendation-grid {
            grid-template-columns: 1fr;
          }

          .profile-card-top {
            flex-wrap: wrap;
          }

          .edit-profile-btn {
            width: 100%;
          }

          .drive-row {
            grid-template-columns: 40px 1fr;
          }

          .drive-info,
          .drive-deadline,
          .drive-action {
            grid-column: 2;
          }

          .drive-action {
            align-items: flex-start;
            flex-direction: row;
          }

          .application-timeline {
            overflow-x: auto;
            justify-content: flex-start;
            min-width: 580px;
          }

          .bottom-grid {
            overflow: hidden;
          }
        }
      `}</style>
    </div>
  );
}

/* =========================================================
   DASHBOARD HOME
========================================================= */

function DashboardHome({
  setActiveMenu,
  drives,
  activities,
  skills,
  getStatusClass,
  currentUser,
}) {
  // =====================================================
  // DYNAMIC USER DATA
  // =====================================================

  const studentName = currentUser?.name || "Student";

  const studentInitials = studentName
    .split(" ")
    .filter(Boolean)
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const studentClass =
    currentUser?.className ||
    "B.Tech Computer Science & Engineering";

  const studentSemester =
    currentUser?.semester
      ? `${currentUser.semester}th Semester`
      : "Semester";

  const studentCgpa =
    currentUser?.cgpa !== undefined &&
    currentUser?.cgpa !== null
      ? currentUser.cgpa
      : "--";

  const studentEmail =
    currentUser?.email || "--";

  const studentCode =
    currentUser?.studentCode || "--";

  return (
    <>
      {/* ================= PROFILE / READINESS ================= */}

      <section className="hero-grid">

        <div className="profile-card">

          <div className="profile-card-top">

            <div className="large-avatar">
              {studentInitials || "ST"}
            </div>

            <div className="profile-main-info">

              <h2>{studentName}</h2>

              <p>
                {studentClass}
              </p>

              <div className="profile-tags">
                <span>
                  {studentSemester}
                </span>

                <span>
                  CGPA {studentCgpa}
                </span>

                <span>
                  MM(DU)
                </span>
              </div>

            </div>

            <button
              type="button"
              className="edit-profile-btn"
              onClick={() =>
                setActiveMenu("My Profile")
              }
            >
              Edit Profile
            </button>

          </div>

          <div className="profile-divider"></div>

          <div className="profile-meta">

            <div>
              <span>Email</span>
              <strong>
                {studentEmail}
              </strong>
            </div>

            <div>
              <span>Student ID</span>
              <strong>
                {studentCode}
              </strong>
            </div>

            <div>
              <span>Placement Status</span>
              <strong className="placement-ready">
                Placement Ready
              </strong>
            </div>

          </div>

        </div>

        {/* READINESS */}

        <div className="readiness-card">

          <div className="card-heading-row">

            <div>
              <p className="card-label">
                PLACEMENT READINESS
              </p>

              <h2>
                You're almost there!
              </h2>
            </div>

            <span className="readiness-icon">
              🎯
            </span>

          </div>

          <div className="readiness-content">

            <div className="readiness-ring">

              <svg
                viewBox="0 0 120 120"
                className="readiness-svg"
              >
                <circle
                  cx="60"
                  cy="60"
                  r="48"
                  className="ring-bg"
                />

                <circle
                  cx="60"
                  cy="60"
                  r="48"
                  className="ring-progress"
                  strokeDasharray="301.59"
                  strokeDashoffset="66.35"
                />
              </svg>

              <div className="ring-value">
                <strong>78%</strong>
                <span>Ready</span>
              </div>

            </div>

            <div className="readiness-text">

              <p>
                Your profile is strong, but improving
                communication and aptitude can increase
                your placement chances.
              </p>

              <button
                type="button"
                className="improve-btn"
                onClick={() =>
                  setActiveMenu("My Skills")
                }
              >
                Improve Readiness →
              </button>

            </div>

          </div>

        </div>

      </section>

      {/* ================= STAT CARDS ================= */}

      <section className="stats-grid">

        <div className="student-stat-card blue">

          <div className="stat-card-top">
            <span>Upcoming Drives</span>

            <div className="stat-icon">
              ▣
            </div>
          </div>

          <h2>03</h2>

          <p>
            <strong>2</strong> applications closing soon
          </p>

        </div>

        <div className="student-stat-card purple">

          <div className="stat-card-top">
            <span>Applications</span>

            <div className="stat-icon">
              ◫
            </div>
          </div>

          <h2>07</h2>

          <p>
            <strong>2</strong> applications shortlisted
          </p>

        </div>

        <div className="student-stat-card orange">

          <div className="stat-card-top">
            <span>Interviews</span>

            <div className="stat-icon">
              ◷
            </div>
          </div>

          <h2>02</h2>

          <p>
            <strong>1</strong> scheduled this week
          </p>

        </div>

        <div className="student-stat-card green">

          <div className="stat-card-top">
            <span>Selected</span>

            <div className="stat-icon">
              ✓
            </div>
          </div>

          <h2>01</h2>

          <p>
            Congratulations on your selection!
          </p>

        </div>

      </section>

      {/* ================= MAIN GRID ================= */}

      <section className="dashboard-main-grid">

        {/* DRIVES */}

        <div className="dashboard-panel drives-panel">

          <div className="panel-header">

            <div>

              <span className="panel-eyebrow">
                OPPORTUNITIES
              </span>

              <h2>
                Upcoming Placement Drives
              </h2>

            </div>

            <button
              type="button"
              className="view-all-btn"
              onClick={() =>
                setActiveMenu("Placement Drives")
              }
            >
              View All →
            </button>

          </div>

          <div className="drive-list">

            {drives.map((drive) => (

              <div
                className="drive-row"
                key={drive.company}
              >

                <div className="company-logo">
                  {drive.logo}
                </div>

                <div className="drive-company">

                  <h3>{drive.company}</h3>

                  <p>
                    {drive.role}
                  </p>

                </div>

                <div className="drive-info">

                  <span>
                    💰 {drive.package}
                  </span>

                  <span>
                    ◉ {drive.location}
                  </span>

                </div>

                <div className="drive-deadline">

                  <small>
                    Application Deadline
                  </small>

                  <strong>
                    {drive.deadline}
                  </strong>

                </div>

                <div className="drive-action">

                  <span
                    className={getStatusClass(
                      drive.status
                    )}
                  >
                    {drive.status}
                  </span>

                  <button
                    type="button"
                    className="apply-btn"
                    onClick={() =>
                      setActiveMenu("Placement Drives")
                    }
                  >
                    {drive.status === "Applied"
                      ? "View"
                      : "Apply"}
                  </button>

                </div>

              </div>

            ))}

          </div>

        </div>

        {/* RECENT ACTIVITY */}

        <div className="dashboard-panel activity-panel">

          <div className="panel-header">

            <div>

              <span className="panel-eyebrow">
                ACTIVITY
              </span>

              <h2>
                Recent Activity
              </h2>

            </div>

            <span className="live-indicator">
              ● Live
            </span>

          </div>

          <div className="activity-list">

            {activities.map((activity, index) => (

              <div
                className="activity-item"
                key={index}
              >

                <div className="activity-icon">
                  {activity.icon}
                </div>

                <div className="activity-content">

                  <strong>
                    {activity.title}
                  </strong>

                  <p>
                    {activity.description}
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

      {/* ================= BOTTOM GRID ================= */}

      <section className="bottom-grid">

        {/* APPLICATION PROGRESS */}

        <div className="dashboard-panel">

          <div className="panel-header">

            <div>

              <span className="panel-eyebrow">
                TRACKING
              </span>

              <h2>
                Application Progress
              </h2>

            </div>

            <button
              type="button"
              className="view-all-btn"
              onClick={() =>
                setActiveMenu("My Applications")
              }
            >
              View Applications →
            </button>

          </div>

          <div className="application-timeline">

            <div className="timeline-step completed">

              <div className="timeline-dot">
                ✓
              </div>

              <div>
                <strong>Applied</strong>

                <span>
                  7 Applications
                </span>
              </div>

            </div>

            <div className="timeline-line"></div>

            <div className="timeline-step completed">

              <div className="timeline-dot">
                ✓
              </div>

              <div>
                <strong>Shortlisted</strong>

                <span>
                  2 Applications
                </span>
              </div>

            </div>

            <div className="timeline-line active-line"></div>

            <div className="timeline-step current">

              <div className="timeline-dot">
                2
              </div>

              <div>
                <strong>Interview</strong>

                <span>
                  2 Scheduled
                </span>
              </div>

            </div>

            <div className="timeline-line"></div>

            <div className="timeline-step">

              <div className="timeline-dot">
                4
              </div>

              <div>
                <strong>Selected</strong>

                <span>
                  1 Selected
                </span>
              </div>

            </div>

          </div>

        </div>

        {/* SKILLS */}

        <div className="dashboard-panel skills-panel">

          <div className="panel-header">

            <div>

              <span className="panel-eyebrow">
                PROFILE
              </span>

              <h2>
                My Skills
              </h2>

            </div>

            <button
              type="button"
              className="view-all-btn"
              onClick={() =>
                setActiveMenu("My Skills")
              }
            >
              Manage →
            </button>

          </div>

          <div className="skill-list">

            {skills.map((skill) => (

              <div
                className="skill-item"
                key={skill.name}
              >

                <div className="skill-top">

                  <span>
                    {skill.name}
                  </span>

                  <strong>
                    {skill.value}%
                  </strong>

                </div>

                <div className="skill-bar">

                  <div
                    className="skill-progress"
                    style={{
                      width: `${skill.value}%`,
                    }}
                  />

                </div>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* ================= RECOMMENDATIONS ================= */}

      <section className="dashboard-panel recommendations-panel">

        <div className="panel-header">

          <div>

            <span className="panel-eyebrow">
              SMART MATCH
            </span>

            <h2>
              Recommended For You
            </h2>

          </div>

          <div className="ai-badge">
            ✦ CPMS Insights
          </div>

        </div>

        <div className="recommendation-grid">

          <RecommendationCard
            logo="T"
            company="TCS"
            role="Graduate Engineer Trainee"
            match="92%"
            skills={["Python", "SQL", "Java"]}
            setActiveMenu={setActiveMenu}
          />

          <RecommendationCard
            logo="I"
            company="Infosys"
            role="Systems Engineer"
            match="86%"
            skills={["Java", "SQL", "AWS"]}
            setActiveMenu={setActiveMenu}
          />

          <RecommendationCard
            logo="C"
            company="Cognizant"
            role="Programmer Analyst"
            match="81%"
            skills={["React", "JavaScript", "SQL"]}
            setActiveMenu={setActiveMenu}
          />

        </div>

      </section>
    </>
  );
}

/* =========================================================
   RECOMMENDATION CARD
========================================================= */

function RecommendationCard({
  logo,
  company,
  role,
  match,
  skills,
  setActiveMenu,
}) {
  return (
    <div className="recommendation-card">

      <div className="recommendation-top">

        <div className="mini-company-logo">
          {logo}
        </div>

        <span className="match-score">
          {match} Match
        </span>

      </div>

      <h3>
        {company}
      </h3>

      <p>
        {role}
      </p>

      <div className="recommendation-tags">

        {skills.map((skill) => (

          <span key={skill}>
            {skill}
          </span>

        ))}

      </div>

      <button
        type="button"
        className="recommendation-btn"
        onClick={() =>
          setActiveMenu("Placement Drives")
        }
      >
        View Opportunity
      </button>

    </div>
  );
}

/* =========================================================
   PAGE SUBTITLE
========================================================= */

function getPageSubtitle(page) {
  const subtitles = {
    "My Profile":
      "Manage your personal and academic information.",

    "My Resume":
      "Manage and update your latest resume.",

    "Placement Drives":
      "Explore companies and available placement opportunities.",

    "My Applications":
      "Track all your placement applications.",

    Interviews:
      "Manage your upcoming and completed interviews.",

    "My Skills":
      "Track your skills and improve your placement readiness.",

    Notifications:
      "Stay updated with your placement activities.",
  };

  return (
    subtitles[page] ||
    "Manage your placement activities."
  );
}

export default StudentDashboard;