/* ================================
   JADWAL SHOLAT MUSHOLA AL-IKHLAS
   WIB | Auto Update | Notification
================================ */

const JADWAL_API = "/api/jadwal/today";
const TIMEZONE = "Asia/Jakarta";

let jadwalHariIni = null;
let notifSudahTerkirim = {};

/* ================================
   REQUEST IZIN NOTIFIKASI
================================ */
if ("Notification" in window) {
  if (Notification.permission === "default") {
    Notification.requestPermission();
  }
}

/* ================================
   AMBIL JADWAL SHOLAT HARI INI
================================ */
async function loadJadwalSholat() {
  try {
    const res = await fetch(JADWAL_API);
    const data = await res.json();

    if (!data) {
      console.warn("Jadwal sholat belum tersedia");
      return;
    }

    jadwalHariIni = data;
    notifSudahTerkirim = {}; // reset setiap hari

    renderJadwal(data);
  } catch (err) {
    console.error("Gagal load jadwal sholat:", err);
  }
}

/* ================================
   TAMPILKAN KE HALAMAN
================================ */
function renderJadwal(j) {
  const list = document.getElementById("jadwalList");
  if (!list) return;

  list.innerHTML = `
    <li><span>Subuh</span><b>${j.subuh}</b></li>
    <li><span>Dzuhur</span><b>${j.dzuhur}</b></li>
    <li><span>Ashar</span><b>${j.ashar}</b></li>
    <li><span>Maghrib</span><b>${j.maghrib}</b></li>
    <li><span>Isya</span><b>${j.isya}</b></li>
  `;
}

/* ================================
   CEK MASUK WAKTU SHOLAT
================================ */
function cekWaktuSholat() {
  if (!jadwalHariIni) return;

  const now = new Date().toLocaleTimeString("id-ID", {
    timeZone: TIMEZONE,
    hour: "2-digit",
    minute: "2-digit",
    hour12: false
  });

  const waktuSholat = {
    Subuh: jadwalHariIni.subuh,
    Dzuhur: jadwalHariIni.dzuhur,
    Ashar: jadwalHariIni.ashar,
    Maghrib: jadwalHariIni.maghrib,
    Isya: jadwalHariIni.isya
  };

  for (const [nama, waktu] of Object.entries(waktuSholat)) {
    if (now === waktu.substring(0, 5) && !notifSudahTerkirim[nama]) {
      kirimNotifikasiSholat(nama, waktu);
      notifSudahTerkirim[nama] = true;
    }
  }
}

/* ================================
   KIRIM NOTIFIKASI
================================ */
function kirimNotifikasiSholat(nama, waktu) {
  if (Notification.permission !== "granted") return;

  new Notification(`🕌 Waktu ${nama}`, {
    body: `Telah masuk waktu sholat ${nama} (${waktu})`,
    icon: "../assets/logo.png",
    vibrate: [200, 100, 200],
    tag: `sholat-${nama}`
  });
}

/* ================================
   AUTO UPDATE JAM 00:00 WIB
================================ */
function autoReloadHarian() {
  setInterval(() => {
    const now = new Date().toLocaleTimeString("id-ID", {
      timeZone: TIMEZONE,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false
    });

    if (now === "00:00:00") {
      loadJadwalSholat();
    }
  }, 1000);
}

/* ================================
   INIT
================================ */
loadJadwalSholat();
setInterval(cekWaktuSholat, 60000); // cek tiap 1 menit
autoReloadHarian();