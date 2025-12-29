const db = require("../config/db");

exports.getGaleri = (req, res) => {
  db.query(
    "SELECT * FROM galeri ORDER BY created_at DESC",
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json(result);
    }
  );
};

exports.uploadGaleri = (req, res) => {
  const { judul, kategori } = req.body;
  const file = req.file.filename;

  db.query(
    "INSERT INTO galeri (judul, kategori, file) VALUES (?,?,?)",
    [judul, kategori, file],
    err => {
      if (err) return res.status(500).json(err);
      res.json({ msg: "Foto berhasil diupload" });
    }
  );
};

exports.deleteGaleri = (req, res) => {
  db.query(
    "DELETE FROM galeri WHERE id=?",
    [req.params.id],
    err => {
      if (err) return res.status(500).json(err);
      res.json({ msg: "Foto dihapus" });
    }
  );
};