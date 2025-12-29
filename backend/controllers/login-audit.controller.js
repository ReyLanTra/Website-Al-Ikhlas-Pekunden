const geoService = require("../services/geo.service");
const db = require("../config/db");

exports.recordLogin = async (req, res) => {
  const user = req.user;
  const ip = req.headers["x-forwarded-for"] || req.socket.remoteAddress;

  const geo = await geoService.lookup(ip);

  const data = {
    user_id: user.id,
    role: user.role,
    ip,
    geo,
    device: req.body
  };

  await db.query(
    `INSERT INTO login_audit 
     (user_id, role, ip, geo, device_json)
     VALUES (?, ?, ?, ?, ?)`,
    [
      user.id,
      user.role,
      ip,
      JSON.stringify(geo),
      JSON.stringify(req.body)
    ]
  );

  // KIRIM REALTIME KE ADMIN
  req.io.emit("login-audit", {
    user: user.name,
    role: user.role,
    ip,
    geo,
    device: req.body,
    time: new Date()
  });

  res.json({ success: true });
};