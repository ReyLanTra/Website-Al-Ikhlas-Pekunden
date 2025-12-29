/**
 * JADWAL SHOLAT + MODE RAMADHAN (FULL)
 * - Push Notification Server-Side
 * - Adzan Otomatis
 * - Alarm Sahur
 * - Sirine Buka Puasa → Adzan
 */

const cron = require("node-cron");
const db = require("../config/db");
const { sendPush } = require("./push.service");
const { isRamadhan, getRamadhanTimes } = require("./ramadhan.service");

// WIB time HH:mm
function nowWIB() {
  return new Date().toLocaleTimeString("id-ID", {
    timeZone: "Asia/Jakarta",
    hour: "2-digit",
    minute: "2-digit"
  });
}

let triggered = {}; // anti spam

cron.schedule("* * * * *", () => {
  const now = nowWIB();
  const today = new Date().toISOString().split("T")[0];

  // =====================
  // SHOLAT WAJIB
  // =====================
  db.query("SELECT * FROM jadwal_sholat WHERE tanggal=CURDATE()", (e, r) => {
    if (e || !r.length) return;

    const j = r[0];

    ["subuh", "dzuhur", "ashar", "maghrib", "isya"].forEach(nama => {
      const key = `${today}-${nama}`;
      const waktu = j[nama]?.substring(0, 5);
      if (!waktu) return;

      if (waktu === now && !triggered[key]) {
        triggered[key] = true;

        // Maghrib di Ramadhan ditangani khusus
        if (nama === "maghrib") {
          isRamadhan(active => {
            if (active) {
              sendPush(
                "🍽️ Waktu Buka Puasa",
                "Selamat berbuka puasa",
                {
                  type: "BUKA_PUASA",
                  playSirine: true,
                  playAdzanAfter: true
                }
              );
            } else {
              sendPush(
                "🕌 Waktu MAGHRIB",
                "Mari tunaikan sholat tepat waktu",
                { type: "SHOLAT", sholat: "maghrib", playAdzan: true }
              );
            }
          });
        } else {
          sendPush(
            `🕌 Waktu ${nama.toUpperCase()}`,
            "Mari tunaikan sholat tepat waktu",
            { type: "SHOLAT", sholat: nama, playAdzan: true }
          );
        }
      }
    });
  });

  // =====================
  // MODE RAMADHAN
  // =====================
  isRamadhan(active => {
    if (!active) return;

    getRamadhanTimes(times => {
      if (!times) return;

      // IMSAK (ALARM SAHUR)
      if (times.imsak?.substring(0, 5) === now) {
        const key = `${today}-imsak`;
        if (!triggered[key]) {
          triggered[key] = true;

          sendPush(
            "🌙 Waktu Imsak",
            "Segera akhiri sahur",
            {
              type: "IMSAK",
              playAlarmSahur: true
            }
          );
        }
      }
    });
  });

}, { timezone: "Asia/Jakarta" });

console.log("✅ Jadwal Sholat + Ramadhan aktif");