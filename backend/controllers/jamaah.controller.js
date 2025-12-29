const db = require("../config/db");

// GET semua jamaah
exports.getAllJamaah = (req, res) => {
  db.query(
    "SELECT id, nama, email, status, warning, created_at FROM jamaah",
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json(result);
    }
  );
};

// Warning jamaah
exports.warningJamaah = (req, res) => {
  const { id } = req.params;

  db.query(
    "UPDATE jamaah SET warning = warning + 1 WHERE id=?",
    [id],
    err => {
      if (err) return res.status(500).json(err);

      // Auto-ban jika warning >= 3
      db.query(
        "UPDATE jamaah SET status='banned' WHERE id=? AND warning>=3",
        [id]
      );

      res.json({ msg: "Warning diberikan" });
    }
  );
};

// Ban jamaah
exports.banJamaah = (req, res) => {
  db.query(
    "UPDATE jamaah SET status='banned' WHERE id=?",
    [req.params.id],
    err => {
      if (err) return res.status(500).json(err);
      res.json({ msg: "Jamaah dibanned" });
    }
  );
};

// Unban jamaah
exports.unbanJamaah = (req, res) => {
  db.query(
    "UPDATE jamaah SET status='aktif' WHERE id=?",
    [req.params.id],
    err => {
      if (err) return res.status(500).json(err);
      res.json({ msg: "Jamaah diaktifkan kembali" });
    }
  );
};

// Reset warning
exports.resetWarning = (req, res) => {
  db.query(
    "UPDATE jamaah SET warning=0 WHERE id=?",
    [req.params.id],
    err => {
      if (err) return res.status(500).json(err);
      res.json({ msg: "Warning direset" });
    }
  );
};