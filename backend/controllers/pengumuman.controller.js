const db = require("../config/db");

// GET (public)
exports.getPengumuman = (req, res) => {
  db.query(
    "SELECT * FROM pengumuman ORDER BY created_at DESC",
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json(result);
    }
  );
};

exports.getAll = (req, res) => {
  db.query(`
    SELECT p.*, 
         a.name, a.username, a.avatar, a.role, a.verified
	FROM pengumuman p
	JOIN admins a ON p.admin_id=a.id
    ORDER BY p.created_at DESC
  `,(e,r)=>res.json(r));
};

// CREATE
exports.createPengumuman = (req, res) => {
  const { judul, isi, tanggal } = req.body;

  db.query(
    "INSERT INTO pengumuman (judul, isi, tanggal, created_by) VALUES (?,?,?,?)",
    [judul, isi, tanggal, req.admin.id],
    err => {
      if (err) return res.status(500).json(err);
      res.json({ msg: "Pengumuman ditambahkan" });
    }
  );
};

// UPDATE
exports.updatePengumuman = (req, res) => {
  const { judul, isi, tanggal } = req.body;

  db.query(
    "UPDATE pengumuman SET judul=?, isi=?, tanggal=? WHERE id=?",
    [judul, isi, tanggal, req.params.id],
    err => {
      if (err) return res.status(500).json(err);
      res.json({ msg: "Pengumuman diperbarui" });
    }
  );
};

// DELETE
exports.deletePengumuman = (req, res) => {
  db.query(
    "DELETE FROM pengumuman WHERE id=?",
    [req.params.id],
    err => {
      if (err) return res.status(500).json(err);
      res.json({ msg: "Pengumuman dihapus" });
    }
  );
};

const { logActivity } = require("../services/activity-log.service");

exports.create = (req, res) => {
  // simpan pengumuman ke DB

  logActivity(req, "Membuat pengumuman baru");

  res.json({ success: true });
};

exports.delete = (req, res) => {
  // hapus pengumuman

  logActivity(req, "Menghapus pengumuman");

  res.json({ success: true });
};
