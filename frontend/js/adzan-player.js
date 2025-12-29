const adzan = new Audio("/audio/adzan.mp3");
const adzanSubuh = new Audio("/audio/adzan-subuh.mp3");
const sirine = new Audio("/audio/sirine-buka-puasa.mp3");
const alarmSahur = new Audio("/audio/alarm-sahur.mp3");

// unlock audio autoplay
document.addEventListener("click", () => {
  adzan.play().then(() => adzan.pause());
  sirine.play().then(() => sirine.pause());
  alarmSahur.play().then(() => alarmSahur.pause());
}, { once: true });

navigator.serviceWorker.addEventListener("message", e => {
  const d = e.data;

  // IMSAK → ALARM SAHUR
  if (d.type === "IMSAK" && d.playAlarmSahur) {
    alarmSahur.play();
  }

  // BUKA PUASA → SIRENE → ADZAN
  if (d.type === "BUKA_PUASA" && d.playSirine) {
    sirine.play();
    sirine.onended = () => {
      adzan.play();
    };
  }

  // SHOLAT BIASA
  if (d.type === "SHOLAT" && d.playAdzan) {
    if (d.sholat === "subuh") {
      adzanSubuh.play();
    } else {
      adzan.play();
    }
  }
});