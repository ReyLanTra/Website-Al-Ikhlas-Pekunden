const db = require("../config/db");

exports.toggleLike = (req, res) => {
  const { id } = req.params;
  const { id: userId, role } = req.user;

  db.query(
    "SELECT * FROM pengumuman_likes WHERE pengumuman_id=? AND user_id=? AND user_role=?",
    [id, userId, role],
    (e, r) => {
      if (r.length) {
        db.query(
          "DELETE FROM pengumuman_likes WHERE id=?",
          [r[0].id],
          () => res.json({ liked:false })
        );
      } else {
        db.query(
          "INSERT INTO pengumuman_likes (pengumuman_id,user_id,user_role) VALUES (?,?,?)",
          [id, userId, role],
          () => res.json({ liked:true })
        );
      }
    }
  );
};

exports.addComment = (req, res) => {
  const { id } = req.params;
  const { comment } = req.body;

  db.query(
    "INSERT INTO pengumuman_comments (pengumuman_id,user_id,user_role,comment) VALUES (?,?,?,?)",
    [id, req.user.id, req.user.role, comment],
    () => res.json({ success:true })
  );
};

exports.getComments = (req, res) => {
  db.query(
    `SELECT c.*, a.name, a.avatar 
     FROM pengumuman_comments c
     LEFT JOIN admins a ON c.user_role='admin' AND c.user_id=a.id
     ORDER BY c.created_at`,
    (e,r)=>res.json(r)
  );
};