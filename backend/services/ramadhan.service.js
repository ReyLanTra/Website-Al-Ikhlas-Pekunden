const db = require("../config/db");

function isRamadhan(callback) {
  db.query(
    "SELECT is_active FROM ramadhan_settings WHERE id=1",
    (err, rows) => {
      if (err || !rows.length) return callback(false);
      callback(!!rows[0].is_active);
    }
  );
}

function getRamadhanTimes(callback) {
  db.query(
    "SELECT imsak, tarawih FROM ramadhan_settings WHERE id=1",
    (err, rows) => {
      if (err || !rows.length) return callback(null);
      callback(rows[0]);
    }
  );
}

module.exports = {
  isRamadhan,
  getRamadhanTimes
};