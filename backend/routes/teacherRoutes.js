const express = require("express");
const router = express.Router();
const db = require("../db");

// =====================================================
// GET LOGGED-IN TEACHER
// Temporary: teacherId comes from query parameter.
// =====================================================

router.get("/me", async (req, res) => {
  try {
    const teacherId = Number(req.query.teacherId);

    if (!teacherId) {
      return res.status(400).json({
        message: "teacherId is required",
      });
    }

    const [rows] = await db.query(
      `
      SELECT
        teacher_id AS teacherId,
        name,
        email,
        department
      FROM teachers
      WHERE teacher_id = ?
      LIMIT 1
      `,
      [teacherId]
    );

    if (rows.length === 0) {
      return res.status(404).json({
        message: "Teacher not found",
      });
    }

    res.json({
      success: true,
      teacher: rows[0],
    });

  } catch (error) {
    console.error("GET /teacher/me error:", error);

    res.status(500).json({
      message: "Failed to load teacher profile",
    });
  }
});

// =====================================================
// GET STUDENTS
// Dynamic by class, section, group and selected drive
// =====================================================

router.get("/students", async (req, res) => {
  try {
    const {
      className,
      section,
      group = "All",
      driveId,
    } = req.query;

    if (!className || !section) {
      return res.status(400).json({
        message: "className and section are required",
      });
    }

    const params = [];

    let sql = `
      SELECT
        s.student_id AS id,
        s.student_id AS studentId,
        s.name,
        s.roll_no AS rollNo,
        s.branch,
        s.semester,
        s.section,
        s.group_no AS \`group\`,
        s.cgpa
    `;

    // -------------------------------------------------
    // Registration status for selected drive
    // -------------------------------------------------

    if (driveId) {
      sql += `,
        CASE
          WHEN a.application_id IS NOT NULL THEN TRUE
          ELSE FALSE
        END AS registered,

        a.application_status AS applicationStatus,

        a.application_id AS applicationId
      `;
    } else {
      sql += `,
        FALSE AS registered,
        NULL AS applicationStatus,
        NULL AS applicationId
      `;
    }

    sql += `
      FROM students s
    `;

    if (driveId) {
      sql += `
        LEFT JOIN applications a
          ON a.student_id = s.student_id
         AND a.drive_id = ?
      `;

      params.push(Number(driveId));
    }

    sql += `
      WHERE s.class_name = ?
        AND s.section = ?
    `;

    params.push(className, section);

    if (group && group !== "All") {
      sql += `
        AND s.group_no = ?
      `;

      params.push(String(group));
    }

    sql += `
      ORDER BY s.roll_no ASC
    `;

    const [rows] = await db.query(sql, params);

    res.json({
      success: true,
      students: rows,
    });

  } catch (error) {
    console.error("GET /teacher/students error:", error);

    res.status(500).json({
      message: "Failed to load students",
    });
  }
});

// =====================================================
// GET REGISTRATION SUMMARY
// =====================================================

router.get("/registration-summary", async (req, res) => {
  try {
    const {
      driveId,
      className,
      section,
      group = "All",
    } = req.query;

    if (!driveId || !className || !section) {
      return res.status(400).json({
        message:
          "driveId, className and section are required",
      });
    }

    const params = [
      Number(driveId),
      className,
      section,
    ];

    let groupCondition = "";

    if (group && group !== "All") {
      groupCondition = `
        AND s.group_no = ?
      `;

      params.push(String(group));
    }

    const [rows] = await db.query(
      `
      SELECT
        COUNT(*) AS totalStudents,

        COUNT(
          DISTINCT a.application_id
        ) AS registered

      FROM students s

      LEFT JOIN applications a
        ON a.student_id = s.student_id
       AND a.drive_id = ?

      WHERE s.class_name = ?
        AND s.section = ?

      ${groupCondition}
      `,
      params
    );

    const result = rows[0] || {};

    const totalStudents = Number(result.totalStudents) || 0;

    const registered = Number(result.registered) || 0;

    const notRegistered = Math.max(
      totalStudents - registered,
      0
    );

    const percentage =
      totalStudents > 0
        ? Math.round(
            (registered / totalStudents) * 100
          )
        : 0;

    res.json({
      success: true,
      summary: {
        totalStudents,
        registered,
        notRegistered,
        percentage,
      },
    });

  } catch (error) {
    console.error(
      "GET /teacher/registration-summary error:",
      error
    );

    res.status(500).json({
      message:
        "Failed to load registration summary",
    });
  }
});

// =====================================================
// GET REGISTERED STUDENTS
// =====================================================

router.get("/registered-students", async (req, res) => {
  try {
    const {
      driveId,
      className,
      section,
      group = "All",
    } = req.query;

    if (!driveId || !className || !section) {
      return res.status(400).json({
        message:
          "driveId, className and section are required",
      });
    }

    const params = [
      Number(driveId),
      className,
      section,
    ];

    let groupCondition = "";

    if (group && group !== "All") {
      groupCondition = `
        AND s.group_no = ?
      `;

      params.push(String(group));
    }

    const [rows] = await db.query(
      `
      SELECT
        s.student_id AS id,
        s.name,
        s.roll_no AS rollNo,
        s.branch,
        s.semester,
        s.section,
        s.group_no AS \`group\`,
        s.cgpa,
        a.application_id AS applicationId,
        a.application_status AS applicationStatus,
        a.applied_at AS appliedAt

      FROM students s

      INNER JOIN applications a
        ON a.student_id = s.student_id
       AND a.drive_id = ?

      WHERE s.class_name = ?
        AND s.section = ?

      ${groupCondition}

      ORDER BY s.roll_no ASC
      `,
      params
    );

    res.json({
      success: true,
      students: rows,
    });

  } catch (error) {
    console.error(
      "GET /teacher/registered-students error:",
      error
    );

    res.status(500).json({
      message:
        "Failed to load registered students",
    });
  }
});

// =====================================================
// GET NOT REGISTERED STUDENTS
// =====================================================

router.get("/not-registered-students", async (req, res) => {
  try {
    const {
      driveId,
      className,
      section,
      group = "All",
    } = req.query;

    if (!driveId || !className || !section) {
      return res.status(400).json({
        message:
          "driveId, className and section are required",
      });
    }

    const params = [
      Number(driveId),
      className,
      section,
    ];

    let groupCondition = "";

    if (group && group !== "All") {
      groupCondition = `
        AND s.group_no = ?
      `;

      params.push(String(group));
    }

    const [rows] = await db.query(
      `
      SELECT
        s.student_id AS id,
        s.name,
        s.roll_no AS rollNo,
        s.branch,
        s.semester,
        s.section,
        s.group_no AS \`group\`,
        s.cgpa

      FROM students s

      LEFT JOIN applications a
        ON a.student_id = s.student_id
       AND a.drive_id = ?

      WHERE s.class_name = ?
        AND s.section = ?
        AND a.application_id IS NULL

      ${groupCondition}

      ORDER BY s.roll_no ASC
      `,
      params
    );

    res.json({
      success: true,
      students: rows,
    });

  } catch (error) {
    console.error(
      "GET /teacher/not-registered-students error:",
      error
    );

    res.status(500).json({
      message:
        "Failed to load pending students",
    });
  }
});

// =====================================================
// RECENT ACTIVITY
// =====================================================

router.get("/recent-activity", async (req, res) => {
  try {
    const {
      driveId,
      className,
      section,
      group = "All",
    } = req.query;

    if (!driveId || !className || !section) {
      return res.json({
        success: true,
        activities: [],
      });
    }

    const params = [
      Number(driveId),
      className,
      section,
    ];

    let groupCondition = "";

    if (group && group !== "All") {
      groupCondition = `
        AND s.group_no = ?
      `;

      params.push(String(group));
    }

    const [rows] = await db.query(
      `
      SELECT
        a.application_id AS id,

        CONCAT(
          s.name,
          ' registered for the placement drive'
        ) AS title,

        CONCAT(
          c.company_name,
          ' · ',
          pd.job_role
        ) AS description,

        a.applied_at AS createdAt,

        CASE
          WHEN a.application_status IS NULL
          THEN 'Applied'
          ELSE a.application_status
        END AS applicationStatus

      FROM applications a

      INNER JOIN students s
        ON s.student_id = a.student_id

      INNER JOIN placement_drives pd
        ON pd.drive_id = a.drive_id

      INNER JOIN companies c
        ON c.company_id = pd.company_id

      WHERE a.drive_id = ?
        AND s.class_name = ?
        AND s.section = ?

      ${groupCondition}

      ORDER BY a.applied_at DESC
      LIMIT 10
      `,
      params
    );

    const activities = rows.map((row) => ({
      id: row.id,
      icon: "✓",
      title: row.title,
      description: row.description,
      time: row.createdAt,
      applicationStatus: row.applicationStatus,
    }));

    res.json({
      success: true,
      activities,
    });

  } catch (error) {
    console.error(
      "GET /teacher/recent-activity error:",
      error
    );

    res.json({
      success: true,
      activities: [],
    });
  }
});

module.exports = router;