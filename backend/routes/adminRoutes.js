
const express = require("express");
const bcrypt = require("bcryptjs");
const db = require("../db");

const router = express.Router();

// GET ALL MENTORS
router.get("/mentors", async (req, res) => {
  try {
    const [mentors] = await db.query(`
      SELECT
        teacher_id AS id,
        teacher_id AS teacherId,
        teacher_code AS teacherCode,
        name,
        email,
        phone,
        department
      FROM teachers
      ORDER BY teacher_id DESC
    `);

    res.json({
      success: true,
      mentors
    });

  } catch (error) {
    console.error("Load mentors error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to load mentors"
    });
  }
});

// CREATE MENTOR
router.post("/mentors", async (req, res) => {
  try {
    const {
      name,
      teacherCode,
      email,
      password,
      phone,
      department
    } = req.body;

    if (!name || !teacherCode || !email || !password || !department) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required fields"
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 8 characters"
      });
    }

    const [existing] = await db.query(
      `SELECT teacher_id FROM teachers
       WHERE email = ? OR teacher_code = ?`,
      [email.trim().toLowerCase(), teacherCode.trim()]
    );

    if (existing.length) {
      return res.status(409).json({
        success: false,
        message: "Email or Teacher ID already exists"
      });
    }

    const hash = await bcrypt.hash(password, 10);

    const [result] = await db.query(
      `INSERT INTO teachers
       (name, email, department, teacher_code, phone, password_hash)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [
        name.trim(),
        email.trim().toLowerCase(),
        department.trim(),
        teacherCode.trim(),
        phone || null,
        hash
      ]
    );

    res.status(201).json({
      success: true,
      message: "Mentor created successfully",
      mentor: {
        id: result.insertId,
        teacherId: result.insertId,
        name,
        teacherCode,
        email,
        department,
        phone: phone || null
      }
    });

  } catch (error) {
    console.error("Create mentor error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to create mentor"
    });
  }
});

module.exports = router;
