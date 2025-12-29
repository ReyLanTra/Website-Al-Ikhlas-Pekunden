const db = require("../config/db");

exports.getHistoryByUser = async (req, res) => {
  const { userId } = req.params;

  const [rows] = await db.query(
    `SELECT 
      id,
      ip,
      geo,
      device_json,
      created_at
     FROM login_audit
     WHERE user_id = ?
     ORDER BY created_at DESC
     LIMIT 100`,
    [userId]
  );

  const formatted = rows.map(r => {
    const d = new Date(r.created_at);

    return {
      id: r.id,
      ip: r.ip,
      geo: JSON.parse(r.geo || "{}"),
      device: JSON.parse(r.device_json || "{}"),
      time: {
        jam: d.getHours().toString().padStart(2, "0"),
        menit: d.getMinutes().toString().padStart(2, "0"),
        detik: d.getSeconds().toString().padStart(2, "0"),
        hari: d.toLocaleDateString("id-ID", { weekday: "long" }),
        tanggal: d.getDate(),
        bulan: d.toLocaleDateString("id-ID", { month: "long" }),
        tahun: d.getFullYear()
      },
      full: d.toLocaleString("id-ID")
    };
  });

  res.json(formatted);
};