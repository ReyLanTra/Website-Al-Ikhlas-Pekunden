const axios = require("axios");
const { RecaptchaLog } = require("../models");

module.exports = async (req, res, next) => {
  const token = req.body.recaptchaToken;
  const action = req.body.action || "unknown";

  if (!token) {
    return res.status(400).json({ message: "reCAPTCHA token missing" });
  }

  const response = await axios.post(
    "https://www.google.com/recaptcha/api/siteverify",
    null,
    {
      params: {
        secret: process.env.RECAPTCHA_SECRET,
        response: token
      }
    }
  );

  const data = response.data;

  // ===== SIMPAN LOG =====
  await RecaptchaLog.create({
    email: req.body.email || null,
    role: req.user?.role || "jamaah",
    action,
    score: data.score,
    ip_address: req.ip,
    user_agent: req.headers["user-agent"]
  });

  if (!data.success || data.score < 0.5) {
    return res.status(403).json({
      message: "Aktivitas mencurigakan terdeteksi",
      score: data.score
    });
  }

  req.recaptchaScore = data.score;
  next();
};