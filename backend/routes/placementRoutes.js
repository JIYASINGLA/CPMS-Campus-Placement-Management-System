
const express = require("express");
const router = express.Router();
const db = require("../db");

// GET ALL PLACEMENT DRIVES
router.get("/", async (req, res) => {
  try {
    const status = req.query.status;

    let sql = `
      SELECT
        pd.drive_id AS id,
        pd.company_id AS companyId,
        c.company_name AS company,
        pd.job_role AS role,
        pd.ctc AS package,
        pd.eligibility AS eligibility,
        pd.registration_deadline AS deadline,
        pd.status AS status
      FROM placement_drives pd
      LEFT JOIN companies c
        ON c.company_id = pd.company_id
    `;

    const params = [];

    if (status) {
      sql += ` WHERE LOWER(pd.status) = LOWER(?)`;
      params.push(status);
    }

    sql += ` ORDER BY pd.registration_deadline ASC`;

    const [rows] = await db.query(sql, params);

    res.status(200).json({
      success: true,
      drives: rows,
    });
  } catch (error) {
    console.error("Placement drives error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to load placement drives",
    });
  }
});

module.exports = router;
