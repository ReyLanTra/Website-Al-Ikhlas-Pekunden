const db = require("../config/db");

exports.getTheme = (req, res) => {
  db.query("SELECT * FROM theme_settings", (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
};

exports.saveTheme = (req, res) => {
  const { variable_name, value } = req.body;

  db.query(
    "INSERT INTO theme_settings (variable_name, value) VALUES (?, ?) \
     ON DUPLICATE KEY UPDATE value=?",
    [variable_name, value, value],
    () => res.json({ message: "Theme berhasil disimpan" })
  );
};