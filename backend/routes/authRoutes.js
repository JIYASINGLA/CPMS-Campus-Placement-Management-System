const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const router = express.Router();
const db = require("../db");
function generateToken(user) {
  const secret = process.env.JWT_SECRET;

  if (!secret) {
    throw new Error("JWT_SECRET is not configured");
  }

  return jwt.sign(
    {
      id: user.id,
      role: user.role,
      email: user.email
    },
    secret,
    { expiresIn: "1d" }
  );
}
// =====================================================
// REGISTER
// =====================================================

router.post("/register", async (req, res) => {
  try {
    const {
      role,
      name,
      email,
      phone,
      password,

      // Student
      studentId,
      className,
      branch,
      semester,
      section,
      group,
      cgpa,

      // Teacher
      teacherId,
      department,
    } = req.body;

    const normalizedRole = String(role || "")
      .trim()
      .toUpperCase();

    // =================================================
    // COMMON VALIDATION
    // =================================================

    if (!normalizedRole) {
      return res.status(400).json({
        message: "Role is required",
      });
    }

    if (!["STUDENT", "TEACHER", "ADMIN"].includes(normalizedRole)) {
      return res.status(400).json({
        message: "Invalid registration role",
      });
    }

    if (!name?.trim()) {
      return res.status(400).json({
        message: "Full name is required",
      });
    }

    if (!email?.trim()) {
      return res.status(400).json({
        message: "Email is required",
      });
    }

    if (!phone?.trim()) {
      return res.status(400).json({
        message: "Phone number is required",
      });
    }

    if (!password) {
      return res.status(400).json({
        message: "Password is required",
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        message: "Password must be at least 8 characters long",
      });
    }

    const cleanName = name.trim();
    const cleanEmail = email.trim().toLowerCase();
    const cleanPhone = phone.trim();

    // =================================================
    // ADMIN REGISTER
    // =================================================
    // Admin accounts are NOT created from the public
    // registration form. They are created directly by
    // the Placement Officer / system administrator.

    if (normalizedRole === "ADMIN") {
      return res.status(403).json({
        message:
          "Admin accounts are created by the Placement Officer",
      });
    }

    // =================================================
    // STUDENT REGISTER
    // =================================================

    if (normalizedRole === "STUDENT") {
      if (!studentId?.trim()) {
        return res.status(400).json({
          message: "Student ID is required",
        });
      }

      if (!className?.trim()) {
        return res.status(400).json({
          message: "Class/course is required",
        });
      }

      if (!branch?.trim()) {
        return res.status(400).json({
          message: "Branch is required",
        });
      }

      if (
        semester === undefined ||
        semester === null ||
        semester === ""
      ) {
        return res.status(400).json({
          message: "Semester is required",
        });
      }

      if (!section?.trim()) {
        return res.status(400).json({
          message: "Section is required",
        });
      }

      if (!group?.trim()) {
        return res.status(400).json({
          message: "Group is required",
        });
      }

      if (
        cgpa === undefined ||
        cgpa === null ||
        cgpa === "" ||
        Number.isNaN(Number(cgpa)) ||
        Number(cgpa) < 0 ||
        Number(cgpa) > 10
      ) {
        return res.status(400).json({
          message:
            "Please provide a valid CGPA between 0 and 10",
        });
      }

      const cleanStudentId = studentId.trim();

      // -----------------------------------------------
      // Check email
      // -----------------------------------------------

      const [emailExists] = await db.query(
        `
        SELECT student_id
        FROM students
        WHERE email = ?
        LIMIT 1
        `,
        [cleanEmail]
      );

      if (emailExists.length > 0) {
        return res.status(409).json({
          message:
            "An account with this email already exists",
        });
      }

      // -----------------------------------------------
      // Check student ID
      // -----------------------------------------------

      const [studentExists] = await db.query(
        `
        SELECT student_id
        FROM students
        WHERE roll_no = ?
        LIMIT 1
        `,
        [cleanStudentId]
      );

      if (studentExists.length > 0) {
        return res.status(409).json({
          message: "This Student ID already exists",
        });
      }

      // -----------------------------------------------
      // Hash password
      // -----------------------------------------------

      const passwordHash = await bcrypt.hash(password, 10);

      // -----------------------------------------------
      // Insert student
      // -----------------------------------------------

      const [result] = await db.query(
        `
        INSERT INTO students
        (
          name,
          roll_no,
          branch,
          semester,
          section,
          group_no,
          class_name,
          cgpa,
          email,
          phone,
          password_hash
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `,
        [
          cleanName,
          cleanStudentId,
          branch.trim(),
          Number(semester),
          section.trim(),
          group.trim(),
          className.trim(),
          Number(cgpa),
          cleanEmail,
          cleanPhone,
          passwordHash,
        ]
      );

      return res.status(201).json({
        success: true,
        message:
          "Student account created successfully",

        user: {
          studentId: result.insertId,
          studentCode: cleanStudentId,
          name: cleanName,
          email: cleanEmail,
          phone: cleanPhone,
          className: className.trim(),
          branch: branch.trim(),
          semester: Number(semester),
          section: section.trim(),
          group: group.trim(),
          cgpa: Number(cgpa),
          role: "STUDENT",
        },
      });
    }

    // =================================================
    // TEACHER REGISTER
    // =================================================

    if (normalizedRole === "TEACHER") {
      if (!teacherId?.trim()) {
        return res.status(400).json({
          message: "Teacher ID is required",
        });
      }

      if (!department?.trim()) {
        return res.status(400).json({
          message: "Department is required",
        });
      }

      const cleanTeacherCode = teacherId.trim();
      const cleanDepartment = department.trim();

      // -----------------------------------------------
      // Check email
      // -----------------------------------------------

      const [emailExists] = await db.query(
        `
        SELECT teacher_id
        FROM teachers
        WHERE email = ?
        LIMIT 1
        `,
        [cleanEmail]
      );

      if (emailExists.length > 0) {
        return res.status(409).json({
          message:
            "An account with this email already exists",
        });
      }

      // -----------------------------------------------
      // Check teacher code
      // -----------------------------------------------

      const [teacherCodeExists] =
        await db.query(
          `
          SELECT teacher_id
          FROM teachers
          WHERE teacher_code = ?
          LIMIT 1
          `,
          [cleanTeacherCode]
        );

      if (teacherCodeExists.length > 0) {
        return res.status(409).json({
          message:
            "This Teacher ID already exists",
        });
      }

      // -----------------------------------------------
      // Hash password
      // -----------------------------------------------

      const passwordHash = await bcrypt.hash(password, 10);

      // -----------------------------------------------
      // Insert teacher
      // -----------------------------------------------

      const [result] = await db.query(
        `
        INSERT INTO teachers
        (
          teacher_code,
          name,
          email,
          phone,
          password_hash,
          department
        )
        VALUES (?, ?, ?, ?, ?, ?)
        `,
        [
          cleanTeacherCode,
          cleanName,
          cleanEmail,
          cleanPhone,
          passwordHash,
          cleanDepartment,
        ]
      );

      return res.status(201).json({
        success: true,
        message:
          "Teacher account created successfully",

        user: {
          teacherId: result.insertId,
          teacherCode: cleanTeacherCode,
          name: cleanName,
          email: cleanEmail,
          phone: cleanPhone,
          department: cleanDepartment,
          role: "TEACHER",
        },
      });
    }

    // =================================================
    // FALLBACK
    // =================================================

    return res.status(400).json({
      message: "Invalid registration role",
    });
  } catch (error) {
    console.error(
      "POST /api/auth/register error:",
      error
    );

    return res.status(500).json({
      success: false,
      message: "Account creation failed",
      error: error.message,
    });
  }
});

// =====================================================
// LOGIN
// =====================================================

router.post("/login", async (req, res) => {
  try {
    const {
      email,
      password,
      role,
    } = req.body;

    // =================================================
    // COMMON VALIDATION
    // =================================================

    if (!email?.trim()) {
      return res.status(400).json({
        message: "Email is required",
      });
    }

    if (!password) {
      return res.status(400).json({
        message: "Password is required",
      });
    }

    if (!role) {
      return res.status(400).json({
        message: "Role is required",
      });
    }

    const normalizedRole = String(role)
      .trim()
      .toUpperCase();

    const cleanEmail = email.trim().toLowerCase();

    // =================================================
    // TEACHER LOGIN
    // =================================================

    if (normalizedRole === "TEACHER") {
      const [rows] = await db.query(
        `
        SELECT
          teacher_id AS teacherId,
          teacher_code AS teacherCode,
          name,
          email,
          phone,
          password_hash AS passwordHash,
          department
        FROM teachers
        WHERE email = ?
        LIMIT 1
        `,
        [cleanEmail]
      );

      if (rows.length === 0) {
        return res.status(404).json({
          message: "Teacher account not found",
        });
      }

      const teacher = rows[0];

      // Safety check
      if (!teacher.passwordHash) {
        return res.status(500).json({
          message:
            "Teacher password is not configured correctly",
        });
      }

      const validPassword =
        await bcrypt.compare(
          password,
          teacher.passwordHash
        );

      if (!validPassword) {
        return res.status(401).json({
          message: "Incorrect email or password",
        });
      }
const token = generateToken({
  id: teacher.teacherId,
  role: "TEACHER",
  email: teacher.email
});
      return res.json({
  success: true,
  message: "Login successful",
  token,
  user: {
    teacherId: teacher.teacherId,
    teacherCode: teacher.teacherCode,
    name: teacher.name,
    email: teacher.email,
    phone: teacher.phone,
    department: teacher.department,
    role: "TEACHER"
  }
});
    }

    // =================================================
    // STUDENT LOGIN
    // =================================================

    if (normalizedRole === "STUDENT") {
      const [rows] = await db.query(
        `
        SELECT
          student_id AS studentId,
          name,
          email,
          phone,
          roll_no AS studentCode,
          branch,
          semester,
          section,
          group_no AS \`group\`,
          class_name AS className,
          cgpa,
          password_hash AS passwordHash
        FROM students
        WHERE email = ?
        LIMIT 1
        `,
        [cleanEmail]
      );

      if (rows.length === 0) {
        return res.status(404).json({
          message: "Student account not found",
        });
      }

      const student = rows[0];

      // Safety check
      if (!student.passwordHash) {
        return res.status(500).json({
          message:
            "Student password is not configured correctly",
        });
      }

      const validPassword =
        await bcrypt.compare(
          password,
          student.passwordHash
        );

      if (!validPassword) {
        return res.status(401).json({
          message: "Incorrect email or password",
        });
      }
const token = generateToken({
  id: student.studentId,
  role: "STUDENT",
  email: student.email
});
      return res.json({
  success: true,
  message: "Login successful",
  token,
  user: {
    studentId: student.studentId,
    studentCode: student.studentCode,
    name: student.name,
    email: student.email,
    phone: student.phone,
    branch: student.branch,
    semester: student.semester,
    section: student.section,
    group: student.group,
    className: student.className,
    cgpa: student.cgpa,
    role: "STUDENT"
  }
});
    }

    // =================================================
    // ADMIN LOGIN
    // =================================================

    if (normalizedRole === "ADMIN") {
      const [rows] = await db.query(
        `
        SELECT
          admin_id AS adminId,
          name,
          email,
          phone,
          password_hash AS passwordHash,
          role
        FROM admins
        WHERE email = ?
        LIMIT 1
        `,
        [cleanEmail]
      );

      if (rows.length === 0) {
        return res.status(404).json({
          message: "Admin account not found",
        });
      }

      const admin = rows[0];

      // Safety check
      if (!admin.passwordHash) {
        return res.status(500).json({
          message:
            "Admin password is not configured correctly",
        });
      }

      const validPassword =
        await bcrypt.compare(
          password,
          admin.passwordHash
        );

      if (!validPassword) {
        return res.status(401).json({
          message: "Incorrect email or password",
        });
      }
      const token = generateToken({
  id: admin.adminId,
  role: "ADMIN",
  email: admin.email
});

      return res.json({
        success: true,
        message: "Login successful",

        user: {
          adminId: admin.adminId,
          name: admin.name,
          email: admin.email,
          phone: admin.phone,
          role: "ADMIN",
        },
      });
    }

    // =================================================
    // UNSUPPORTED ROLE
    // =================================================

    return res.status(400).json({
      message: "Unsupported role",
    });
  } catch (error) {
    console.error(
      "POST /api/auth/login error:",
      error
    );

    return res.status(500).json({
      success: false,
      message: "Login failed",
      error: error.message,
    });
  }
});

module.exports = router;