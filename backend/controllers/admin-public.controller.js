const db = require("../config/db");

exports.getByUsername = (req, res) => {
  const { username } = req.params;

  db.query(
    `SELECT id,name,username,bio,avatar 
     FROM admins WHERE username=?`,
    [username],
    (e, r) => {
      if (!r.length) return res.sendStatus(404);

      const admin = r[0];

      db.query(
        `SELECT p.*, 
          (SELECT COUNT(*) FROM pengumuman_likes WHERE pengumuman_id=p.id) AS likes
         FROM pengumuman p
         WHERE p.admin_id=?
         ORDER BY p.created_at DESC`,
        [admin.id],
        (e2, pengumuman) => {
          res.json({ admin, pengumuman });
        }
      );
    }
  );
};

const badgeHelper = require("../utils/admin-badge");

exports.getByUsername = (req, res) => {
  const { username } = req.params;

  db.query(
    "SELECT * FROM admins WHERE username=?",
    [username],
    (e, r) => {
      if (!r.length) return res.sendStatus(404);

      const admin = r[0];
      admin.badge = badgeHelper(admin);

      res.json(admin);
    }
  );
};