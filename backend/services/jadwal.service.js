const fs = require("fs");
const path = require("path");
const db = require("../config/db");

function loadJadwalHariIni() {
  const now = new Date();
  const wib = new Date(now.toLocaleString("en-US", { timeZone: "Asia/Jakarta" }));

  const tanggal = wib.toISOString().split("T")[0];
  const tahun = tanggal.substring(0, 4);

  const filePath = path.join(
    __dirname,
    `../data/jadwal-sholat/${tahun}.json`
  );

  if (!fs.existsSync(filePath)) return;

  const data = JSON.parse(fs.readFileSync(filePath));
  const hariIni = data[tanggal];
  if (!hariIni) return;

  db.query(
    "REPLACE INTO jadwal_sholat VALUES (?,?,?,?,?,?)",
    [
      tanggal,
      hariIni.subuh,
      hariIni.dzuhur,
      hariIni.ashar,
      hariIni.maghrib,
      hariIni.isya
    ]
  );
}

module.exports = { loadJadwalHariIni };