const router = require("express").Router();
const db = require("../config/db");

router.get("/today", (req, res) => {
  db.query(
    "SELECT * FROM jadwal_sholat WHERE tanggal = CURDATE()",
    (e, r) => {
      if (e || !r.length) return res.json(null);
      res.json(r[0]);
    }
  );
});

module.exports = router;