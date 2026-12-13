
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

const PlacementContext = createContext(null);

const API_BASE =
  import.meta.env.VITE_API_URL || "http://localhost:5000";

// Safely read JSON responses.
const readResponse = async (response) => {
  const text = await response.text();

  try {
    return text ? JSON.parse(text) : {};
  } catch {
    return {
      message: text || "Invalid server response.",
    };
  }
};

// Normalize application data returned by the backend.
const normalizeApplication = (application) => ({
  id:
    application.id ??
    application.application_id ??
    application.applicationId,

  studentId:
    application.studentId ??
    application.student_id,

  studentName:
    application.studentName ??
    application.student_name ??
    "",

  studentEmail:
    application.studentEmail ??
    application.student_email ??
    "",

  driveId:
    application.driveId ??
    application.drive_id,

  company:
    application.company ??
    application.company_name ??
    "",

  role:
    application.role ??
    application.job_role ??
    "",

  package:
    application.package ??
    application.ctc ??
    "",

  appliedDate:
    application.appliedDate ??
    application.applied_at ??
    "",

  status:
    application.status ??
    application.application_status ??
    "Applied",

  location:
    application.location ??
    "",

  appliedVia:
    application.appliedVia ??
    "Campus Placement Drive",

  nextStep:
    application.nextStep ??
    "Application Review",

  description:
    application.description ??
    "",

  skills: Array.isArray(application.skills)
    ? application.skills
    : [],
});

// Normalize interview data returned by MySQL.
const normalizeInterview = (interview) => ({
  ...interview,

  id:
    interview.id ??
    interview.interview_id ??
    interview.interviewId,

  applicationId:
    interview.applicationId ??
    interview.application_id,

  studentId:
    interview.studentId ??
    interview.student_id,

  studentName:
    interview.studentName ??
    interview.student_name ??
    "",

  company:
    interview.company ??
    interview.company_name ??
    "",

  role:
    interview.role ??
    interview.job_role ??
    "",

  date:
    interview.date ??
    interview.interview_date ??
    "",

  time:
    interview.time ??
    interview.interview_time ??
    "",

  mode:
    interview.mode ??
    "Online",

  meetingLink:
    interview.meetingLink ??
    interview.meeting_link ??
    interview.location ??
    "",

  round:
    interview.round ??
    "Technical Interview",

  status:
    interview.status ??
    "Scheduled",
});

export const PlacementProvider = ({ children }) => {
  // =====================================================
  // CURRENT USER
  // =====================================================

  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("currentUser");

    if (!storedUser) {
      setCurrentUser(null);
      return;
    }

    try {
      setCurrentUser(JSON.parse(storedUser));
    } catch (error) {
      console.error("Invalid currentUser:", error);
      setCurrentUser(null);
    }
  }, []);

  // =====================================================
  // PLACEMENT DRIVES
  // =====================================================

  const [drives, setDrives] = useState([]);
  const [drivesLoading, setDrivesLoading] = useState(false);

  // =====================================================
  // APPLICATIONS
  // =====================================================

  const [applications, setApplications] = useState([]);
  const [applicationsLoading, setApplicationsLoading] =
    useState(false);

  // =====================================================
  // INTERVIEWS
  // =====================================================

  const [interviews, setInterviews] = useState([]);
  const [interviewsLoading, setInterviewsLoading] =
    useState(false);

  // =====================================================
  // SELECTED STUDENTS
  // =====================================================

  const [selectedStudents, setSelectedStudents] = useState([]);

  // =====================================================
  // NOTIFICATIONS
  // =====================================================

  const [notifications, setNotifications] = useState([]);

  // =====================================================
  // LOAD PLACEMENT DRIVES
  // =====================================================

  
const loadDrives = useCallback(async () => {
  try {
    setDrivesLoading(true);

    const response = await fetch(
      `${API_BASE}/api/placement-drives`
    );

    const data = await readResponse(response);

    if (!response.ok) {
      throw new Error(
        data.message || "Failed to load placement drives."
      );
    }

    const backendDrives = Array.isArray(data)
      ? data
      : data.drives || [];

    const parseArray = (value) => {
      if (Array.isArray(value)) return value;

      if (typeof value === "string") {
        try {
          const parsed = JSON.parse(value);
          if (Array.isArray(parsed)) return parsed;
        } catch {
          return value
            .split(",")
            .map((item) => item.trim())
            .filter(Boolean);
        }
      }

      return [];
    };

    const normalizedDrives = backendDrives.map((drive) => ({
      ...drive,

      id:
        drive.id ??
        drive.drive_id ??
        drive.driveId,

      company:
        drive.company ??
        drive.company_name ??
        drive.companyName ??
        drive.name ??
        "Company",

      companyLogo:
        drive.companyLogo ??
        drive.company_logo ??
        drive.logo_url ??
        drive.logo ??
        "",

      role:
        drive.role ??
        drive.job_role ??
        drive.jobRole ??
        "Not specified",

      package:
        drive.package ??
        drive.ctc ??
        drive.salary ??
        "Not specified",

      location:
        drive.location ??
        drive.job_location ??
        drive.jobLocation ??
        "Campus",

      type:
        drive.type ??
        drive.drive_type ??
        drive.employment_type ??
        "Full Time",

      deadline:
        drive.deadline ??
        drive.registration_deadline ??
        "",

      eligibility:
        drive.eligibility_status ??
        drive.eligibilityStatus ??
        drive.eligibility ??
        "",

      isEligible:
        drive.is_eligible ??
        drive.isEligible ??
        null,

      minCgpa:
        drive.minCgpa ??
        drive.minCGPA ??
        drive.min_cgpa ??
        drive.minimum_cgpa ??
        "",

      branches: parseArray(
        drive.branches ??
        drive.eligible_branches ??
        drive.eligibleBranches
      ),

      skills: parseArray(
        drive.skills ??
        drive.required_skills ??
        drive.requiredSkills
      ),

      description:
        drive.description ??
        drive.job_description ??
        drive.jobDescription ??
        "",

      status:
        drive.status ??
        "Active",

      applied: false,
    }));

    setDrives((previousDrives) =>
      normalizedDrives.map((drive) => ({
        ...drive,
        applied: previousDrives.some(
          (previous) =>
            Number(previous.id) === Number(drive.id) &&
            previous.applied === true
        ),
      }))
    );
  } catch (error) {
    console.error("Placement drive loading error:", error);
    setDrives([]);
  } finally {
    setDrivesLoading(false);
  }
}, []);


  // =====================================================
  // LOAD STUDENT APPLICATIONS
  // =====================================================

  const loadStudentApplications = useCallback(
    async (studentId) => {
      if (!studentId) {
        setApplications([]);
        return;
      }

      try {
        setApplicationsLoading(true);

        const response = await fetch(
          `${API_BASE}/api/applications/student/${studentId}`
        );

        const data = await readResponse(response);

        if (!response.ok) {
          throw new Error(
            data.message || "Failed to load applications."
          );
        }

        const backendApplications = Array.isArray(data)
          ? data
          : data.applications || [];

        const normalizedApplications =
          backendApplications.map(normalizeApplication);

        setApplications(normalizedApplications);

        // Mark drives for which this student has applied.
        setDrives((previousDrives) =>
          previousDrives.map((drive) => ({
            ...drive,
            applied: normalizedApplications.some(
              (application) =>
                Number(application.driveId) === Number(drive.id)
            ),
          }))
        );
      } catch (error) {
        console.error(
          "Student applications loading error:",
          error
        );

        setApplications([]);
      } finally {
        setApplicationsLoading(false);
      }
    },
    []
  );

  // =====================================================
  // LOAD STUDENT INTERVIEWS
  // =====================================================

  const loadStudentInterviews = useCallback(
    async (studentId) => {
      if (!studentId) {
        setInterviews([]);
        return;
      }

      try {
        setInterviewsLoading(true);

        const response = await fetch(
          `${API_BASE}/api/interviews/student/${studentId}`
        );

        const data = await readResponse(response);

        if (!response.ok) {
          throw new Error(
            data.message || "Failed to load interviews."
          );
        }

        const backendInterviews = Array.isArray(data)
          ? data
          : data.interviews || [];

        setInterviews(
          backendInterviews.map(normalizeInterview)
        );
      } catch (error) {
        console.error(
          "Student interviews loading error:",
          error
        );

        setInterviews([]);
      } finally {
        setInterviewsLoading(false);
      }
    },
    []
  );

  // =====================================================
  // LOAD ALL STUDENT DATA
  // =====================================================

  useEffect(() => {
    loadDrives();
  }, [loadDrives]);

  useEffect(() => {
    if (!currentUser?.studentId) {
      setApplications([]);
      setInterviews([]);
      return;
    }

    loadStudentApplications(currentUser.studentId);
    loadStudentInterviews(currentUser.studentId);
  }, [
    currentUser,
    loadStudentApplications,
    loadStudentInterviews,
  ]);

  // =====================================================
  // CREATE PLACEMENT DRIVE
  // =====================================================

  const createDrive = async (driveData) => {
    // Existing frontend-only behavior.
    const newDrive = {
      id: Date.now(),
      ...driveData,
      status: "Active",
      applied: false,
    };

    setDrives((previous) => [
      ...previous,
      newDrive,
    ]);

    return newDrive;
  };

  // =====================================================
  // DELETE DRIVE
  // =====================================================

  const deleteDrive = async (driveId) => {
    // Existing frontend-only behavior.
    setDrives((previous) =>
      previous.filter(
        (drive) => Number(drive.id) !== Number(driveId)
      )
    );
  };

  // =====================================================
  // ADD NOTIFICATION
  // =====================================================

  const addNotification = (userId, title, message) => {
    const notification = {
      id: Date.now(),
      userId,
      title,
      message,
      date: new Date().toLocaleString("en-IN"),
      read: false,
    };

    setNotifications((previous) => [
      notification,
      ...previous,
    ]);

    return notification;
  };

  // =====================================================
  // APPLY TO DRIVE
  // =====================================================

  const applyToDrive = async (student, drive) => {
    const studentId =
      student?.id ??
      student?.studentId ??
      student?.student_id;

    if (!studentId || !drive?.id) {
      return {
        success: false,
        message: "Student or placement drive information is missing.",
      };
    }

    // Prevent duplicate application in frontend state.
    const alreadyApplied = applications.some(
      (application) =>
        Number(application.studentId) === Number(studentId) &&
        Number(application.driveId) === Number(drive.id)
    );

    if (alreadyApplied) {
      return {
        success: false,
        message: "You have already applied for this drive.",
      };
    }

    try {
      const response = await fetch(
        `${API_BASE}/api/applications`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            studentId,
            studentName: student.name,
            studentEmail: student.email,
            driveId: drive.id,
          }),
        }
      );

      const data = await readResponse(response);

      if (!response.ok || data.success === false) {
        return {
          success: false,
          message: data.message || "Application failed.",
        };
      }

      const backendApplication =
        data.application ||
        data.data ||
        data;

      const newApplication = normalizeApplication({
        ...backendApplication,

        studentId:
          backendApplication.studentId ??
          backendApplication.student_id ??
          studentId,

        studentName:
          backendApplication.studentName ??
          backendApplication.student_name ??
          student.name,

        studentEmail:
          backendApplication.studentEmail ??
          backendApplication.student_email ??
          student.email,

        driveId:
          backendApplication.driveId ??
          backendApplication.drive_id ??
          drive.id,

        company:
          backendApplication.company ??
          backendApplication.company_name ??
          drive.company,

        role:
          backendApplication.role ??
          backendApplication.job_role ??
          drive.role,

        package:
          backendApplication.package ??
          backendApplication.ctc ??
          drive.package,

        appliedDate:
          backendApplication.appliedDate ??
          backendApplication.applied_at ??
          new Date().toISOString(),

        status:
          backendApplication.status ??
          backendApplication.application_status ??
          "Applied",

        location:
          backendApplication.location ??
          drive.location,
      });

      if (!newApplication.id) {
        throw new Error(
          "Application was submitted, but the server did not return its ID."
        );
      }

      setApplications((previous) => [
        ...previous,
        newApplication,
      ]);

      setDrives((previous) =>
        previous.map((item) =>
          Number(item.id) === Number(drive.id)
            ? { ...item, applied: true }
            : item
        )
      );

      addNotification(
        studentId,
        "Application Submitted",
        `Your application for ${drive.company} - ${drive.role} has been submitted.`
      );

      return {
        success: true,
        application: newApplication,
      };
    } catch (error) {
      console.error("Apply to drive error:", error);

      return {
        success: false,
        message:
          error.message || "Unable to submit application.",
      };
    }
  };

  // =====================================================
  // UPDATE APPLICATION STATUS
  // =====================================================

  const updateApplicationStatus = (
    applicationId,
    newStatus
  ) => {
    setApplications((previous) =>
      previous.map((application) =>
        Number(application.id) === Number(applicationId)
          ? {
              ...application,
              status: newStatus,
            }
          : application
      )
    );
  };

  // =====================================================
  // SHORTLIST STUDENT
  // =====================================================

  const shortlistStudent = (applicationId) => {
    const application = applications.find(
      (item) => Number(item.id) === Number(applicationId)
    );

    if (!application) return;

    updateApplicationStatus(applicationId, "Shortlisted");

    addNotification(
      application.studentId,
      "Application Shortlisted",
      `Congratulations! You have been shortlisted for ${application.company}.`
    );
  };

  // =====================================================
  // REJECT APPLICATION
  // =====================================================

  const rejectApplication = (applicationId) => {
    const application = applications.find(
      (item) => Number(item.id) === Number(applicationId)
    );

    if (!application) return;

    updateApplicationStatus(applicationId, "Rejected");

    addNotification(
      application.studentId,
      "Application Update",
      `Your application for ${application.company} was not selected for the next round.`
    );
  };

  // =====================================================
  // SCHEDULE INTERVIEW - MYSQL API
  // =====================================================

  const scheduleInterview = async ({
    applicationId,
    date,
    time,
    mode,
    meetingLink,
    round,
  }) => {
    const application = applications.find(
      (item) => Number(item.id) === Number(applicationId)
    );

    if (!application) {
      return {
        success: false,
        message: "Application not found.",
      };
    }

    if (!date || !time || !mode) {
      return {
        success: false,
        message: "Please provide the interview date, time, and mode.",
      };
    }

    try {
      const response = await fetch(
        `${API_BASE}/api/interviews`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            applicationId: Number(applicationId),
            date,
            time,
            mode,
            meetingLink: meetingLink || "",
            round: round || "Technical Interview",
          }),
        }
      );

      const data = await readResponse(response);

      if (!response.ok || data.success === false) {
        return {
          success: false,
          message:
            data.message || "Unable to schedule interview.",
        };
      }

      const interviewData =
        data.interview ||
        data.data ||
        data;

      const newInterview = normalizeInterview({
        ...interviewData,

        applicationId:
          interviewData.applicationId ??
          interviewData.application_id ??
          applicationId,

        studentId:
          interviewData.studentId ??
          interviewData.student_id ??
          application.studentId,

        studentName:
          interviewData.studentName ??
          interviewData.student_name ??
          application.studentName,

        company:
          interviewData.company ??
          interviewData.company_name ??
          application.company,

        role:
          interviewData.role ??
          interviewData.job_role ??
          application.role,

        date:
          interviewData.date ??
          interviewData.interview_date ??
          date,

        time:
          interviewData.time ??
          interviewData.interview_time ??
          time,

        mode:
          interviewData.mode ??
          mode,

        meetingLink:
          interviewData.meetingLink ??
          interviewData.location ??
          meetingLink,

        round:
          interviewData.round ??
          round ??
          "Technical Interview",

        status:
          interviewData.status ??
          "Scheduled",
      });

      if (!newInterview.id) {
        throw new Error(
          "Interview was submitted, but the server did not return its ID."
        );
      }

      setInterviews((previous) => [
        ...previous,
        newInterview,
      ]);

      updateApplicationStatus(applicationId, "Interview");

      addNotification(
        application.studentId,
        "Interview Scheduled",
        `${application.company} interview scheduled on ${date} at ${time}.`
      );

      return {
        success: true,
        interview: newInterview,
      };
    } catch (error) {
      console.error("Schedule interview error:", error);

      return {
        success: false,
        message:
          error.message ||
          "Unable to schedule interview. Please try again.",
      };
    }
  };

  // =====================================================
  // SELECT STUDENT
  // =====================================================

  const selectStudent = (interview) => {
    const alreadySelected = selectedStudents.some(
      (student) =>
        Number(student.studentId) ===
          Number(interview.studentId) &&
        Number(student.applicationId) ===
          Number(interview.applicationId)
    );

    if (alreadySelected) return;

    const application = applications.find(
      (item) =>
        Number(item.id) === Number(interview.applicationId)
    );

    const selectedStudent = {
      id: Date.now(),

      studentId: interview.studentId,
      applicationId: interview.applicationId,

      studentName:
        interview.studentName ||
        application?.studentName ||
        "",

      company:
        interview.company ||
        application?.company ||
        "",

      role:
        interview.role ||
        application?.role ||
        "",

      package:
        application?.package ||
        "Not Available",

      selectedDate: new Date().toLocaleDateString(
        "en-IN",
        {
          day: "2-digit",
          month: "short",
          year: "numeric",
        }
      ),

      status: "Placed",
    };

    setSelectedStudents((previous) => [
      ...previous,
      selectedStudent,
    ]);

    addNotification(
      interview.studentId,
      "Congratulations!",
      `You have been selected by ${selectedStudent.company}.`
    );
  };

  // =====================================================
  // UPDATE INTERVIEW RESULT - MYSQL API
  // =====================================================

  const updateInterviewResult = async (
    interviewId,
    result
  ) => {
    const allowedResults = ["Selected", "Rejected"];

    if (!allowedResults.includes(result)) {
      return {
        success: false,
        message: "Invalid interview result.",
      };
    }

    const interview = interviews.find(
      (item) => Number(item.id) === Number(interviewId)
    );

    if (!interview) {
      return {
        success: false,
        message: "Interview not found.",
      };
    }

    try {
      const response = await fetch(
        `${API_BASE}/api/interviews/${interviewId}/result`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ result }),
        }
      );

      const data = await readResponse(response);

      if (!response.ok || data.success === false) {
        return {
          success: false,
          message:
            data.message || "Unable to update interview result.",
        };
      }

      // Update interview state only after backend success.
      setInterviews((previous) =>
        previous.map((item) =>
          Number(item.id) === Number(interviewId)
            ? {
                ...item,
                status: result,
              }
            : item
        )
      );

      // Update the related application.
      if (interview.applicationId) {
        updateApplicationStatus(
          interview.applicationId,
          result
        );
      }

      if (result === "Selected") {
        selectStudent(interview);
      } else {
        addNotification(
          interview.studentId,
          "Interview Result",
          `You were not selected by ${interview.company}.`
        );
      }

      return {
        success: true,
        message: `Interview result updated to ${result}.`,
      };
    } catch (error) {
      console.error("Update interview result error:", error);

      return {
        success: false,
        message:
          error.message ||
          "Unable to update interview result. Please try again.",
      };
    }
  };

  // =====================================================
  // MARK NOTIFICATION AS READ
  // =====================================================

  const markNotificationRead = (notificationId) => {
    setNotifications((previous) =>
      previous.map((notification) =>
        Number(notification.id) === Number(notificationId)
          ? {
              ...notification,
              read: true,
            }
          : notification
      )
    );
  };

  // =====================================================
  // GET STUDENT APPLICATIONS
  // =====================================================

  const getStudentApplications = (studentId) => {
    return applications.filter(
      (application) =>
        Number(application.studentId) === Number(studentId)
    );
  };

  // =====================================================
  // GET STUDENT INTERVIEWS
  // =====================================================

  const getStudentInterviews = (studentId) => {
    return interviews.filter(
      (interview) =>
        Number(interview.studentId) === Number(studentId)
    );
  };

  // =====================================================
  // GET STUDENT NOTIFICATIONS
  // =====================================================

  const getStudentNotifications = (studentId) => {
    return notifications.filter(
      (notification) =>
        Number(notification.userId) === Number(studentId)
    );
  };

  // =====================================================
  // DASHBOARD STATISTICS
  // =====================================================

  const getDashboardStats = (studentId = null) => {
    const studentApplications = studentId
      ? getStudentApplications(studentId)
      : applications;

    const studentInterviews = studentId
      ? getStudentInterviews(studentId)
      : interviews;

    const totalDrives = drives.length;

    const totalApplications = studentApplications.length;

    const shortlisted = studentApplications.filter(
      (application) => application.status === "Shortlisted"
    ).length;

    const interviewsCount = studentInterviews.length;

    const placed = selectedStudents.filter(
      (student) =>
        !studentId ||
        Number(student.studentId) === Number(studentId)
    ).length;

    return {
      totalDrives,
      totalApplications,
      shortlisted,
      interviews: interviewsCount,
      placed,
    };
  };

  // =====================================================
  // CONTEXT VALUE
  // =====================================================

  const value = {
    // Current user
    currentUser,

    // Data
    drives,
    applications,
    interviews,
    selectedStudents,
    notifications,

    // Loading
    drivesLoading,
    applicationsLoading,
    interviewsLoading,

    // Load functions
    loadDrives,
    loadStudentApplications,
    loadStudentInterviews,

    // Drive functions
    createDrive,
    deleteDrive,

    // Application functions
    applyToDrive,
    updateApplicationStatus,
    shortlistStudent,
    rejectApplication,

    // Interview functions
    scheduleInterview,
    updateInterviewResult,

    // Selection
    selectStudent,

    // Notifications
    addNotification,
    markNotificationRead,

    // Getters
    getStudentApplications,
    getStudentInterviews,
    getStudentNotifications,
    getDashboardStats,
  };

  return (
    <PlacementContext.Provider value={value}>
      {children}
    </PlacementContext.Provider>
  );
};

// =====================================================
// CUSTOM HOOK
// =====================================================

export const usePlacement = () => {
  const context = useContext(PlacementContext);

  if (!context) {
    throw new Error(
      "usePlacement must be used inside PlacementProvider"
    );
  }

  return context;
};
