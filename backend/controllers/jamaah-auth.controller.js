const db = require("../config/db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const mailService = require("../services/mail.service");

exports.register = async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password)
    return res.status(400).json({ message: "Data tidak lengkap" });

  const [exist] = await db.query(
    "SELECT id FROM jamaah WHERE email=?",
    [email]
  );
  if (exist.length)
    return res.status(409).json({ message: "Email sudah terdaftar" });

  const hash = await bcrypt.hash(password, 10);
  const token = crypto.randomBytes(32).toString("hex");

  await db.query(
    `INSERT INTO jamaah 
     (name, email, password, verify_token) 
     VALUES (?,?,?,?)`,
    [name, email, hash, token]
  );

  await mailService.sendVerifyEmail(email, token);

  res.json({
    success: true,
    message: "Registrasi berhasil, cek email untuk verifikasi"
  });
};

exports.login = async (req, res) => {
  const { email, password } = req.body;

  const [rows] = await db.query(
    "SELECT * FROM jamaah WHERE email=?",
    [email]
  );

  if (!rows.length)
    return res.status(401).json({ message: "Email tidak ditemukan" });

  if (!user.email_verified)
    return res.status(403).json({
      message: "Email belum diverifikasi"
    });

  const user = rows[0];
  if (user.status === "banned")
    return res.status(403).json({ message: "Akun dibanned" });

  const valid = await bcrypt.compare(password, user.password);
  if (!valid)
    return res.status(401).json({ message: "Password salah" });

  const token = jwt.sign(
    { id: user.id, role: "jamaah", name: user.name },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );

  res.json({ token });
};

exports.verifyEmail = async (req, res) => {
  const { token } = req.query;

  const [rows] = await db.query(
    "SELECT id FROM jamaah WHERE verify_token=?",
    [token]
  );

  if (!rows.length)
    return res.status(400).json({ message: "Token tidak valid" });

  await db.query(
    `UPDATE jamaah 
     SET email_verified=1, verify_token=NULL 
     WHERE id=?`,
    [rows[0].id]
  );

  res.json({ success: true });
};