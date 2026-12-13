import { useCallback, useEffect, useMemo, useState } from "react";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000";

/*
  Teacher Dashboard
  -----------------
  Backend endpoints expected:

  GET /api/mentor/me
  GET /api/mentor/drives
  GET /api/mentor/students?className=...&section=...&group=...&driveId=...
  GET /api/mentor/registration-summary?driveId=...&className=...&section=...&group=...
  GET /api/mentor/recent-activity?driveId=...&className=...&section=...&group=...
*/

const CLASS_OPTIONS = [
  "B.Tech CSE",
  "B.Tech ECE",
  "B.Tech IT",
  "B.Tech ME",
  "B.Tech CE",
  "BCA",
  "BBA",
  "MBA",
  "MCA",
];

const SECTION_OPTIONS = Array.from({ length: 11 }, (_, index) =>
  String.fromCharCode(65 + index)
);

const GROUP_OPTIONS = ["All", "1", "2"];

function TeacherDashboard() {
  const [activeMenu, setActiveMenu] = useState("Dashboard");

  // -----------------------------------------------------
  // LOGGED-IN TEACHER
  // -----------------------------------------------------

  const [teacher, setTeacher] = useState({
    name: "",
    teacherId: "",
    department: "",
  });

  // -----------------------------------------------------
  // CLASS / SECTION / GROUP
  // -----------------------------------------------------

  const [className, setClassName] = useState("B.Tech CSE");
  const [section, setSection] = useState("F");
  const [group, setGroup] = useState("All");

  // -----------------------------------------------------
  // PLACEMENT DRIVES
  // -----------------------------------------------------

  const [drives, setDrives] = useState([]);
  const [selectedDriveId, setSelectedDriveId] = useState("");

  // -----------------------------------------------------
  // DYNAMIC DATA
  // -----------------------------------------------------

  const [students, setStudents] = useState([]);

  const [summary, setSummary] = useState({
    totalStudents: 0,
    registered: 0,
    notRegistered: 0,
    percentage: 0,
  });

  const [recentActivity, setRecentActivity] = useState([]);

  // -----------------------------------------------------
  // LOADING STATES
  // -----------------------------------------------------

  const [loadingTeacher, setLoadingTeacher] = useState(true);
  const [loadingDrives, setLoadingDrives] = useState(true);
  const [loadingStudents, setLoadingStudents] = useState(false);
  const [loadingSummary, setLoadingSummary] = useState(false);

  const [error, setError] = useState("");

  // -----------------------------------------------------
  // SEARCH
  // -----------------------------------------------------

  const [search, setSearch] = useState("");

  // -----------------------------------------------------
  // AUTH HEADERS
  // -----------------------------------------------------

  const authHeaders = useMemo(() => {
    const token =
      localStorage.getItem("token") ||
      localStorage.getItem("authToken");

    return token
      ? {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        }
      : {
          "Content-Type": "application/json",
        };
  }, []);

  // -----------------------------------------------------
  // API GET HELPER
  // -----------------------------------------------------

  const apiGet = useCallback(
    async (endpoint) => {
      const response = await fetch(`${API_BASE}${endpoint}`, {
        method: "GET",
        headers: authHeaders,
      });

      if (!response.ok) {
        const text = await response.text();

        throw new Error(
          text || `Request failed with status ${response.status}`
        );
      }

      return response.json();
    },
    [authHeaders]
  );

  // -----------------------------------------------------
  // SELECTED DRIVE
  // -----------------------------------------------------

  const selectedDrive = useMemo(() => {
    return (
      drives.find(
        (drive) =>
          String(drive.id) === String(selectedDriveId)
      ) || null
    );
  }, [drives, selectedDriveId]);

  // -----------------------------------------------------
  // FILTERED / SEARCHED STUDENTS
  // -----------------------------------------------------

  const displayedStudents = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) {
      return students;
    }

    return students.filter((student) => {
      const name = String(
        student.name ||
          student.fullName ||
          ""
      ).toLowerCase();

      const rollNo = String(
        student.rollNo ||
          student.rollNumber ||
          student.studentId ||
          student.student_id ||
          ""
      ).toLowerCase();

      const email = String(
        student.email || ""
      ).toLowerCase();

      return (
        name.includes(query) ||
        rollNo.includes(query) ||
        email.includes(query)
      );
    });
  }, [students, search]);

  // -----------------------------------------------------
  // LOAD TEACHER
  // -----------------------------------------------------

  const loadTeacher = useCallback(async () => {
    setLoadingTeacher(true);

    try {
      const storedUser = JSON.parse(
        localStorage.getItem("currentUser") || "null"
      );

      if (!storedUser) {
        throw new Error("No logged-in user found");
      }

      const role = String(
        storedUser.role || ""
      ).toUpperCase();

      if (role !== "TEACHER") {
        throw new Error("Current user is not a teacher");
      }

      const teacherId =
        storedUser.teacherId ||
        storedUser.teacher_id ||
        storedUser.id ||
        "";

      if (!teacherId) {
        throw new Error(
          "Teacher ID is missing from currentUser"
        );
      }

      const data = await apiGet(
        `/api/mentor/me?teacherId=${encodeURIComponent(
          teacherId
        )}`
      );

      const teacherData =
        data.teacher || data.data || data;

      const normalizedTeacherId =
        teacherData.teacherId ||
        teacherData.teacher_id ||
        teacherData.id ||
        teacherId;

      const normalizedTeacher = {
        name:
          teacherData.name ||
          teacherData.fullName ||
          teacherData.teacherName ||
          storedUser.name ||
          "Teacher",

        teacherId: normalizedTeacherId,

        department:
          teacherData.department ||
          teacherData.branch ||
          storedUser.department ||
          "",
      };

      setTeacher(normalizedTeacher);

      // Start from the first class scope assigned by the TPO.
      // The API enforces these assignments; changing filters cannot expose another class.
      const firstAssignment = Array.isArray(teacherData.assignments) ? teacherData.assignments[0] : null;
      if (firstAssignment) {
        setClassName(firstAssignment.className || "");
        setSection(firstAssignment.section || "");
        setGroup(firstAssignment.groupNo || "All");
      }

      localStorage.setItem(
        "currentUser",
        JSON.stringify({
          ...storedUser,
          ...teacherData,
          teacherId: normalizedTeacherId,
          role: "TEACHER",
        })
      );

      setError("");
    } catch (err) {
      console.error(
        "Teacher profile error:",
        err
      );

      setError(
        err.message ||
          "Teacher profile could not be loaded."
      );
    } finally {
      setLoadingTeacher(false);
    }
  }, [apiGet]);

  // -----------------------------------------------------
  // LOAD PLACEMENT DRIVES
  // -----------------------------------------------------

  const loadDrives = useCallback(async () => {
    setLoadingDrives(true);

    try {
      const data = await apiGet(
        "/api/mentor/drives"
      );

      const rawDriveList =
        data.drives ||
        data.placementDrives ||
        data.data ||
        (Array.isArray(data) ? data : []);

      const driveList = rawDriveList.map(
        (drive) => ({
          ...drive,

          id:
            drive.id ??
            drive.driveId ??
            drive.drive_id,

          companyName:
            drive.companyName ||
            drive.company ||
            drive.company_name ||
            drive.companyName,

          jobRole:
            drive.jobRole ||
            drive.role ||
            drive.position ||
            drive.job_role,

          package:
            drive.package ??
            drive.packagePerAnnum ??
            drive.ctc,

          deadline:
            drive.deadline ||
            drive.lastDate ||
            drive.registrationDeadline ||
            drive.registration_deadline,

          eligibility:
            drive.eligibility ||
            drive.eligibilityCriteria ||
            "View eligibility in Placement Cell",
        })
      );

      setDrives(driveList);

      setSelectedDriveId(
        (current) => {
          const currentStillExists =
            current &&
            driveList.some(
              (drive) =>
                String(drive.id) ===
                String(current)
            );

          if (currentStillExists) {
            return current;
          }

          return driveList.length > 0 &&
            driveList[0].id !== undefined &&
            driveList[0].id !== null
            ? String(driveList[0].id)
            : "";
        }
      );
    } catch (err) {
      console.error(
        "Placement drive loading error:",
        err
      );

      setDrives([]);
      setSelectedDriveId("");

      setError(
        (current) =>
          current ||
          "Placement drives could not be loaded from the server."
      );
    } finally {
      setLoadingDrives(false);
    }
  }, [apiGet]);

  // -----------------------------------------------------
  // LOAD STUDENTS
  // -----------------------------------------------------

  const loadStudents = useCallback(async () => {
    setLoadingStudents(true);

    try {
      const params = new URLSearchParams();

      params.append(
        "className",
        className
      );

      params.append(
        "section",
        section
      );

      params.append(
        "group",
        group
      );

      if (selectedDriveId) {
        params.append(
          "driveId",
          String(selectedDriveId)
        );
      }

      const data = await apiGet(
        `/api/mentor/students?${params.toString()}`
      );

      const studentList =
        data.students ||
        data.data ||
        (Array.isArray(data) ? data : []);

      setStudents(
        Array.isArray(studentList)
          ? studentList
          : []
      );
    } catch (err) {
      console.error(
        "Student loading error:",
        err
      );

      setStudents([]);

      setError(
        (current) =>
          current ||
          "Students could not be loaded from the server."
      );
    } finally {
      setLoadingStudents(false);
    }
  }, [
    apiGet,
    className,
    section,
    group,
    selectedDriveId,
  ]);

  // -----------------------------------------------------
  // LOAD REGISTRATION SUMMARY
  // -----------------------------------------------------

  const loadSummary = useCallback(async () => {
    setLoadingSummary(true);

    try {
      // No selected drive means there is no registration
      // summary to calculate yet.
      if (!selectedDriveId) {
        setSummary({
          totalStudents: students.length,
          registered: 0,
          notRegistered: students.length,
          percentage: 0,
        });

        return;
      }

      const params = new URLSearchParams();

      params.append(
        "driveId",
        String(selectedDriveId)
      );

      params.append(
        "className",
        className
      );

      params.append(
        "section",
        section
      );

      params.append(
        "group",
        group
      );

      const data = await apiGet(
        `/api/mentor/registration-summary?${params.toString()}`
      );

      const summaryData =
        data.summary ||
        data.data ||
        data;

      const totalStudents = Number(
        summaryData.totalStudents ??
          summaryData.total_students ??
          summaryData.total ??
          0
      );

      const registered = Number(
        summaryData.registered ??
          summaryData.registeredStudents ??
          summaryData.registered_students ??
          0
      );

      let notRegistered = Number(
        summaryData.notRegistered ??
          summaryData.notRegisteredStudents ??
          summaryData.not_registered ??
          summaryData.not_registered_students ??
          NaN
      );

      if (Number.isNaN(notRegistered)) {
        notRegistered = Math.max(
          totalStudents - registered,
          0
        );
      }

      let percentage = Number(
        summaryData.percentage ??
          summaryData.registrationPercentage ??
          summaryData.registration_percentage ??
          NaN
      );

      if (Number.isNaN(percentage)) {
        percentage =
          totalStudents > 0
            ? Number(
                (
                  (registered /
                    totalStudents) *
                  100
                ).toFixed(1)
              )
            : 0;
      }

      percentage = Math.min(
        100,
        Math.max(0, percentage)
      );

      setSummary({
        totalStudents,
        registered,
        notRegistered,
        percentage,
      });
    } catch (err) {
      console.error(
        "Registration summary error:",
        err
      );

      /*
        Fallback:
        We can still calculate registration
        information from the student API response.
      */

      const fallbackTotal =
        students.length;

      const fallbackRegistered =
        students.filter((student) => {
          const status = String(
            student.applicationStatus ||
              student.application_status ||
              ""
          ).toUpperCase();

          return (
            student.registered === true ||
            Number(student.registered) === 1 ||
            student.isRegistered === true ||
            Number(student.isRegistered) === 1 ||
            status === "REGISTERED" ||
            status === "APPLIED"
          );
        }).length;

      const fallbackNotRegistered =
        Math.max(
          fallbackTotal -
            fallbackRegistered,
          0
        );

      const fallbackPercentage =
        fallbackTotal > 0
          ? Number(
              (
                (fallbackRegistered /
                  fallbackTotal) *
                100
              ).toFixed(1)
            )
          : 0;

      setSummary({
        totalStudents: fallbackTotal,
        registered: fallbackRegistered,
        notRegistered:
          fallbackNotRegistered,
        percentage: fallbackPercentage,
      });
    } finally {
      setLoadingSummary(false);
    }
  }, [
    apiGet,
    selectedDriveId,
    className,
    section,
    group,
    students,
  ]);

  // -----------------------------------------------------
  // LOAD RECENT ACTIVITY
  // -----------------------------------------------------

  const loadRecentActivity =
    useCallback(async () => {
      if (!selectedDriveId) {
        setRecentActivity([]);
        return;
      }

      try {
        const params =
          new URLSearchParams({
            driveId: String(
              selectedDriveId
            ),
            className,
            section,
            group,
          });

        const data = await apiGet(
          `/api/mentor/recent-activity?${params.toString()}`
        );

        const activityList =
          data.activities ||
          data.recentActivity ||
          data.data ||
          (Array.isArray(data)
            ? data
            : []);

        setRecentActivity(
          Array.isArray(activityList)
            ? activityList
            : []
        );
      } catch (err) {
        console.error(
          "Recent activity error:",
          err
        );

        setRecentActivity([]);
      }
    }, [
      apiGet,
      selectedDriveId,
      className,
      section,
      group,
    ]);

  // -----------------------------------------------------
  // INITIAL LOAD
  // -----------------------------------------------------

  useEffect(() => {
    loadTeacher();
    loadDrives();
  }, [
    loadTeacher,
    loadDrives,
  ]);

  // -----------------------------------------------------
  // LOAD STUDENTS WHEN FILTER CHANGES
  // -----------------------------------------------------

  useEffect(() => {
    loadStudents();
  }, [loadStudents]);

  // -----------------------------------------------------
  // LOAD SUMMARY + ACTIVITY
  // -----------------------------------------------------

  useEffect(() => {
    loadSummary();
    loadRecentActivity();
  }, [
    loadSummary,
    loadRecentActivity,
  ]);

  // -----------------------------------------------------
  // AUTO REFRESH EVERY 10 SECONDS
  // -----------------------------------------------------

  useEffect(() => {
    const refreshTimer =
      window.setInterval(() => {
        loadStudents();
        loadSummary();
        loadRecentActivity();
        loadDrives();
      }, 5000);

    return () => {
      window.clearInterval(
        refreshTimer
      );
    };
  }, [
    loadStudents,
    loadSummary,
    loadRecentActivity,
    loadDrives,
  ]);

  // -----------------------------------------------------
  // REGISTERED STUDENT IDS
  // -----------------------------------------------------

  const registeredStudentIds =
    useMemo(() => {
      const idSet = new Set();

      students.forEach(
        (student) => {
          const applicationStatus =
            String(
              student.applicationStatus ||
                student.application_status ||
                ""
            ).toUpperCase();

          const registered =
            student.registered === true ||
            Number(student.registered) ===
              1 ||
            student.isRegistered ===
              true ||
            Number(
              student.isRegistered
            ) === 1 ||
            applicationStatus ===
              "REGISTERED" ||
            applicationStatus ===
              "APPLIED" ||
            String(
              student.placementStatus ||
                student.placement_status ||
                ""
            ).toUpperCase() ===
              "REGISTERED";

          if (registered) {
            const studentKey =
              student.id ||
              student.studentId ||
              student.student_id ||
              student.rollNo ||
              student.rollNumber;

            if (
              studentKey !== undefined &&
              studentKey !== null
            ) {
              idSet.add(
                String(studentKey)
              );
            }
          }
        }
      );

      return idSet;
    }, [students]);

  // -----------------------------------------------------
  // REGISTERED STATE HELPER
  // -----------------------------------------------------

  const getStudentRegisteredState =
    (student) => {
      const applicationStatus =
        String(
          student.applicationStatus ||
            student.application_status ||
            ""
        ).toUpperCase();

      if (
        student.registered === true ||
        Number(student.registered) ===
          1 ||
        student.isRegistered ===
          true ||
        Number(student.isRegistered) ===
          1 ||
        applicationStatus ===
          "REGISTERED" ||
        applicationStatus ===
          "APPLIED" ||
        String(
          student.placementStatus ||
            student.placement_status ||
            ""
        ).toUpperCase() ===
          "REGISTERED"
      ) {
        return true;
      }

      const studentKey =
        student.id ||
        student.studentId ||
        student.student_id ||
        student.rollNo ||
        student.rollNumber ||
        "";

      return registeredStudentIds.has(
        String(studentKey)
      );
    };

  // -----------------------------------------------------
  // DISPLAYED REGISTERED / PENDING STUDENTS
  // -----------------------------------------------------

  const registeredStudentRows =
    displayedStudents.filter(
      getStudentRegisteredState
    );

  const pendingStudentRows =
    displayedStudents.filter(
      (student) =>
        !getStudentRegisteredState(
          student
        )
    );

  // -----------------------------------------------------
  // TEACHER DISPLAY
  // -----------------------------------------------------

  const initials = (name = "") =>
    name
      .split(" ")
      .filter(Boolean)
      .map(
        (part) => part[0]
      )
      .join("")
      .slice(0, 2)
      .toUpperCase() || "T";

  const teacherName =
    teacher.name || "Teacher";

  const teacherInitials =
    initials(teacherName);

  // -----------------------------------------------------
  // SELECTED DRIVE DETAILS
  // -----------------------------------------------------

  const selectedDriveCompany =
    selectedDrive?.companyName ||
    selectedDrive?.company ||
    selectedDrive?.company_name ||
    "Select a company";

  const selectedDriveRole =
    selectedDrive?.jobRole ||
    selectedDrive?.role ||
    selectedDrive?.position ||
    "—";

  const selectedDrivePackage =
    selectedDrive?.package ??
    selectedDrive?.packagePerAnnum ??
    selectedDrive?.ctc ??
    "—";

  const selectedDriveDeadline =
    selectedDrive?.deadline ||
    selectedDrive?.lastDate ||
    selectedDrive?.registrationDeadline ||
    selectedDrive?.registration_deadline ||
    "—";

  const selectedDriveEligibility =
    selectedDrive?.eligibility ||
    selectedDrive?.eligibilityCriteria ||
    "View eligibility in Placement Cell";

  // -----------------------------------------------------
  // NAVIGATION
  // -----------------------------------------------------

  const menuItems = [
    {
      name: "Dashboard",
      icon: "▦",
    },
    {
      name: "My Students",
      icon: "♙",
    },
    {
      name: "Placement Drives",
      icon: "◈",
    },
    {
      name: "Registration Tracking",
      icon: "▤",
    },
    {
      name: "Notifications",
      icon: "♢",
    },
    {
      name: "Settings",
      icon: "⚙",
    },
  ];

  const pageHeaders = {
    Dashboard: {
      eyebrow: "TEACHER / MENTOR PORTAL",
      title: `Good Afternoon, ${teacherName}`,
      description:
        "Monitor your assigned class and check placement registration status.",
    },

    "My Students": {
      eyebrow: "CLASS MONITORING",
      title: `Students · Section ${section}`,
      description:
        "View the students belonging to the selected class, section and group.",
    },

    "Placement Drives": {
      eyebrow: "PLACEMENT CELL",
      title: "Placement Drives",
      description:
        "Select a company to view the drive details and your students' registration status.",
    },

    "Registration Tracking": {
      eyebrow: "REGISTRATION MONITORING",
      title: "Registration Tracking",
      description:
        "Check exactly which students from your class have registered for the selected company.",
    },

    Notifications: {
      eyebrow: "UPDATES",
      title: "Notifications",
      description:
        "Stay updated about placement drives, deadlines and student registrations.",
    },

    Settings: {
      eyebrow: "ACCOUNT SETTINGS",
      title: "Teacher Settings",
      description:
        "View your teacher profile and mentor assignment.",
    },
  };

  const currentHeader =
    pageHeaders[activeMenu] ||
    pageHeaders.Dashboard;

  // -----------------------------------------------------
  // SECTION CHANGE
  // -----------------------------------------------------

  const handleSectionChange =
    (value) => {
      setSection(value);
      setGroup("All");
      setSearch("");
    };

  // -----------------------------------------------------
  // LOGOUT
  // -----------------------------------------------------

  const handleLogout = () => {
    localStorage.removeItem(
      "currentUser"
    );

    localStorage.removeItem(
      "token"
    );

    localStorage.removeItem(
      "authToken"
    );

    window.location.reload();
  };

  // -----------------------------------------------------
  // DASHBOARD
  // -----------------------------------------------------

  const renderDashboard = () => (
    <>
      <section className="teacher-panel selector-panel">
        <div className="panel-header">
          <div>
            <span className="panel-label">
              CLASS MONITORING
            </span>

            <h2>
              Select Class, Section & Group
            </h2>
          </div>

          <span className="mentor-badge">
            {loadingTeacher
              ? "Loading..."
              : "Mentor"}
          </span>
        </div>

        <div className="selector-grid">
          <div className="input-group">
            <label>
              Class / Course
            </label>

            <select
              value={className}
              onChange={(e) => {
                setClassName(
                  e.target.value
                );
                setSearch("");
              }}
            >
              {className && !CLASS_OPTIONS.includes(className) && <option value={className}>{className}</option>}
              {CLASS_OPTIONS.map(
                (item) => (
                  <option key={item} value={item}>{item}</option>
                )
              )}
            </select>
          </div>

          <div className="input-group">
            <label>Section</label>

            <select
              value={section}
              onChange={(e) =>
                handleSectionChange(
                  e.target.value
                )
              }
            >
              {section && !SECTION_OPTIONS.includes(section) && <option value={section}>{section}</option>}
              {SECTION_OPTIONS.map((item) => <option key={item} value={item}>{item}</option>)}
            </select>
          </div>

          <div className="input-group">
            <label>Group</label>

            <select
              value={group}
              onChange={(e) =>
                setGroup(e.target.value)
              }
            >
              {group && !GROUP_OPTIONS.includes(group) && <option value={group}>Group {group}</option>}
              {GROUP_OPTIONS.map((item) => <option key={item} value={item}>{item === "All" ? "All Groups" : `Group ${item}`}</option>)}
            </select>
          </div>

          <div className="input-group">
            <label>
              Placement Company
            </label>

            <select
              value={selectedDriveId}
              onChange={(e) =>
                setSelectedDriveId(
                  e.target.value
                )
              }
              disabled={
                loadingDrives ||
                drives.length === 0
              }
            >
              {drives.length === 0 ? (
                <option value="">
                  {loadingDrives
                    ? "Loading companies..."
                    : "No active drives"}
                </option>
              ) : (
                drives.map(
                  (drive) => (
                    <option
                      key={drive.id}
                      value={String(
                        drive.id
                      )}
                    >
                      {drive.companyName ||
                        drive.company ||
                        drive.company_name ||
                        "Company"}{" "}
                      {drive.driveName
                        ? `· ${drive.driveName}`
                        : ""}
                    </option>
                  )
                )
              )}
            </select>
          </div>
        </div>
      </section>

      <section className="teacher-kpi-grid">
        <KpiCard
          title="Students"
          value={
            loadingStudents
              ? "—"
              : summary.totalStudents ||
                students.length
          }
          subtitle={`Section ${section} · ${
            group === "All"
              ? "Groups 1 + 2"
              : `Group ${group}`
          }`}
          change="Live class data"
          icon="♙"
          type="rose"
        />

        <KpiCard
          title="Registered"
          value={
            loadingSummary
              ? "—"
              : summary.registered
          }
          subtitle={
            selectedDriveCompany
          }
          change={`${summary.percentage}% registered`}
          icon="✓"
          type="green"
        />

        <KpiCard
          title="Not Registered"
          value={
            loadingSummary
              ? "—"
              : summary.notRegistered
          }
          subtitle="Students to follow up"
          change="Live status"
          icon="!"
          type="orange"
        />

        <KpiCard
          title="Active Drives"
          value={
            loadingDrives
              ? "—"
              : drives.length
          }
          subtitle="Placement Cell"
          change="Current active drives"
          icon="◈"
          type="purple"
        />
      </section>

      <section className="teacher-two-grid">
        <div className="teacher-panel">
          <div className="panel-header">
            <div>
              <span className="panel-label">
                SELECTED COMPANY
              </span>

              <h2>
                {selectedDriveCompany}
              </h2>
            </div>

            <span className="active-badge">
              {selectedDrive?.status ||
                "Active"}
            </span>
          </div>

          <div className="company-details-grid">
            <InfoItem
              label="Job Role"
              value={
                selectedDriveRole
              }
            />

            <InfoItem
              label="Package / CTC"
              value={
                selectedDrivePackage
              }
            />

            <InfoItem
              label="Registration Deadline"
              value={
                selectedDriveDeadline
              }
            />

            <InfoItem
              label="Eligibility"
              value={
                selectedDriveEligibility
              }
            />
          </div>

          <div className="selection-context">
            <span>
              Showing:{" "}
              <strong>
                {className}
              </strong>
            </span>

            <span>
              Section:{" "}
              <strong>
                {section}
              </strong>
            </span>

            <span>
              Group:{" "}
              <strong>
                {group === "All"
                  ? "1 + 2"
                  : group}
              </strong>
            </span>
          </div>
        </div>

        <div className="teacher-panel">
          <div className="panel-header">
            <div>
              <span className="panel-label">
                REGISTRATION PROGRESS
              </span>

              <h2>
                Current Drive
              </h2>
            </div>

            <strong className="large-percentage">
              {summary.percentage}%
            </strong>
          </div>

          <div className="progress-track">
            <div
              className="progress-fill"
              style={{
                width: `${summary.percentage}%`,
              }}
            />
          </div>

          <div className="progress-stats">
            <div>
              <strong>
                {summary.registered}
              </strong>

              <span>
                Registered
              </span>
            </div>

            <div>
              <strong>
                {summary.notRegistered}
              </strong>

              <span>
                Not Registered
              </span>
            </div>

            <div>
              <strong>
                {summary.totalStudents}
              </strong>

              <span>
                Total
              </span>
            </div>
          </div>

          <button
            type="button"
            className="primary-btn"
            onClick={() =>
              setActiveMenu(
                "Registration Tracking"
              )
            }
          >
            Check Student Status →
          </button>
        </div>
      </section>

      <section className="teacher-two-grid">
        <StudentStatusPanel
          title="Registered Students"
          label="REGISTERED"
          students={
            registeredStudentRows
          }
          status="registered"
          emptyText="No registered students found."
        />

        <StudentStatusPanel
          title="Not Registered"
          label="FOLLOW UP"
          students={
            pendingStudentRows
          }
          status="pending"
          emptyText="No pending students found."
        />
      </section>

      <section className="teacher-panel">
        <div className="panel-header">
          <div>
            <span className="panel-label">
              RECENT ACTIVITY
            </span>

            <h2>
              Latest Placement Updates
            </h2>
          </div>

          <span className="live-label">
            ● Live
          </span>
        </div>

        {recentActivity.length >
        0 ? (
          <div className="activity-list">
            {recentActivity
              .slice(0, 6)
              .map(
                (
                  activity,
                  index
                ) => (
                  <div
                    className="activity-row"
                    key={
                      activity.id ||
                      activity.applicationId ||
                      index
                    }
                  >
                    <div className="activity-icon">
                      {activity.icon ||
                        "•"}
                    </div>

                    <div>
                      <strong>
                        {activity.title ||
                          activity.message ||
                          "Placement update"}
                      </strong>

                      {activity.description && (
                        <p>
                          {
                            activity.description
                          }
                        </p>
                      )}

                      <span>
                        {activity.time ||
                          activity.createdAt ||
                          activity.created_at ||
                          ""}
                      </span>
                    </div>
                  </div>
                )
              )}
          </div>
        ) : (
          <div className="empty-state compact">
            No recent activity available.
          </div>
        )}
      </section>
    </>
  );

  // -----------------------------------------------------
  // MY STUDENTS
  // -----------------------------------------------------

  const renderStudents = () => (
    <section className="teacher-panel">
      <div className="panel-header">
        <div>
          <span className="panel-label">
            CLASS MONITORING
          </span>

          <h2>
            {className} · Section{" "}
            {section}
          </h2>
        </div>

        <div className="header-count">
          {loadingStudents
            ? "Loading..."
            : `${students.length} students`}
        </div>
      </div>

      <div className="filter-bar">
        <div className="filter-item">
          <label>Group</label>

          <select
            value={group}
            onChange={(e) =>
              setGroup(e.target.value)
            }
          >
            {GROUP_OPTIONS.map(
              (item) => (
                <option
                  key={item}
                  value={item}
                >
                  {item === "All"
                    ? "All Groups"
                    : `Group ${item}`}
                </option>
              )
            )}
          </select>
        </div>

        <div className="search-box">
          <span>⌕</span>

          <input
            type="text"
            placeholder="Search student or roll number"
            value={search}
            onChange={(e) =>
              setSearch(
                e.target.value
              )
            }
          />
        </div>
      </div>

      {loadingStudents ? (
        <LoadingState text="Loading students..." />
      ) : (
        <StudentTable
          students={
            displayedStudents
          }
          selectedDrive={
            selectedDrive
          }
          getRegisteredState={
            getStudentRegisteredState
          }
        />
      )}
    </section>
  );

  // -----------------------------------------------------
  // PLACEMENT DRIVES
  // -----------------------------------------------------

  const renderDrives = () => (
    <section className="teacher-panel">
      <div className="panel-header">
        <div>
          <span className="panel-label">
            PLACEMENT CELL
          </span>

          <h2>
            Available Placement Drives
          </h2>
        </div>
      </div>

      {loadingDrives ? (
        <LoadingState text="Loading placement drives..." />
      ) : drives.length === 0 ? (
        <div className="empty-state">
          No active placement drives are available.
        </div>
      ) : (
        <div className="drive-cards">
          {drives.map(
            (drive) => {
              const company =
                drive.companyName ||
                drive.company ||
                drive.company_name ||
                "Company";

              const role =
                drive.jobRole ||
                drive.role ||
                drive.position ||
                "—";

              const deadline =
                drive.deadline ||
                drive.lastDate ||
                drive.registrationDeadline ||
                "—";

              const isSelected =
                String(
                  drive.id
                ) ===
                String(
                  selectedDriveId
                );

              return (
                <div
                  className={`drive-card ${
                    isSelected
                      ? "selected"
                      : ""
                  }`}
                  key={drive.id}
                >
                  <div className="drive-card-head">
                    <div className="drive-icon large">
                      {company
                        .charAt(0)
                        .toUpperCase()}
                    </div>

                    <span className="active-badge">
                      {drive.status ||
                        "Active"}
                    </span>
                  </div>

                  <h3>
                    {company}
                  </h3>

                  <p>
                    {role}
                  </p>

                  <div className="drive-card-info">
                    <span>
                      Deadline
                    </span>

                    <strong>
                      {deadline}
                    </strong>
                  </div>

                  <button
                    type="button"
                    className="outline-btn"
                    onClick={() => {
                      setSelectedDriveId(
                        String(
                          drive.id
                        )
                      );

                      setActiveMenu(
                        "Registration Tracking"
                      );
                    }}
                  >
                    View Class Registration →
                  </button>
                </div>
              );
            }
          )}
        </div>
      )}
    </section>
  );

  // -----------------------------------------------------
  // REGISTRATION TRACKING
  // -----------------------------------------------------

  const renderRegistrationTracking =
    () => (
      <>
        <section className="teacher-panel">
          <div className="panel-header">
            <div>
              <span className="panel-label">
                REGISTRATION TRACKING
              </span>

              <h2>
                Company-wise Student Registration
              </h2>
            </div>
          </div>

          <div className="tracking-controls">
            <div className="input-group">
              <label>
                Class / Course
              </label>

              <select
                value={className}
                onChange={(e) =>
                  setClassName(
                    e.target.value
                  )
                }
              >
                {className && !CLASS_OPTIONS.includes(className) && <option value={className}>{className}</option>}
                {CLASS_OPTIONS.map((item) => <option key={item} value={item}>{item}</option>)}
              </select>
            </div>

            <div className="input-group">
              <label>
                Section
              </label>

              <select
                value={section}
                onChange={(e) =>
                  handleSectionChange(
                    e.target.value
                  )
                }
              >
                {section && !SECTION_OPTIONS.includes(section) && <option value={section}>{section}</option>}
                {SECTION_OPTIONS.map((item) => <option key={item} value={item}>{item}</option>)}
              </select>
            </div>

            <div className="input-group">
              <label>
                Group
              </label>

              <select
                value={group}
                onChange={(e) =>
                  setGroup(
                    e.target.value
                  )
                }
              >
                {group && !GROUP_OPTIONS.includes(group) && <option value={group}>Group {group}</option>}
                {GROUP_OPTIONS.map((item) => <option key={item} value={item}>{item === "All" ? "All Groups" : `Group ${item}`}</option>)}
              </select>
            </div>

            <div className="input-group">
              <label>
                Company / Placement Drive
              </label>

              <select
                value={selectedDriveId}
                onChange={(e) =>
                  setSelectedDriveId(
                    e.target.value
                  )
                }
              >
                {drives.length === 0 ? (
                  <option value="">
                    No active drives
                  </option>
                ) : (
                  drives.map(
                    (drive) => (
                      <option
                        key={drive.id}
                        value={String(
                          drive.id
                        )}
                      >
                        {drive.companyName ||
                          drive.company ||
                          drive.company_name ||
                          "Company"}{" "}
                        {drive.driveName
                          ? `· ${drive.driveName}`
                          : ""}
                      </option>
                    )
                  )
                )}
              </select>
            </div>
          </div>
        </section>

        <section className="teacher-kpi-grid compact">
          <KpiCard
            title="Total Students"
            value={
              loadingSummary
                ? "—"
                : summary.totalStudents
            }
            subtitle={`${className} · Section ${section}`}
            change={
              group === "All"
                ? "Groups 1 + 2"
                : `Group ${group}`
            }
            icon="♙"
            type="rose"
          />

          <KpiCard
            title="Registered"
            value={
              loadingSummary
                ? "—"
                : summary.registered
            }
            subtitle={
              selectedDriveCompany
            }
            change="Registration received"
            icon="✓"
            type="green"
          />

          <KpiCard
            title="Not Registered"
            value={
              loadingSummary
                ? "—"
                : summary.notRegistered
            }
            subtitle="Need follow-up"
            change="Pending registrations"
            icon="!"
            type="orange"
          />
        </section>

        <section className="teacher-panel company-detail-panel">
          <div className="company-detail-header">
            <div className="drive-icon large">
              {selectedDriveCompany
                .charAt(0)
                .toUpperCase()}
            </div>

            <div>
              <span className="panel-label">
                SELECTED COMPANY
              </span>

              <h2>
                {selectedDriveCompany}
              </h2>

              <p>
                {selectedDriveRole}
              </p>
            </div>

            <span className="active-badge">
              {selectedDrive?.status ||
                "Active"}
            </span>
          </div>

          <div className="company-details-grid">
            <InfoItem
              label="Package / CTC"
              value={
                selectedDrivePackage
              }
            />

            <InfoItem
              label="Eligibility"
              value={
                selectedDriveEligibility
              }
            />

            <InfoItem
              label="Registration Deadline"
              value={
                selectedDriveDeadline
              }
            />

            <InfoItem
              label="Class Scope"
              value={`${className} · Section ${section} · ${
                group === "All"
                  ? "Groups 1 + 2"
                  : `Group ${group}`
              }`}
            />
          </div>
        </section>

        <section className="teacher-panel">
          <div className="panel-header">
            <div>
              <span className="panel-label">
                STUDENT STATUS
              </span>

              <h2>
                {selectedDriveCompany} · Section{" "}
                {section}
              </h2>
            </div>

            <strong className="large-percentage">
              {summary.percentage}%
            </strong>
          </div>

          {loadingStudents ||
          loadingSummary ? (
            <LoadingState text="Updating registration status..." />
          ) : (
            <StudentTable
              students={
                displayedStudents
              }
              selectedDrive={
                selectedDrive
              }
              getRegisteredState={
                getStudentRegisteredState
              }
            />
          )}
        </section>
      </>
    );

  // -----------------------------------------------------
  // NOTIFICATIONS
  // -----------------------------------------------------

  const renderNotifications =
    () => (
      <section className="teacher-panel">
        <div className="panel-header">
          <div>
            <span className="panel-label">
              UPDATES
            </span>

            <h2>
              Placement Notifications
            </h2>
          </div>
        </div>

        {recentActivity.length ===
        0 ? (
          <div className="empty-state">
            No recent notifications available.
          </div>
        ) : (
          <div className="notification-list">
            {recentActivity.map(
              (
                item,
                index
              ) => (
                <div
                  className="notification-row"
                  key={
                    item.id ||
                    item.applicationId ||
                    index
                  }
                >
                  <div className="notification-icon">
                    {item.icon ||
                      "•"}
                  </div>

                  <div>
                    <strong>
                      {item.title ||
                        item.message ||
                        "Placement notification"}
                    </strong>

                    {item.description && (
                      <p>
                        {
                          item.description
                        }
                      </p>
                    )}

                    <span>
                      {item.time ||
                        item.createdAt ||
                        item.created_at ||
                        ""}
                    </span>
                  </div>
                </div>
              )
            )}
          </div>
        )}
      </section>
    );

  // -----------------------------------------------------
  // SETTINGS
  // -----------------------------------------------------

  const renderSettings = () => (
    <section className="teacher-panel">
      <div className="panel-header">
        <div>
          <span className="panel-label">
            PROFILE
          </span>

          <h2>
            Teacher / Mentor Profile
          </h2>
        </div>
      </div>

      <div className="profile-settings">
        <div className="profile-avatar">
          {teacherInitials}
        </div>

        <div>
          <strong>
            {teacherName}
          </strong>

          <span>
            Teacher / Mentor
            {teacher.teacherId
              ? ` · ${teacher.teacherId}`
              : ""}
          </span>

          {teacher.department && (
            <span>
              Department:{" "}
              {teacher.department}
            </span>
          )}
        </div>
      </div>

      <div className="mentor-assignment">
        <span className="panel-label">
          CURRENT VIEW
        </span>

        <div className="assignment-grid">
          <InfoItem
            label="Class"
            value={className}
          />

          <InfoItem
            label="Section"
            value={section}
          />

          <InfoItem
            label="Group"
            value={
              group === "All"
                ? "Groups 1 + 2"
                : `Group ${group}`
            }
          />
        </div>
      </div>
    </section>
  );

  // -----------------------------------------------------
  // CURRENT PAGE
  // -----------------------------------------------------

  const renderCurrentPage =
    () => {
      switch (activeMenu) {
        case "My Students":
          return renderStudents();

        case "Placement Drives":
          return renderDrives();

        case "Registration Tracking":
          return renderRegistrationTracking();

        case "Notifications":
          return renderNotifications();

        case "Settings":
          return renderSettings();

        case "Dashboard":
        default:
          return renderDashboard();
      }
    };

  // -----------------------------------------------------
  // RETURN
  // -----------------------------------------------------

  return (
    <div className="teacher-dashboard">

      {/* ===================================================
          SIDEBAR
      =================================================== */}

      <aside className="teacher-sidebar">
        <div className="teacher-brand">
          <div className="teacher-brand-logo">
            CP
          </div>

          <div>
            <h2>
              CPMS
            </h2>

            <span>
              Teacher Portal
            </span>
          </div>
        </div>

        <div className="teacher-menu-label">
          TEACHER MENU
        </div>

        <nav className="teacher-navigation">
          {menuItems.map(
            (item) => (
              <button
                type="button"
                key={item.name}
                className={`teacher-menu-item ${
                  activeMenu ===
                  item.name
                    ? "active"
                    : ""
                }`}
                onClick={() =>
                  setActiveMenu(
                    item.name
                  )
                }
              >
                <span className="teacher-menu-icon">
                  {item.icon}
                </span>

                <span className="teacher-menu-text">
                  {item.name}
                </span>
              </button>
            )
          )}
        </nav>

        <div className="teacher-sidebar-footer">
          <div className="teacher-help-card">
            <div className="help-icon">
              ?
            </div>

            <div>
              <strong>
                Need Help?
              </strong>

              <span>
                Contact Placement Cell
              </span>
            </div>
          </div>

          <button
            type="button"
            className="teacher-logout"
            onClick={handleLogout}
          >
            <span>
              ↪
            </span>

            Logout
          </button>
        </div>
      </aside>

      {/* ===================================================
          MAIN
      =================================================== */}

      <main className="teacher-main">
        <header className="teacher-header">
          <div className="teacher-heading">
            <span className="teacher-eyebrow">
              {currentHeader.eyebrow}
            </span>

            <h1 className="teacher-gradient-title">
  {currentHeader.title}
</h1>
            <p>
              {currentHeader.description}
            </p>
          </div>

          <div className="teacher-header-actions">
            <button
              type="button"
              className="teacher-notification"
              onClick={() =>
                setActiveMenu(
                  "Notifications"
                )
              }
              title="Notifications"
            >
              ♢

              <span className="notification-indicator" />
            </button>

            <div className="teacher-user">
              <div className="teacher-user-avatar">
                {teacherInitials}
              </div>

              <div className="teacher-user-info">
                <strong>
                  {teacherName}
                </strong>

                <span>
                  Teacher / Mentor
                </span>
              </div>

              <span className="teacher-user-arrow">
                ▾
              </span>
            </div>
          </div>
        </header>

        {error && (
          <div className="api-error">
            <span>
              !
            </span>

            <div>
              <strong>
                Live data connection issue
              </strong>

              <p>
                {error}
              </p>
            </div>

            <button
              type="button"
              onClick={() =>
                setError("")
              }
            >
              ×
            </button>
          </div>
        )}

        <div className="teacher-content">
          {renderCurrentPage()}
        </div>
      </main>

      {/* ===================================================
          STYLES
      =================================================== */}

      <style>{`
        * {
          box-sizing: border-box;
        }

        body {
          margin: 0;
        }

        .teacher-dashboard {
          min-height: 100vh;
          display: flex;
          background: #faf7f8;
          color: #2d2025;
          font-family:
            Inter,
            -apple-system,
            BlinkMacSystemFont,
            "Segoe UI",
            sans-serif;
        }

        .teacher-sidebar {
          width: 270px;
          min-height: 100vh;
          background: #21151a;
          color: white;
          padding: 24px 16px;
          position: sticky;
          top: 0;
          height: 100vh;
          display: flex;
          flex-direction: column;
          flex-shrink: 0;
        }

        .teacher-brand {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 5px 9px 30px;
        }

        .teacher-brand-logo {
          width: 45px;
          height: 45px;
          border-radius: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(
            135deg,
            #b8325e,
            #e05d82
          );
          color: white;
          font-size: 15px;
          font-weight: 900;
          box-shadow:
            0 10px 25px
            rgba(184, 50, 94, .25);
        }

        .teacher-brand h2 {
          margin: 0;
          font-size: 20px;
        }

        .teacher-brand span {
          display: block;
          color: #c8abb5;
          font-size: 10px;
          margin-top: 2px;
        }

        .teacher-menu-label {
          color: #8e707a;
          padding: 0 13px 10px;
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 1.3px;
        }

        .teacher-navigation {
          display: flex;
          flex-direction: column;
          gap: 5px;
        }

        .teacher-menu-item {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 12px;
          border: 0;
          background: transparent;
          color: #dbcbd0;
          padding: 11px 13px;
          border-radius: 10px;
          cursor: pointer;
          text-align: left;
          font-size: 12px;
          transition: .2s ease;
        }

        .teacher-menu-item:hover {
          background: #35242b;
          color: white;
          transform: translateX(2px);
        }

        .teacher-menu-item.active {
          background:
            linear-gradient(
              90deg,
              #b8325e,
              #d94f79
            );
          color: white;
          box-shadow:
            0 8px 20px
            rgba(184, 50, 94, .18);
        }

        .teacher-menu-icon {
          width: 22px;
          text-align: center;
          font-size: 14px;
        }

        .teacher-menu-text {
          flex: 1;
        }

        .teacher-sidebar-footer {
          margin-top: auto;
        }

        .teacher-help-card {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 12px;
          border-radius: 13px;
          background: #2b1d23;
          border: 1px solid #47313a;
          margin-bottom: 11px;
        }

        .help-icon {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #3a2630;
          font-weight: 800;
        }

        .teacher-help-card strong {
          display: block;
          font-size: 10px;
        }

        .teacher-help-card span {
          display: block;
          color: #c8abb5;
          margin-top: 3px;
          font-size: 8px;
        }

        .teacher-logout {
          width: 100%;
          border: 1px solid #4a333b;
          background: transparent;
          color: #dbcbd0;
          border-radius: 10px;
          padding: 10px;
          font-size: 11px;
          cursor: pointer;
        }

        .teacher-logout:hover {
          background: #35242b;
          color: white;
        }

        .teacher-main {
          flex: 1;
          min-width: 0;
          padding: 30px 34px 50px;
        }

        .teacher-content {
          width: 100%;
          animation:
            teacherChildEnter .2s ease;
        }

        @keyframes teacherChildEnter {
          from {
            opacity: 0;
            transform:
              translateY(5px);
          }

          to {
            opacity: 1;
            transform:
              translateY(0);
          }
        }

        .teacher-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 20px;
          margin-bottom: 22px;
        }

        .teacher-eyebrow {
          color: #9b7f88;
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 1.4px;
        }

        .teacher-heading h1 {
          margin: 6px 0 0;
          color: #2d2025;
          font-size: 29px;
          letter-spacing: -.8px;
        }

        .teacher-heading p {
          margin: 7px 0 0;
          color: #806a72;
          font-size: 12px;
        }

        .teacher-header-actions {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .teacher-notification {
          width: 42px;
          height: 42px;
          border: 1px solid #eadde1;
          background: white;
          border-radius: 11px;
          cursor: pointer;
          position: relative;
          color: #604c55;
          font-size: 17px;
        }

        .notification-indicator {
          position: absolute;
          right: 8px;
          top: 7px;
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #e24d76;
        }

        .teacher-user {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 7px 10px 7px 7px;
          border: 1px solid #eadde1;
          background: white;
          border-radius: 13px;
        }

        .teacher-user-avatar {
          width: 38px;
          height: 38px;
          border-radius: 11px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #f8dce6;
          color: #aa2953;
          font-size: 10px;
          font-weight: 900;
        }

        .teacher-user-info strong {
          display: block;
          font-size: 10px;
          max-width: 180px;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .teacher-user-info span {
          display: block;
          color: #a08991;
          margin-top: 2px;
          font-size: 8px;
        }

        .teacher-user-arrow {
          color: #a08991;
          font-size: 10px;
        }

        .api-error {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          padding: 12px 14px;
          margin-bottom: 18px;
          border: 1px solid #f1c8d3;
          background: #fff4f7;
          border-radius: 12px;
          color: #8f2f50;
        }

        .api-error > span {
          width: 24px;
          height: 24px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          background: #f8dce6;
          font-weight: 900;
          font-size: 11px;
        }

        .api-error strong {
          display: block;
          font-size: 9px;
        }

        .api-error p {
          margin: 3px 0 0;
          font-size: 8px;
          line-height: 1.5;
          word-break: break-word;
        }

        .api-error button {
          margin-left: auto;
          border: 0;
          background: transparent;
          color: #8f2f50;
          cursor: pointer;
          font-size: 16px;
        }

        .teacher-panel {
          background: white;
          border: 1px solid #eadfe3;
          border-radius: 18px;
          padding: 22px;
          box-shadow:
            0 7px 25px
            rgba(52, 27, 37, .035);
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
          color: #a18991;
          font-size: 8px;
          font-weight: 800;
          letter-spacing: 1.2px;
        }

        .panel-header h2 {
          margin: 5px 0 0;
          color: #302127;
          font-size: 17px;
        }

        .mentor-badge,
        .header-count {
          padding: 6px 10px;
          border-radius: 20px;
          background: #f8e1e9;
          color: #ad2f57;
          font-size: 8px;
          font-weight: 800;
        }

        .live-label {
          color: #18835a;
          font-size: 8px;
          font-weight: 800;
        }

        .selector-grid {
          display: grid;
          grid-template-columns:
            1.2fr .85fr .85fr 1.2fr;
          gap: 13px;
        }

        .input-group {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .input-group label,
        .filter-item label {
          color: #8d757d;
          font-size: 8px;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: .7px;
        }

        .input-group select,
        .filter-item select {
          width: 100%;
          border: 1px solid #e5d7dc;
          background: #fff;
          color: #3a2930;
          border-radius: 9px;
          padding: 10px 11px;
          font-size: 10px;
          outline: none;
        }

        .input-group select:focus,
        .filter-item select:focus {
          border-color: #cf5a7d;
        }

        .teacher-kpi-grid {
          display: grid;
          grid-template-columns:
            repeat(4, 1fr);
          gap: 16px;
          margin-bottom: 20px;
        }

        .teacher-kpi-grid.compact {
          grid-template-columns:
            repeat(3, 1fr);
        }

        .teacher-kpi-card {
          background: white;
          border: 1px solid #eadfe3;
          border-radius: 17px;
          padding: 19px;
          box-shadow:
            0 7px 25px
            rgba(52, 27, 37, .035);
          border-left: 4px solid transparent;
        }

        .teacher-kpi-card.rose {
          border-left-color: #b8325e;
        }

        .teacher-kpi-card.green {
          border-left-color: #16935b;
        }

        .teacher-kpi-card.orange {
          border-left-color: #d88a16;
        }

        .teacher-kpi-card.purple {
          border-left-color: #8058ba;
        }

        .teacher-kpi-top {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
        }

        .teacher-kpi-top span {
          display: block;
          color: #654f58;
          font-size: 10px;
          font-weight: 700;
        }

        .teacher-kpi-top small {
          display: block;
          color: #a08991;
          font-size: 8px;
          margin-top: 4px;
        }

        .teacher-kpi-icon {
          width: 36px;
          height: 36px;
          border-radius: 10px;
          display: flex;
          justify-content: center;
          align-items: center;
          font-size: 15px;
          background: #f9f1f4;
        }

        .teacher-kpi-card.rose
        .teacher-kpi-icon {
          background: #f8dce6;
          color: #ad2f57;
        }

        .teacher-kpi-card.green
        .teacher-kpi-icon {
          background: #dcf5e8;
          color: #178252;
        }

        .teacher-kpi-card.orange
        .teacher-kpi-icon {
          background: #fff0d2;
          color: #aa6d10;
        }

        .teacher-kpi-card.purple
        .teacher-kpi-icon {
          background: #ece2f6;
          color: #744aac;
        }

        .teacher-kpi-bottom {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          margin-top: 18px;
        }

        .teacher-kpi-bottom strong {
          color: #302127;
          font-size: 27px;
        }

        .teacher-kpi-bottom span {
          color: #3b9873;
          font-size: 8px;
          font-weight: 800;
          text-align: right;
        }

        .teacher-two-grid {
          display: grid;
          grid-template-columns:
            1fr 1fr;
          gap: 20px;
        }

        .company-details-grid {
          display: grid;
          grid-template-columns:
            repeat(2, 1fr);
          gap: 10px;
        }

        .info-item {
          min-width: 0;
          padding: 11px;
          background: #fff9fb;
          border: 1px solid #f0e2e6;
          border-radius: 10px;
        }

        .info-item span {
          display: block;
          color: #a08a92;
          font-size: 7px;
          text-transform: uppercase;
          font-weight: 800;
          letter-spacing: .5px;
        }

        .info-item strong {
          display: block;
          margin-top: 4px;
          color: #433139;
          font-size: 9px;
          line-height: 1.45;
          overflow-wrap: anywhere;
        }

        .selection-context {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-top: 12px;
        }

        .selection-context span {
          padding: 6px 8px;
          border-radius: 20px;
          background: #f7edf1;
          color: #7f6870;
          font-size: 7px;
        }

        .large-percentage {
          color: #b8325e;
          font-size: 23px;
        }

        .progress-track {
          height: 10px;
          background: #f0e6e9;
          border-radius: 20px;
          overflow: hidden;
        }

        .progress-fill {
          height: 100%;
          background:
            linear-gradient(
              90deg,
              #b8325e,
              #df6a8c
            );
          border-radius: 20px;
          transition: width .25s ease;
        }

        .progress-stats {
          display: grid;
          grid-template-columns:
            repeat(3, 1fr);
          gap: 8px;
          margin-top: 15px;
        }

        .progress-stats div {
          text-align: center;
          padding: 9px 5px;
          background: #fff9fb;
          border: 1px solid #f0e2e6;
          border-radius: 10px;
        }

        .progress-stats strong {
          display: block;
          font-size: 15px;
          color: #38272e;
        }

        .progress-stats span {
          display: block;
          margin-top: 3px;
          color: #9a838b;
          font-size: 7px;
        }

        .primary-btn {
          width: 100%;
          margin-top: 14px;
          border: 0;
          background: #b8325e;
          color: white;
          border-radius: 9px;
          padding: 10px;
          font-size: 8px;
          font-weight: 800;
          cursor: pointer;
        }

        .primary-btn:hover {
          background: #a72c54;
        }

        .candidate-list {
          display: flex;
          flex-direction: column;
        }

        .candidate-row {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 11px 0;
          border-top: 1px solid #f0e7ea;
        }

        .candidate-row:first-child {
          border-top: 0;
        }

        .candidate-avatar {
          width: 35px;
          height: 35px;
          border-radius: 10px;
          background: #f8dce6;
          color: #ad2f57;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 9px;
          font-weight: 800;
          flex-shrink: 0;
        }

        .candidate-info {
          flex: 1;
          min-width: 0;
        }

        .candidate-info strong {
          display: block;
          font-size: 10px;
        }

        .candidate-info span {
          display: block;
          color: #a08a92;
          margin-top: 3px;
          font-size: 8px;
        }

        .mini-status {
          padding: 5px 8px;
          border-radius: 20px;
          font-size: 7px;
          font-weight: 800;
          white-space: nowrap;
        }

        .mini-status.registered {
          background: #dcf5e8;
          color: #178252;
        }

        .mini-status.pending {
          background: #fff0d2;
          color: #aa6d10;
        }

        .filter-bar {
          display: flex;
          align-items: flex-end;
          gap: 14px;
          margin-bottom: 17px;
        }

        .filter-item {
          width: 150px;
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .search-box {
          flex: 1;
          display: flex;
          align-items: center;
          gap: 7px;
          border: 1px solid #e5d7dc;
          background: white;
          border-radius: 9px;
          padding: 0 11px;
          height: 37px;
        }

        .search-box span {
          color: #a18a92;
          font-size: 16px;
        }

        .search-box input {
          border: 0;
          outline: 0;
          flex: 1;
          font-size: 10px;
          color: #3a2930;
          min-width: 0;
        }

        .table-wrapper {
          overflow-x: auto;
        }

        .student-table {
          min-width: 1120px;
          display: grid;
          grid-template-columns:
            1.45fr .9fr .55fr .55fr .9fr .9fr 1.4fr;
          gap: 12px;
          align-items: center;
        }

        .student-table.header {
          padding: 9px 0;
          color: #a08a92;
          font-size: 8px;
          font-weight: 800;
          text-transform: uppercase;
          border-bottom: 1px solid #efe5e8;
        }

        .student-table.row {
          padding: 12px 0;
          border-bottom: 1px solid #f0e7ea;
          color: #5d4a52;
          font-size: 9px;
        }

        .student-table.row:last-child {
          border-bottom: 0;
        }

        .student-name-cell {
          display: flex;
          align-items: center;
          gap: 9px;
          min-width: 0;
        }

        .student-name-cell > div:last-child {
          min-width: 0;
        }

        .student-name-cell strong {
          display: block;
          color: #33242a;
          font-size: 10px;
        }

        .student-name-cell span {
          display: block;
          color: #a08991;
          margin-top: 3px;
          font-size: 8px;
        }

        .avatar {
          width: 34px;
          height: 34px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #f8dce6;
          color: #ad2f57;
          font-size: 9px;
          font-weight: 800;
          flex-shrink: 0;
        }

        .group-text {
          font-weight: 800;
          color: #b8325e;
        }

        .cgpa {
          color: #b8325e;
        }

        .status-badge {
          width: fit-content;
          padding: 5px 8px;
          border-radius: 20px;
          font-size: 7px;
          font-weight: 800;
          white-space: nowrap;
        }

        .status-badge.registered {
          background: #dcf5e8;
          color: #178252;
        }

        .status-badge.pending {
          background: #fff0d2;
          color: #aa6d10;
        }

        .empty-state {
          padding: 35px 10px;
          text-align: center;
          color: #9a838b;
          font-size: 10px;
        }

        .empty-state.compact {
          padding: 20px 10px;
        }

        .drive-cards {
          display: grid;
          grid-template-columns:
            repeat(3, 1fr);
          gap: 14px;
        }

        .drive-card {
          border: 1px solid #eadfe3;
          background: #fffafb;
          border-radius: 15px;
          padding: 16px;
          transition: .2s ease;
        }

        .drive-card.selected {
          border-color: #d76888;
          box-shadow:
            0 0 0 3px
            rgba(216, 104, 136, .08);
        }

        .drive-card:hover {
          transform: translateY(-2px);
        }

        .drive-card-head {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
        }

        .drive-icon {
          width: 36px;
          height: 36px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #f8e1e9;
          color: #ad2f57;
          font-weight: 900;
        }

        .drive-icon.large {
          width: 42px;
          height: 42px;
          font-size: 15px;
        }

        .drive-card h3 {
          margin: 13px 0 3px;
          font-size: 13px;
          color: #302127;
        }

        .drive-card > p {
          margin: 0;
          font-size: 9px;
          color: #8c767e;
        }

        .drive-card-info {
          display: flex;
          justify-content: space-between;
          margin-top: 16px;
          padding-top: 11px;
          border-top: 1px solid #efe3e7;
        }

        .drive-card-info span {
          color: #9b858d;
          font-size: 7px;
        }

        .drive-card-info strong {
          color: #4c3941;
          font-size: 8px;
        }

        .active-badge {
          width: fit-content;
          padding: 5px 8px;
          border-radius: 20px;
          background: #dcf5e8;
          color: #178252;
          font-size: 7px;
          font-weight: 800;
        }

        .outline-btn {
          width: 100%;
          margin-top: 14px;
          border: 1px solid #edcad6;
          background: white;
          color: #b8325e;
          border-radius: 9px;
          padding: 9px;
          font-size: 8px;
          font-weight: 800;
          cursor: pointer;
        }

        .outline-btn:hover {
          background: #fff4f7;
        }

        .tracking-controls {
          display: grid;
          grid-template-columns:
            1.1fr .8fr .8fr 1.3fr;
          gap: 14px;
        }

        .company-detail-header {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 18px;
        }

        .company-detail-header > div:nth-child(2) {
          flex: 1;
          min-width: 0;
        }

        .company-detail-header h2 {
          margin: 5px 0 2px;
          font-size: 18px;
        }

        .company-detail-header p {
          margin: 0;
          color: #927b84;
          font-size: 9px;
        }

        .activity-list,
        .notification-list {
          display: flex;
          flex-direction: column;
        }

        .activity-row,
        .notification-row {
          display: flex;
          gap: 11px;
          padding: 12px 0;
          border-top: 1px solid #f0e7ea;
        }

        .activity-row:first-child,
        .notification-row:first-child {
          border-top: 0;
        }

        .activity-icon,
        .notification-icon {
          width: 33px;
          height: 33px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #f8dce6;
          color: #ad2f57;
          font-weight: 900;
          font-size: 12px;
          flex-shrink: 0;
        }

        .activity-row strong,
        .notification-row strong {
          display: block;
          font-size: 9px;
        }

        .activity-row p,
        .notification-row p {
          margin: 3px 0;
          color: #64748b;
          font-size: 8px;
          line-height: 1.45;
        }

        .activity-row span,
        .notification-row span {
          color: #a08991;
          font-size: 7px;
        }

        .profile-settings {
          display: flex;
          align-items: center;
          gap: 13px;
          padding: 15px;
          background: #fff8fa;
          border: 1px solid #efe0e5;
          border-radius: 13px;
        }

        .profile-avatar {
          width: 48px;
          height: 48px;
          border-radius: 14px;
          display: flex;
          justify-content: center;
          align-items: center;
          background: #f8dce6;
          color: #ad2f57;
          font-size: 11px;
          font-weight: 900;
        }

        .profile-settings strong {
          display: block;
          font-size: 12px;
        }

        .profile-settings span {
          display: block;
          color: #927b84;
          font-size: 8px;
          margin-top: 3px;
        }

        .mentor-assignment {
          margin-top: 18px;
          padding-top: 18px;
          border-top: 1px solid #f0e7ea;
        }

        .assignment-grid {
          display: grid;
          grid-template-columns:
            repeat(3, 1fr);
          gap: 10px;
          margin-top: 10px;
        }

        .loading-state {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          min-height: 100px;
          color: #927b84;
          font-size: 9px;
        }

        .loading-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #c65374;
          animation:
            pulse .9s ease-in-out infinite;
        }

        @keyframes pulse {
          0%, 100% {
            opacity: .25;
            transform: scale(.8);
          }

          50% {
            opacity: 1;
            transform: scale(1);
          }
        }

        @media (max-width: 1200px) {
          .teacher-kpi-grid {
            grid-template-columns:
              repeat(2, 1fr);
          }

          .teacher-kpi-grid.compact {
            grid-template-columns:
              repeat(3, 1fr);
          }

          .selector-grid,
          .tracking-controls {
            grid-template-columns:
              repeat(2, 1fr);
          }

          .drive-cards {
            grid-template-columns:
              1fr 1fr;
          }

          .teacher-two-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 900px) {
          .teacher-sidebar {
            width: 78px;
            padding: 20px 10px;
          }

          .teacher-brand h2,
          .teacher-brand span,
          .teacher-menu-label,
          .teacher-menu-text,
          .teacher-help-card,
          .teacher-logout {
            display: none;
          }

          .teacher-brand {
            justify-content: center;
            padding-bottom: 25px;
          }

          .teacher-menu-item {
            justify-content: center;
            padding: 13px;
          }

          .teacher-main {
            padding: 22px;
          }

          .company-details-grid,
          .assignment-grid {
            grid-template-columns:
              1fr 1fr;
          }
        }

        @media (max-width: 650px) {
          .teacher-header {
            flex-direction: column;
          }

          .teacher-header-actions {
            width: 100%;
          }

          .teacher-user {
            margin-left: auto;
          }

          .teacher-kpi-grid,
          .teacher-kpi-grid.compact,
          .selector-grid,
          .tracking-controls,
          .drive-cards,
          .company-details-grid,
          .progress-stats,
          .assignment-grid {
            grid-template-columns: 1fr;
          }

          .filter-bar {
            flex-direction: column;
            align-items: stretch;
          }

          .filter-item {
            width: 100%;
          }

          .company-detail-header {
            flex-wrap: wrap;
          }
        }
      `}</style>
    </div>
  );
}

/* =====================================================
   KPI CARD
===================================================== */

function KpiCard({
  title,
  value,
  subtitle,
  change,
  icon,
  type,
}) {
  return (
    <div
      className={`teacher-kpi-card ${type}`}
    >
      <div className="teacher-kpi-top">
        <div>
          <span>
            {title}
          </span>

          <small>
            {subtitle}
          </small>
        </div>

        <div className="teacher-kpi-icon">
          {icon}
        </div>
      </div>

      <div className="teacher-kpi-bottom">
        <strong>
          {value}
        </strong>

        <span>
          {change}
        </span>
      </div>
    </div>
  );
}

/* =====================================================
   INFO ITEM
===================================================== */

function InfoItem({
  label,
  value,
}) {
  return (
    <div className="info-item">
      <span>
        {label}
      </span>

      <strong>
        {value || "—"}
      </strong>
    </div>
  );
}

/* =====================================================
   STUDENT STATUS PANEL
===================================================== */

function StudentStatusPanel({
  title,
  label,
  students,
  status,
  emptyText,
}) {
  return (
    <div className="teacher-panel">
      <div className="panel-header">
        <div>
          <span className="panel-label">
            {label}
          </span>

          <h2>
            {title}
          </h2>
        </div>

        <span
          className={`mini-status ${status}`}
        >
          {students.length}
        </span>
      </div>

      {students.length === 0 ? (
        <div className="empty-state compact">
          {emptyText}
        </div>
      ) : (
        <div className="candidate-list">
          {students
            .slice(0, 6)
            .map(
              (
                student,
                index
              ) => {
                const name =
                  student.name ||
                  student.fullName ||
                  "Student";

                const rollNo =
                  student.rollNo ||
                  student.rollNumber ||
                  student.studentCode ||
                  student.studentId ||
                  "—";

                const studentGroup =
                  student.group ||
                  student.groupNumber ||
                  student.group_no ||
                  "—";

                const initials =
                  name
                    .split(" ")
                    .filter(Boolean)
                    .map(
                      (part) =>
                        part[0]
                    )
                    .join("")
                    .slice(
                      0,
                      2
                    )
                    .toUpperCase();

                return (
                  <div
                    className="candidate-row"
                    key={
                      student.id ||
                      student.studentId ||
                      student.student_id ||
                      rollNo ||
                      index
                    }
                  >
                    <div className="candidate-avatar">
                      {initials}
                    </div>

                    <div className="candidate-info">
                      <strong>
                        {name}
                      </strong>

                      <span>
                        {rollNo} · Group{" "}
                        {studentGroup}
                      </span>
                    </div>

                    <span
                      className={`mini-status ${status}`}
                    >
                      {status ===
                      "registered"
                        ? "Registered"
                        : "Pending"}
                    </span>
                  </div>
                );
              }
            )}
        </div>
      )}
    </div>
  );
}

/* =====================================================
   STUDENT TABLE
===================================================== */

function StudentTable({
  students,
  selectedDrive,
  getRegisteredState,
}) {
  return (
    <div className="table-wrapper">
      <div className="student-table header">
        <span>
          Student
        </span>

        <span>
          Roll No.
        </span>

        <span>
          Group
        </span>

        <span>
          CGPA
        </span>

        <span>Portal Account</span>
        <span>Drive Registration</span>
        <span>Eligibility</span>
      </div>

      {students.map(
        (
          student,
          index
        ) => {
          const name =
            student.name ||
            student.fullName ||
            "Student";

          const rollNo =
            student.rollNo ||
            student.rollNumber ||
            student.studentCode ||
            student.studentId ||
            student.student_id ||
            "—";

          const group =
            student.group ||
            student.groupNumber ||
            student.groupNo ||
            student.group_no ||
            "—";

          const cgpa =
            student.cgpa ??
            student.CGPA ??
            "—";

          const registered =
            getRegisteredState(
              student
            );

          const initials =
            name
              .split(" ")
              .filter(Boolean)
              .map(
                (part) =>
                  part[0]
              )
              .join("")
              .slice(0, 2)
              .toUpperCase();

          return (
            <div
              className="student-table row"
              key={
                student.id ||
                student.studentId ||
                student.student_id ||
                rollNo ||
                index
              }
            >
              <div className="student-name-cell">
                <div className="avatar">
                  {initials}
                </div>

                <div>
                  <strong>
                    {name}
                  </strong>

                  <span>
                    {student.branch ||
                      student.department ||
                      "—"}

                    {student.semester
                      ? ` · Sem ${student.semester}`
                      : ""}
                  </span>
                </div>
              </div>

              <span>
                {rollNo}
              </span>

              <span className="group-text">
                {group}
              </span>

              <strong className="cgpa">
                {cgpa}
              </strong>

              <span className={`status-badge ${student.accountRegistered ? "registered" : "pending"}`}>
                {student.accountRegistered ? "✓ Account Created" : "✕ Not Signed Up"}
              </span>
              <span className={`status-badge ${registered ? "registered" : "pending"}`}>
                {registered ? `✓ ${student.applicationStatus || "Applied"}` : "✕ Not Applied"}
              </span>
              <span className={`status-badge ${student.eligible ? "registered" : "pending"}`} title={student.eligibilityReason || "Select a drive to view eligibility"}>
                {selectedDrive ? (student.eligible ? "✓ Eligible" : "✕ Not Eligible") : "Select drive"}
                {selectedDrive && student.eligibilityReason ? <small style={{display:"block",fontSize:8,whiteSpace:"normal"}}>{student.eligibilityReason}</small> : null}
              </span>
            </div>
          );
        }
      )}

      {students.length === 0 && (
        <div className="empty-state">
          No student records returned for
          this class, section and group.
        </div>
      )}
    </div>
  );
}

/* =====================================================
   LOADING
===================================================== */

function LoadingState({
  text,
}) {
  return (
    <div className="loading-state">
      <span className="loading-dot" />

      <span>
        {text}
      </span>
    </div>
  );
}

export default TeacherDashboard;