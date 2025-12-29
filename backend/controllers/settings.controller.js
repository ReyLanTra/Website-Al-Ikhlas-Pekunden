const db = require("../config/db");

exports.getSettings = (req, res) => {
  db.query("SELECT * FROM website_settings WHERE id=1", (e, r) => {
    if (e) return res.status(500).json(e);
    res.json(r[0]);
  });
};

exports.updateSettings = (req, res) => {
  db.query(
    "UPDATE website_settings SET ? WHERE id=1",
    [req.body],
    e => {
      if (e) return res.status(500).json(e);
      res.json({ msg: "Settings updated" });
    }
  );
};