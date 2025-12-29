const db = require("../config/db");
const { sendPushToAll } = require("../services/push.service");

exports.createNotification = async (req, res) => {
  const { title, message, target } = req.body;

  if (!title || !message) {
    return res.status(400).json({ error: "Judul & pesan wajib" });
  }

  db.query(
    "INSERT INTO custom_notifications (title,message,target,created_by) VALUES (?,?,?,?)",
    [title, message, target || "all", req.user.id],
    async () => {
      await sendPushToAll(title, message);
      res.json({ success: true });
    }
  );
};

exports.getNotifications = (req, res) => {
  db.query(
    "SELECT * FROM custom_notifications ORDER BY created_at DESC",
    (e, r) => res.json(r)
  );
};