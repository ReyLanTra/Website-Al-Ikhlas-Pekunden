const db = require("../config/db");

function logActivity(req, action) {
  if (!req.user) return;

  const admin_id = req.user.id;
  const admin_email = req.user.email;
  const role = req.user.role;
  const ip =
    req.headers["x-forwarded-for"] ||
    req.socket.remoteAddress ||
    "-";

  db.query(
    `INSERT INTO admin_activity_logs 
     (admin_id, admin_email, role, action, ip_address)
     VALUES (?,?,?,?,?)`,
    [admin_id, admin_email, role, action, ip]
  );
}

module.exports = { logActivity };