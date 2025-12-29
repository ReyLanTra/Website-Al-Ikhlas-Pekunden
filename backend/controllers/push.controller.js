const db = require("../config/db");

exports.subscribe = (req, res) => {
  const { endpoint, keys } = req.body;

  db.query(
    "INSERT INTO push_subscribers (endpoint, p256dh, auth, role) VALUES (?,?,?,?)",
    [endpoint, keys.p256dh, keys.auth, req.user.role]
  );

  res.json({ success: true });
};