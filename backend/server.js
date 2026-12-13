
const express = require("express");
const cors = require("cors");
require("dotenv").config();

// =====================================================
// DATABASE
// =====================================================

const db = require("./db");

// =====================================================
// IMPORT ROUTES
// =====================================================

const authRoutes = require("./routes/authRoutes");
const adminRoutes = require("./routes/adminRoutes");
const teacherRoutes = require("./routes/teacherRoutes");
const placementRoutes = require("./routes/placementRoutes");
const compatRoutes = require("./routes/compatRoutes");
const interviewRoutes = require("./routes/interviewRoutes");
const studentProfileRoutes = require("./routes/studentProfileRoutes");

// =====================================================
// CREATE EXPRESS APP
// =====================================================

const app = express();

// =====================================================
// CORS CONFIGURATION
// =====================================================

const allowedOrigins = [
  "http://localhost:5173",
  "http://127.0.0.1:5173",
];

app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      return callback(new Error("Origin not allowed by CORS"));
    },
    credentials: true,
    methods: [
      "GET",
      "POST",
      "PUT",
      "PATCH",
      "DELETE",
      "OPTIONS",
    ],
    allowedHeaders: [
      "Content-Type",
      "Authorization",
    ],
  })
);

// Body parser
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// =====================================================
// HEALTH CHECK
// =====================================================

app.get("/api/health", async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT 1 AS connected"
    );

    res.json({
      success: true,
      message: "CPMS backend and MySQL are connected",
      database: process.env.DB_NAME,
      result: rows[0],
    });
  } catch (error) {
    console.error("Health check error:", error);

    res.status(500).json({
      success: false,
      message: "Database connection failed",
      error: error.message,
    });
  }
});

// =====================================================
// API ROUTES
// =====================================================

// Authentication
app.use("/api/auth", authRoutes);

// Admin
app.use("/api/admin", adminRoutes);

// Teacher and Mentor
app.use("/api/teacher", teacherRoutes);
app.use("/api/mentor", teacherRoutes);

// Placement Drives
app.use("/api/placement-drives", placementRoutes);
app.use("/api/mentor/drives", placementRoutes);

// Interview APIs
app.use("/api/interviews", interviewRoutes);

// Compatibility APIs
app.use("/api", compatRoutes);

// Student Profile APIs
app.use("/api/student", studentProfileRoutes);

// =====================================================
// STATIC FILES
// =====================================================

app.use(
  "/uploads",
  express.static("uploads")
);

// =====================================================
// ROOT ROUTE
// =====================================================

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "CPMS Backend is running",
  });
});

// =====================================================
// 404 HANDLER
// =====================================================

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "API route not found",
    path: req.originalUrl,
  });
});

// =====================================================
// ERROR HANDLER
// =====================================================

app.use((err, req, res, next) => {
  console.error("Server error:", err);

  res.status(500).json({
    success: false,
    message: err.message || "Internal server error",
  });
});

// =====================================================
// START SERVER
// =====================================================

const PORT = process.env.PORT || 5000;

app.listen(PORT, async () => {
  console.log(
    `CPMS server running on http://localhost:${PORT}`
  );

  try {
    const connection = await db.getConnection();

    console.log(
      "MySQL database connected successfully"
    );

    connection.release();
  } catch (error) {
    console.error(
      "MySQL connection failed:",
      error.message
    );
  }
});

module.exports = app;
