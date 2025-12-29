const db = require("../config/db");

exports.getProfile = (req, res) => {
  db.query(
    "SELECT id,name,username,bio,avatar,role FROM admins WHERE id=?",
    [req.user.id],
    (e, r) => res.json(r[0])
  );
};

exports.updateProfile = (req, res) => {
  const { name, username, bio } = req.body;

  if (username && username.includes(" ")) {
    return res.status(400).json({ error: "Username tanpa spasi" });
  }

  const avatar = req.file
    ? `/uploads/avatars/${req.file.filename}`
    : null;

  db.query(
    `UPDATE admins SET 
     name=?, username=?, bio=?, avatar=COALESCE(?,avatar)
     WHERE id=?`,
    [name, username, bio, avatar, req.user.id],
    () => res.json({ success: true })
  );
};

exports.getPublicProfile = (req, res) => {
  db.query(
    "SELECT name,username,bio,avatar FROM admins WHERE id=?",
    [req.params.id],
    (e, r) => res.json(r[0])
  );
};