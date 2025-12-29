const db = require("../config/db");

exports.getAllLogs = (req, res) => {
  if (req.user.role !== "high_admin") {
    return res.status(403).json({ message: "Forbidden" });
  }

  db.query(
    "SELECT * FROM admin_activity_logs ORDER BY created_at DESC",
    (err, rows) => {
      res.json(rows);
    }
  );
};