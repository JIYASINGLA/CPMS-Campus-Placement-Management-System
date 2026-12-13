
const express = require("express");
const router = express.Router();
const db = require("../db");

const asyncRoute = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);

// =====================================================
// GET INTERVIEWS FOR A STUDENT
// GET /api/interviews/student/:studentId
// =====================================================

router.get("/student/:studentId", asyncRoute(async (req, res) => {
  const { studentId } = req.params;

  const [rows] = await db.query(
    `SELECT
       i.interview_id AS id,
       i.application_id AS applicationId,
       i.student_id AS studentId,
       i.drive_id AS driveId,
       i.company_name AS company,
       i.role,
       i.interview_date AS date,
       i.interview_time AS time,
       i.mode,
       i.location AS meetingLink,
       i.location,
       i.round,
       i.status,
       i.notes
     FROM interviews i
     WHERE i.student_id = ?
     ORDER BY i.interview_date ASC, i.interview_time ASC`,
    [studentId]
  );

  res.json({
    success: true,
    interviews: rows
  });
}));

// =====================================================
// SCHEDULE INTERVIEW
// POST /api/interviews
// =====================================================

router.post("/", asyncRoute(async (req, res) => {
  const {
    applicationId,
    date,
    time,
    mode,
    meetingLink,
    round
  } = req.body;

  if (!applicationId || !date || !time || !mode) {
    return res.status(400).json({
      success: false,
      message: "Application, date, time and mode are required."
    });
  }

  // Find the actual application, student and drive.
  const [applications] = await db.query(
    `SELECT
       a.application_id,
       a.student_id,
       a.drive_id,
       s.name AS studentName,
       c.company_name AS company,
       pd.job_role AS role
     FROM applications a
     JOIN students s ON s.student_id = a.student_id
     JOIN placement_drives pd ON pd.drive_id = a.drive_id
     JOIN companies c ON c.company_id = pd.company_id
     WHERE a.application_id = ?
     LIMIT 1`,
    [applicationId]
  );

  if (!applications.length) {
    return res.status(404).json({
      success: false,
      message: "Application not found."
    });
  }

  const application = applications[0];

  // Prevent duplicate interview scheduling for the same application.
  const [existing] = await db.query(
    `SELECT interview_id
     FROM interviews
     WHERE application_id = ?
     LIMIT 1`,
    [applicationId]
  );

  if (existing.length) {
    return res.status(409).json({
      success: false,
      message: "An interview is already scheduled for this application."
    });
  }

  const interviewRound = round || "Technical Interview";
  const link = meetingLink || null;

  const connection = await db.getConnection();

  try {
    await connection.beginTransaction();

    const [result] = await connection.query(
      `INSERT INTO interviews
       (
         application_id,
         student_id,
         drive_id,
         company_name,
         role,
         interview_date,
         interview_time,
         mode,
         location,
         round,
         status
       )
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        application.application_id,
        String(application.student_id),
        String(application.drive_id),
        application.company,
        application.role,
        date,
        time,
        mode,
        link,
        interviewRound,
        "Scheduled"
      ]
    );

    await connection.query(
      `UPDATE applications
       SET application_status = 'Interview'
       WHERE application_id = ?`,
      [applicationId]
    );

    await connection.commit();

    const [rows] = await db.query(
      `SELECT
         interview_id AS id,
         application_id AS applicationId,
         student_id AS studentId,
         drive_id AS driveId,
         company_name AS company,
         role,
         interview_date AS date,
         interview_time AS time,
         mode,
         location AS meetingLink,
         location,
         round,
         status,
         notes
       FROM interviews
       WHERE interview_id = ?`,
      [result.insertId]
    );

    res.status(201).json({
      success: true,
      message: "Interview scheduled successfully.",
      interview: {
        ...rows[0],
        studentName: application.studentName
      }
    });

  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
}));

// =====================================================
// UPDATE INTERVIEW RESULT
// PATCH /api/interviews/:id/result
// =====================================================

router.patch("/:id/result", asyncRoute(async (req, res) => {
  const { result } = req.body;

  const allowedResults = ["Selected", "Rejected"];

  if (!allowedResults.includes(result)) {
    return res.status(400).json({
      success: false,
      message: "Result must be Selected or Rejected."
    });
  }

  const connection = await db.getConnection();

  try {
    await connection.beginTransaction();

    const [interviews] = await connection.query(
      `SELECT interview_id, application_id
       FROM interviews
       WHERE interview_id = ?
       LIMIT 1`,
      [req.params.id]
    );

    if (!interviews.length) {
      await connection.rollback();

      return res.status(404).json({
        success: false,
        message: "Interview not found."
      });
    }

    const applicationId = interviews[0].application_id;

    await connection.query(
      `UPDATE interviews
       SET status = ?
       WHERE interview_id = ?`,
      [result, req.params.id]
    );

    if (applicationId) {
      await connection.query(
        `UPDATE applications
         SET application_status = ?
         WHERE application_id = ?`,
        [result, applicationId]
      );
    }

    await connection.commit();

    res.json({
      success: true,
      message: "Interview result updated successfully.",
      interviewId: Number(req.params.id),
      applicationId,
      status: result
    });

  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
}));

module.exports = router;
