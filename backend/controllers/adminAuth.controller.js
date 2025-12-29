const db = require("../config/db");
const jwt = require("jsonwebtoken");
const { OAuth2Client } = require("google-auth-library");

const SECRET = "180420";
const GOOGLE_CLIENT_ID = "742858019362-gdd1ei74g9oa78t6l4g1hdia12obldfi.apps.googleusercontent.com";

const googleClient = new OAuth2Client(GOOGLE_CLIENT_ID);

exports.adminGoogleLogin = async (req, res) => {
  const { credential } = req.body;

  try {
    const ticket = await googleClient.verifyIdToken({
      idToken: credential,
      audience: GOOGLE_CLIENT_ID
    });

    const payload = ticket.getPayload();
    const email = payload.email;
    const nama = payload.name;
    const google_id = payload.sub;

    db.query(
      "SELECT * FROM admin WHERE email=?",
      [email],
      (err, result) => {
        if (!result.length)
          return res.status(403).json({ msg: "Bukan admin terdaftar" });

        const admin = result[0];

        if (admin.status !== "aktif")
          return res.status(403).json({ msg: "Admin nonaktif" });

        // update google_id jika kosong
        if (!admin.google_id) {
          db.query(
            "UPDATE admin SET google_id=? WHERE id=?",
            [google_id, admin.id]
          );
        }

        const token = jwt.sign(
          { id: admin.id, role: admin.role, type: "admin" },
          SECRET,
          { expiresIn: "1d" }
        );

        res.json({
          token,
          nama: admin.nama,
          role: admin.role
        });
      }
    );

  } catch {
    res.status(401).json({ msg: "Login Google gagal" });
  }
};