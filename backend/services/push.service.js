/**
 * PUSH NOTIFICATION SERVICE
 * Mushola Al-Ikhlas Pekunden
 * Server-side Push (Web Push API)
 */

const webpush = require("web-push");
const db = require("../config/db");

// ================================
// VAPID CONFIG
// ================================
webpush.setVapidDetails(
  "mailto:admin@mushola-alikhlas.id",
  process.env.VAPID_PUBLIC,
  process.env.VAPID_PRIVATE
);

// ================================
// UTIL: AMBIL SUBSCRIPTION
// ================================
async function getSubscriptions(target = "all") {
  let query = "SELECT * FROM push_subscriptions";
  let params = [];

  if (target !== "all") {
    query += " WHERE role = ?";
    params.push(target);
  }

  const [rows] = await db.promise().query(query, params);
  return rows;
}

// ================================
// CORE PUSH SENDER
// ================================
async function sendPush(subs, payload) {
  const data = JSON.stringify(payload);

  for (const s of subs) {
    try {
      await webpush.sendNotification(
        JSON.parse(s.subscription),
        data
      );
    } catch (err) {
      // hapus subscription mati
      if (err.statusCode === 410 || err.statusCode === 404) {
        db.query(
          "DELETE FROM push_subscriptions WHERE id=?",
          [s.id]
        );
      }
    }
  }
}

// ================================
// PUBLIC FUNCTIONS
// ================================

/**
 * Kirim ke semua user
 */
exports.sendPushToAll = async (title, body, extra = {}) => {
  const subs = await getSubscriptions("all");

  await sendPush(subs, {
    title,
    body,
    icon: "../assets/logo.png",
    badge: "../assets/badge.png",
    data: extra
  });
};

/**
 * Kirim hanya ke admin
 */
exports.sendPushToAdmins = async (title, body, extra = {}) => {
  const subs = await getSubscriptions("admin");

  await sendPush(subs, {
    title,
    body,
    icon: "../assets/admin.png",
    data: extra
  });
};

/**
 * Kirim hanya ke jamaah
 */
exports.sendPushToJamaah = async (title, body, extra = {}) => {
  const subs = await getSubscriptions("jamaah");

  await sendPush(subs, {
    title,
    body,
    icon: "../assets/jamaah.png",
    data: extra
  });
};

/**
 * Notifikasi jadwal sholat
 */
exports.sendPrayerNotification = async (prayerName, time) => {
  await exports.sendPushToAll(
    ` Waktu ${prayerName}`,
    `Telah masuk waktu ${prayerName} (${time})`,
    { type: "prayer", prayer: prayerName }
  );
};

/**
 * Notifikasi Ramadhan
 */
exports.sendRamadhanNotification = async (type) => {
  const map = {
    imsak: {
      title: " Imsak",
      body: "Waktu imsak telah tiba, persiapkan niat puasa"
    },
    iftar: {
      title: " Buka Puasa",
      body: "Waktunya berbuka puasa, semoga berkah"
    }
  };

  if (map[type]) {
    await exports.sendPushToAll(
      map[type].title,
      map[type].body,
      { type }
    );
  }
};

/**
 * Custom notification dari admin
 */
exports.sendCustomNotification = async (title, body, target) => {
  if (target === "admin") {
    await exports.sendPushToAdmins(title, body);
  } else if (target === "jamaah") {
    await exports.sendPushToJamaah(title, body);
  } else {
    await exports.sendPushToAll(title, body);
  }
};