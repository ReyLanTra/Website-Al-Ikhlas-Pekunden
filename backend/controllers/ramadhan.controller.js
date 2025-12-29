const db = require("../config/db");

exports.getStatus = (req, res) => {
  db.query(
    "SELECT * FROM ramadhan_settings WHERE id=1",
    (e, r) => res.json(r[0])
  );
};

exports.update = (req, res) => {
  const { is_active, imsak, tarawih } = req.body;

  db.query(
    "UPDATE ramadhan_settings SET is_active=?, imsak=?, tarawih=? WHERE id=1",
    [is_active, imsak, tarawih]
  );

  res.json({ success: true });
};