import { useMemo, useState } from "react";

function AdminInterviews({
  activeMenu,
  setActiveMenu,
}) {
  const [filter, setFilter] = useState("All");
  const [selectedInterview, setSelectedInterview] =
    useState(null);
  const [showSchedule, setShowSchedule] =
    useState(false);

  const [interviews, setInterviews] = useState([
    {
      id: 1,
      student: "Jiya Singla",
      studentId: "22CSE101",
      initials: "JS",
      company: "Deloitte",
      role: "Business Analyst",
      round: "Technical Round",
      date: "28 Aug 2026",
      time: "11:00 AM",
      mode: "Online",
      status: "Scheduled",
      interviewer: "Deloitte Technical Panel",
      duration: "45 Minutes",
      meetingLink: "https://meet.example.com/deloitte",
    },
    {
      id: 2,
      student: "Ananya Gupta",
      studentId: "22ECE204",
      initials: "AG",
      company: "Accenture",
      role: "Frontend Developer",
      round: "HR Round",
      date: "30 Aug 2026",
      time: "02:00 PM",
      mode: "Online",
      status: "Scheduled",
      interviewer: "Accenture HR Team",
      duration: "30 Minutes",
      meetingLink: "https://meet.example.com/accenture",
    },
    {
      id: 3,
      student: "Rahul Sharma",
      studentId: "22CSE115",
      initials: "RS",
      company: "Microsoft",
      role: "Software Engineer",
      round: "Technical Round",
      date: "26 Aug 2026",
      time: "11:00 AM",
      mode: "Online",
      status: "Scheduled",
      interviewer: "Microsoft Engineering Panel",
      duration: "60 Minutes",
      meetingLink: "https://meet.example.com/microsoft",
    },
    {
      id: 4,
      student: "Arjun Kumar",
      studentId: "22IT144",
      initials: "AK",
      company: "TCS",
      role: "Graduate Engineer",
      round: "Technical Round",
      date: "22 Aug 2026",
      time: "10:00 AM",
      mode: "Offline",
      status: "Completed",
      interviewer: "TCS Technical Panel",
      duration: "45 Minutes",
      meetingLink: "",
    },
  ]);

  const [scheduleForm, setScheduleForm] = useState({
    student: "",
    studentId: "",
    company: "",
    role: "",
    round: "Technical Round",
    date: "",
    time: "",
    mode: "Online",
  });

  /* =====================================================
     FILTER
  ===================================================== */

  const filteredInterviews = useMemo(() => {
    if (filter === "All") {
      return interviews;
    }

    return interviews.filter(
      (item) => item.status === filter
    );
  }, [interviews, filter]);

  /* =====================================================
     STATS
  ===================================================== */

  const upcomingCount = interviews.filter(
    (item) => item.status === "Scheduled"
  ).length;

  const todayCount = interviews.filter(
    (item) => item.date === "22 Aug 2026"
  ).length;

  const onlineCount = interviews.filter(
    (item) => item.mode === "Online"
  ).length;

  const completedCount = interviews.filter(
    (item) => item.status === "Completed"
  ).length;

  /* =====================================================
     CLOSE MODALS
  ===================================================== */

  const closeDetails = () => {
    setSelectedInterview(null);
  };

  const closeSchedule = () => {
    setShowSchedule(false);

    setScheduleForm({
      student: "",
      studentId: "",
      company: "",
      role: "",
      round: "Technical Round",
      date: "",
      time: "",
      mode: "Online",
    });
  };

  /* =====================================================
     SCHEDULE INTERVIEW
  ===================================================== */

  const handleScheduleInterview = (e) => {
    e.preventDefault();

    if (
      !scheduleForm.student.trim() ||
      !scheduleForm.company.trim() ||
      !scheduleForm.role.trim() ||
      !scheduleForm.date ||
      !scheduleForm.time
    ) {
      alert("Please fill all required fields.");
      return;
    }

    const newInterview = {
      id: Date.now(),
      student: scheduleForm.student.trim(),
      studentId:
        scheduleForm.studentId.trim() || "Not Provided",
      initials: scheduleForm.student
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((word) =>
          word.charAt(0).toUpperCase()
        )
        .join(""),
      company: scheduleForm.company.trim(),
      role: scheduleForm.role.trim(),
      round: scheduleForm.round,
      date: scheduleForm.date,
      time: scheduleForm.time,
      mode: scheduleForm.mode,
      status: "Scheduled",
      interviewer:
        `${scheduleForm.company.trim()} Interview Panel`,
      duration: "45 Minutes",
      meetingLink:
        scheduleForm.mode === "Online"
          ? "https://meet.example.com/new-interview"
          : "",
    };

    setInterviews((prev) => [
      newInterview,
      ...prev,
    ]);

    alert(
      `Interview scheduled successfully for ${newInterview.student}.`
    );

    closeSchedule();
  };

  /* =====================================================
     JOIN INTERVIEW
  ===================================================== */

  const handleJoinInterview = (interview) => {
    if (!interview.meetingLink) {
      alert(
        "This is an offline interview. No meeting link is available."
      );
      return;
    }

    window.open(
      interview.meetingLink,
      "_blank",
      "noopener,noreferrer"
    );
  };

  /* =====================================================
     MARK COMPLETED
  ===================================================== */

  const markCompleted = (id) => {
    setInterviews((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              status: "Completed",
            }
          : item
      )
    );

    setSelectedInterview(null);

    alert(
      "Interview marked as completed."
    );
  };

  return (
    <>
      <div className="admin-interviews-page">

        {/* =================================================
            HEADER
        ================================================= */}

        <div className="admin-page-header">

          <div>
            <span className="page-kicker">
              INTERVIEW MANAGEMENT
            </span>

            <h2>
              Interviews
            </h2>

            <p>
              Schedule, monitor and manage student interviews.
            </p>
          </div>

          <button
            type="button"
            className="admin-primary-btn"
            onClick={() =>
              setShowSchedule(true)
            }
          >
            + Schedule Interview
          </button>

        </div>

        {/* =================================================
            STATS
        ================================================= */}

        <div className="interview-admin-stats">

          <Stat
            value={upcomingCount}
            label="Upcoming"
          />

          <Stat
            value={todayCount}
            label="Today"
          />

          <Stat
            value={onlineCount}
            label="Online"
          />

          <Stat
            value={completedCount}
            label="Completed"
          />

        </div>

        {/* =================================================
            FILTER TABS
        ================================================= */}

        <div className="interview-filter-card">

          <div className="interview-filter-left">

            <span className="table-section-kicker">
              INTERVIEW SCHEDULE
            </span>

            <h3>
              Student Interviews
            </h3>

          </div>

          <div className="interview-filter-buttons">

            {[
              "All",
              "Scheduled",
              "Completed",
            ].map((item) => (
              <button
                type="button"
                key={item}
                className={
                  filter === item
                    ? "interview-filter active"
                    : "interview-filter"
                }
                onClick={() =>
                  setFilter(item)
                }
              >
                {item}
              </button>
            ))}

          </div>

        </div>

        {/* =================================================
            TABLE
        ================================================= */}

        <div className="admin-table-card">

          <div className="admin-data-table-wrapper">

            <table className="admin-data-table">

              <thead>

                <tr>
                  <th>Student</th>
                  <th>Company</th>
                  <th>Role</th>
                  <th>Round</th>
                  <th>Date</th>
                  <th>Time</th>
                  <th>Mode</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>

              </thead>

              <tbody>

                {filteredInterviews.length === 0 ? (

                  <tr>
                    <td
                      colSpan="9"
                      className="empty-interviews-table"
                    >
                      No interviews found.
                    </td>
                  </tr>

                ) : (

                  filteredInterviews.map(
                    (item) => (

                      <tr key={item.id}>

                        <td>

                          <div className="interview-student">

                            <div className="interview-avatar">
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

                        <td>
                          <strong className="company-text">
                            {item.company}
                          </strong>
                        </td>

                        <td>
                          {item.role}
                        </td>

                        <td>
                          {item.round}
                        </td>

                        <td>
                          {item.date}
                        </td>

                        <td>
                          {item.time}
                        </td>

                        <td>

                          <span
                            className={`mode-pill ${item.mode.toLowerCase()}`}
                          >
                            {item.mode}
                          </span>

                        </td>

                        <td>

                          <span
                            className={`interview-status-pill ${item.status.toLowerCase()}`}
                          >
                            {item.status}
                          </span>

                        </td>

                        <td>

                          <button
                            type="button"
                            className="table-view-btn"
                            onClick={() =>
                              setSelectedInterview(
                                item
                              )
                            }
                          >
                            View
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

      {/* =================================================
          DETAILS MODAL
      ================================================= */}

      {selectedInterview && (

        <div
          className="admin-interview-modal-overlay"
          onMouseDown={(event) => {
            if (
              event.target ===
              event.currentTarget
            ) {
              closeDetails();
            }
          }}
        >

          <div className="admin-interview-modal">

            <div className="interview-modal-header">

              <div className="interview-modal-person">

                <div className="interview-modal-avatar">
                  {selectedInterview.initials}
                </div>

                <div>

                  <span className="modal-kicker">
                    INTERVIEW DETAILS
                  </span>

                  <h2>
                    {selectedInterview.student}
                  </h2>

                  <p>
                    {selectedInterview.studentId}
                  </p>

                </div>

              </div>

              <button
                type="button"
                className="interview-modal-close"
                onClick={closeDetails}
              >
                ×
              </button>

            </div>

            <div className="interview-company-banner">

              <div>
                <span>
                  COMPANY
                </span>

                <strong>
                  {selectedInterview.company}
                </strong>
              </div>

              <div>
                <span>
                  STATUS
                </span>

                <strong
                  className={
                    selectedInterview.status ===
                    "Completed"
                      ? "completed-text"
                      : "scheduled-text"
                  }
                >
                  {selectedInterview.status}
                </strong>
              </div>

            </div>

            <div className="interview-info-grid">

              <InterviewInfo
                label="Job Role"
                value={
                  selectedInterview.role
                }
              />

              <InterviewInfo
                label="Round"
                value={
                  selectedInterview.round
                }
              />

              <InterviewInfo
                label="Date"
                value={
                  selectedInterview.date
                }
              />

              <InterviewInfo
                label="Time"
                value={
                  selectedInterview.time
                }
              />

              <InterviewInfo
                label="Mode"
                value={
                  selectedInterview.mode
                }
              />

              <InterviewInfo
                label="Duration"
                value={
                  selectedInterview.duration
                }
              />

              <InterviewInfo
                label="Interviewer"
                value={
                  selectedInterview.interviewer
                }
              />

            </div>

            <div className="interview-modal-actions">

              <button
                type="button"
                className="modal-secondary-btn"
                onClick={closeDetails}
              >
                Close
              </button>

              {selectedInterview.status ===
                "Scheduled" && (
                <>
                  <button
                    type="button"
                    className="modal-complete-btn"
                    onClick={() =>
                      markCompleted(
                        selectedInterview.id
                      )
                    }
                  >
                    Mark Completed
                  </button>

                  {selectedInterview.mode ===
                    "Online" && (
                    <button
                      type="button"
                      className="modal-primary-btn"
                      onClick={() =>
                        handleJoinInterview(
                          selectedInterview
                        )
                      }
                    >
                      Join Interview →
                    </button>
                  )}
                </>
              )}

            </div>

          </div>

        </div>

      )}

      {/* =================================================
          SCHEDULE MODAL
      ================================================= */}

      {showSchedule && (

        <div
          className="admin-interview-modal-overlay"
          onMouseDown={(event) => {
            if (
              event.target ===
              event.currentTarget
            ) {
              closeSchedule();
            }
          }}
        >

          <div className="admin-interview-modal schedule-modal">

            <div className="interview-modal-header">

              <div>

                <span className="modal-kicker">
                  INTERVIEW MANAGEMENT
                </span>

                <h2>
                  Schedule Interview
                </h2>

                <p className="modal-description">
                  Create a new interview for a student.
                </p>

              </div>

              <button
                type="button"
                className="interview-modal-close"
                onClick={closeSchedule}
              >
                ×
              </button>

            </div>

            <form
              onSubmit={handleScheduleInterview}
            >

              <div className="schedule-section-title">
                Student & Company
              </div>

              <div className="schedule-grid">

                <ScheduleInput
                  label="Student Name"
                  placeholder="Jiya Singla"
                  value={
                    scheduleForm.student
                  }
                  required
                  onChange={(value) =>
                    setScheduleForm(
                      (prev) => ({
                        ...prev,
                        student: value,
                      })
                    )
                  }
                />

                <ScheduleInput
                  label="Student ID"
                  placeholder="22CSE101"
                  value={
                    scheduleForm.studentId
                  }
                  onChange={(value) =>
                    setScheduleForm(
                      (prev) => ({
                        ...prev,
                        studentId: value,
                      })
                    )
                  }
                />

                <ScheduleInput
                  label="Company"
                  placeholder="Deloitte"
                  value={
                    scheduleForm.company
                  }
                  required
                  onChange={(value) =>
                    setScheduleForm(
                      (prev) => ({
                        ...prev,
                        company: value,
                      })
                    )
                  }
                />

                <ScheduleInput
                  label="Job Role"
                  placeholder="Business Analyst"
                  value={
                    scheduleForm.role
                  }
                  required
                  onChange={(value) =>
                    setScheduleForm(
                      (prev) => ({
                        ...prev,
                        role: value,
                      })
                    )
                  }
                />

              </div>

              <div className="schedule-section-title">
                Interview Details
              </div>

              <div className="schedule-grid">

                <ScheduleSelect
                  label="Round"
                  value={
                    scheduleForm.round
                  }
                  onChange={(value) =>
                    setScheduleForm(
                      (prev) => ({
                        ...prev,
                        round: value,
                      })
                    )
                  }
                  options={[
                    "Technical Round",
                    "HR Round",
                    "Aptitude Round",
                    "Managerial Round",
                    "Final Round",
                  ]}
                />

                <ScheduleSelect
                  label="Mode"
                  value={
                    scheduleForm.mode
                  }
                  onChange={(value) =>
                    setScheduleForm(
                      (prev) => ({
                        ...prev,
                        mode: value,
                      })
                    )
                  }
                  options={[
                    "Online",
                    "Offline",
                  ]}
                />

                <ScheduleInput
                  label="Date"
                  type="date"
                  value={
                    scheduleForm.date
                  }
                  required
                  onChange={(value) =>
                    setScheduleForm(
                      (prev) => ({
                        ...prev,
                        date: value,
                      })
                    )
                  }
                />

                <ScheduleInput
                  label="Time"
                  type="time"
                  value={
                    scheduleForm.time
                  }
                  required
                  onChange={(value) =>
                    setScheduleForm(
                      (prev) => ({
                        ...prev,
                        time: value,
                      })
                    )
                  }
                />

              </div>

              <div className="schedule-form-actions">

                <button
                  type="button"
                  className="modal-secondary-btn"
                  onClick={closeSchedule}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="modal-primary-btn"
                >
                  Schedule Interview
                </button>

              </div>

            </form>

          </div>

        </div>

      )}

      <AdminInterviewsCSS />

    </>
  );
}

/* =========================================================
   STAT
========================================================= */

function Stat({
  value,
  label,
}) {
  return (
    <div className="interview-admin-stat">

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
   INFO
========================================================= */

function InterviewInfo({
  label,
  value,
}) {
  return (
    <div className="interview-info">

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
   SCHEDULE INPUT
========================================================= */

function ScheduleInput({
  label,
  value,
  onChange,
  placeholder = "",
  type = "text",
  required = false,
}) {
  return (
    <div className="schedule-input">

      <label>
        {label}

        {required && (
          <span className="required-star">
            *
          </span>
        )}
      </label>

      <input
        type={type}
        value={value}
        placeholder={placeholder}
        required={required}
        onChange={(event) =>
          onChange(
            event.target.value
          )
        }
      />

    </div>
  );
}

/* =========================================================
   SCHEDULE SELECT
========================================================= */

function ScheduleSelect({
  label,
  value,
  onChange,
  options,
}) {
  return (
    <div className="schedule-input">

      <label>
        {label}
      </label>

      <select
        value={value}
        onChange={(event) =>
          onChange(
            event.target.value
          )
        }
      >

        {options.map(
          (option) => (
            <option
              value={option}
              key={option}
            >
              {option}
            </option>
          )
        )}

      </select>

    </div>
  );
}

/* =========================================================
   CSS
========================================================= */

function AdminInterviewsCSS() {
  return (
    <style>{`

      .admin-interviews-page {
        width: 100%;
        animation: adminInterviewFade .25s ease;
      }

      @keyframes adminInterviewFade {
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

      .admin-primary-btn {
        border: 0;
        background: #2563eb;
        color: white;
        border-radius: 9px;
        padding: 11px 15px;
        font-size: 10px;
        font-weight: 800;
        cursor: pointer;
        transition: .2s ease;
      }

      .admin-primary-btn:hover {
        background: #1d4ed8;
        transform: translateY(-1px);
      }

      /* STATS */

      .interview-admin-stats {
        display: grid;
        grid-template-columns: repeat(4,1fr);
        gap: 15px;
        margin-bottom: 20px;
      }

      .interview-admin-stat {
        background: white;
        border: 1px solid #e7ecf3;
        border-radius: 15px;
        padding: 17px;
        box-shadow: 0 6px 22px rgba(15,23,42,.03);
      }

      .interview-admin-stat span {
        display: block;
        color: #94a3b8;
        font-size: 8px;
      }

      .interview-admin-stat strong {
        display: block;
        margin-top: 6px;
        font-size: 23px;
        color: #0f172a;
      }

      /* FILTER CARD */

      .interview-filter-card {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 15px;
        padding: 18px 20px;
        margin-bottom: 15px;
        background: white;
        border: 1px solid #e7ecf3;
        border-radius: 16px;
        box-shadow: 0 6px 22px rgba(15,23,42,.03);
      }

      .table-section-kicker {
        display: block;
        color: #94a3b8;
        font-size: 8px;
        font-weight: 800;
        letter-spacing: 1px;
      }

      .interview-filter-left h3 {
        margin: 4px 0 0;
        color: #172033;
        font-size: 15px;
      }

      .interview-filter-buttons {
        display: flex;
        gap: 6px;
        flex-wrap: wrap;
      }

      .interview-filter {
        border: 1px solid #dbe3ef;
        background: white;
        color: #64748b;
        padding: 8px 11px;
        border-radius: 8px;
        cursor: pointer;
        font-size: 8px;
        font-weight: 700;
      }

      .interview-filter.active {
        background: #eff6ff;
        color: #2563eb;
        border-color: #bfdbfe;
      }

      /* TABLE */

      .admin-table-card {
        background: white;
        border: 1px solid #e7ecf3;
        border-radius: 18px;
        padding: 20px;
        box-shadow: 0 7px 25px rgba(15,23,42,.03);
      }

      .admin-data-table-wrapper {
        overflow-x: auto;
      }

      .admin-data-table {
        width: 100%;
        border-collapse: collapse;
        min-width: 1050px;
      }

      .admin-data-table th {
        padding: 11px;
        border-bottom: 1px solid #edf1f5;
        color: #94a3b8;
        font-size: 8px;
        font-weight: 800;
        text-align: left;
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

      .interview-student {
        display: flex;
        align-items: center;
        gap: 9px;
      }

      .interview-avatar {
        width: 35px;
        height: 35px;
        border-radius: 10px;
        display: flex;
        justify-content: center;
        align-items: center;
        background: #dbeafe;
        color: #2563eb;
        font-size: 9px;
        font-weight: 800;
        flex-shrink: 0;
      }

      .interview-student strong {
        display: block;
        color: #172033;
        font-size: 10px;
      }

      .interview-student small {
        display: block;
        margin-top: 3px;
        color: #94a3b8;
        font-size: 7px;
      }

      .company-text {
        color: #172033;
      }

      .mode-pill,
      .interview-status-pill {
        display: inline-block;
        padding: 5px 8px;
        border-radius: 20px;
        font-size: 7px;
        font-weight: 800;
      }

      .mode-pill.online {
        background: #ede9fe;
        color: #7c3aed;
      }

      .mode-pill.offline {
        background: #f1f5f9;
        color: #64748b;
      }

      .interview-status-pill.scheduled {
        background: #dbeafe;
        color: #2563eb;
      }

      .interview-status-pill.completed {
        background: #dcfce7;
        color: #15803d;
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

      .empty-interviews-table {
        text-align: center;
        padding: 40px !important;
        color: #94a3b8 !important;
      }

      /* MODAL */

      .admin-interview-modal-overlay {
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

      .admin-interview-modal {
        width: min(620px,100%);
        max-height: 90vh;
        overflow-y: auto;
        background: white;
        border-radius: 20px;
        padding: 25px;
        box-shadow: 0 30px 90px rgba(15,23,42,.28);
        animation: interviewModalOpen .2s ease;
      }

      @keyframes interviewModalOpen {
        from {
          opacity: 0;
          transform: translateY(10px) scale(.98);
        }

        to {
          opacity: 1;
          transform: translateY(0) scale(1);
        }
      }

      .interview-modal-header {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        gap: 15px;
        margin-bottom: 20px;
      }

      .interview-modal-person {
        display: flex;
        align-items: center;
        gap: 12px;
      }

      .interview-modal-avatar {
        width: 52px;
        height: 52px;
        border-radius: 13px;
        display: flex;
        align-items: center;
        justify-content: center;
        background: linear-gradient(
          135deg,
          #dbeafe,
          #ede9fe
        );
        color: #2563eb;
        font-size: 15px;
        font-weight: 900;
      }

      .modal-kicker {
        color: #2563eb;
        font-size: 8px;
        font-weight: 800;
        letter-spacing: 1.2px;
      }

      .interview-modal-person h2,
      .interview-modal-header h2 {
        margin: 4px 0;
        color: #0f172a;
        font-size: 20px;
      }

      .interview-modal-person p,
      .modal-description {
        margin: 0;
        color: #64748b;
        font-size: 9px;
      }

      .interview-modal-close {
        width: 34px;
        height: 34px;
        border: 0;
        border-radius: 9px;
        background: #f1f5f9;
        color: #475569;
        font-size: 19px;
        cursor: pointer;
      }

      .interview-modal-close:hover {
        background: #e2e8f0;
      }

      /* COMPANY BANNER */

      .interview-company-banner {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 13px 15px;
        background: #fafcff;
        border: 1px solid #edf1f5;
        border-radius: 11px;
        margin-bottom: 15px;
      }

      .interview-company-banner span {
        display: block;
        color: #94a3b8;
        font-size: 7px;
        font-weight: 800;
        margin-bottom: 4px;
      }

      .interview-company-banner strong {
        font-size: 10px;
      }

      .scheduled-text {
        color: #2563eb;
      }

      .completed-text {
        color: #15803d;
      }

      /* INFO */

      .interview-info-grid {
        display: grid;
        grid-template-columns: repeat(2,1fr);
        gap: 10px;
      }

      .interview-info {
        padding: 12px;
        border: 1px solid #edf1f5;
        border-radius: 10px;
        background: #fafcff;
      }

      .interview-info span {
        display: block;
        color: #94a3b8;
        font-size: 8px;
        margin-bottom: 4px;
      }

      .interview-info strong {
        display: block;
        color: #172033;
        font-size: 10px;
      }

      /* MODAL ACTIONS */

      .interview-modal-actions,
      .schedule-form-actions {
        display: flex;
        justify-content: flex-end;
        gap: 8px;
        margin-top: 20px;
        padding-top: 16px;
        border-top: 1px solid #edf1f5;
      }

      .modal-secondary-btn,
      .modal-complete-btn,
      .modal-primary-btn {
        padding: 10px 13px;
        border-radius: 9px;
        font-size: 9px;
        font-weight: 800;
        cursor: pointer;
      }

      .modal-secondary-btn {
        border: 1px solid #dbe3ef;
        background: white;
        color: #475569;
      }

      .modal-secondary-btn:hover {
        background: #f8fafc;
      }

      .modal-complete-btn {
        border: 1px solid #bbf7d0;
        background: #f0fdf4;
        color: #15803d;
      }

      .modal-complete-btn:hover {
        background: #dcfce7;
      }

      .modal-primary-btn {
        border: 0;
        background: #2563eb;
        color: white;
      }

      .modal-primary-btn:hover {
        background: #1d4ed8;
      }

      /* SCHEDULE FORM */

      .schedule-modal {
        width: min(680px,100%);
      }

      .schedule-section-title {
        margin: 19px 0 13px;
        padding-bottom: 8px;
        border-bottom: 1px solid #edf1f5;
        color: #172033;
        font-size: 11px;
        font-weight: 800;
      }

      .schedule-grid {
        display: grid;
        grid-template-columns: repeat(2,1fr);
        gap: 13px;
      }

      .schedule-input {
        margin-bottom: 3px;
      }

      .schedule-input label {
        display: block;
        margin-bottom: 6px;
        color: #334155;
        font-size: 9px;
        font-weight: 700;
      }

      .required-star {
        margin-left: 3px;
        color: #dc2626;
      }

      .schedule-input input,
      .schedule-input select {
        width: 100%;
        padding: 10px 11px;
        border: 1px solid #dbe3ef;
        border-radius: 9px;
        background: #fbfcfe;
        outline: none;
        color: #172033;
        font-family: inherit;
        font-size: 10px;
      }

      .schedule-input input:focus,
      .schedule-input select:focus {
        border-color: #2563eb;
        background: white;
        box-shadow: 0 0 0 3px rgba(37,99,235,.08);
      }

      /* RESPONSIVE */

      @media (max-width: 900px) {

        .interview-admin-stats {
          grid-template-columns: repeat(2,1fr);
        }

        .interview-filter-card {
          flex-direction: column;
          align-items: flex-start;
        }

      }

      @media (max-width: 700px) {

        .admin-page-header {
          flex-direction: column;
        }

        .interview-admin-stats,
        .interview-info-grid,
        .schedule-grid {
          grid-template-columns: 1fr;
        }

        .interview-company-banner {
          flex-direction: column;
          align-items: flex-start;
          gap: 12px;
        }

        .interview-modal-actions,
        .schedule-form-actions {
          flex-direction: column;
        }

        .modal-secondary-btn,
        .modal-complete-btn,
        .modal-primary-btn {
          width: 100%;
        }

      }

    `}</style>
  );
}

export default AdminInterviews;