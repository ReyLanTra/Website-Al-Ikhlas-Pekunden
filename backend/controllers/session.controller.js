const db = require("../config/db");

exports.forceLogout = (req, res) => {
  if (req.user.role !== "high_admin") {
    return res.sendStatus(403);
  }

  const { sessionId } = req.params;

  db.query(
    "DELETE FROM admin_sessions WHERE id=?",
    [sessionId],
    () => res.json({ success: true })
  );
};