
const express = require("express");
const router = express.Router();

const db = require("../db");
const authMiddleware = require("../middleware/authMiddleware");

// Test student profile route
router.get("/test", authMiddleware, async (req, res) => {
  try {
    if (req.user.role !== "STUDENT") {
      return res.status(403).json({
        success: false,
        message: "Student access only"
      });
    }

    const [rows] = await db.query(
      `SELECT student_id AS studentId,
              name, email, phone, roll_no AS studentCode,
              branch, semester, section,
              group_no AS \`group\`,
              class_name AS className, cgpa
       FROM students
       WHERE student_id = ?
       LIMIT 1`,
      [req.user.id]
    );

    if (!rows.length) {
      return res.status(404).json({
        success: false,
        message: "Student not found"
      });
    }

    res.json({
      success: true,
      user: rows[0]
    });
  } catch (error) {
    console.error("Student profile test error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to load student profile"
    });
  }
});

module.exports = router;
