const nodemailer = require("nodemailer");

const LOGO_URL = "https://i.ibb.co/HDmsXRW5/Al-Ikhlas-Pekunden.jpg";
const SITE_NAME = "Mushola Al-Ikhlas Pekunden";
const SITE_TAGLINE = "Pusat Ibadah Modern & Islami";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.MAIL_USER,
    pass: process.env.MAIL_PASS
  }
});

exports.sendVerifyEmail = async (email, token) => {
  const verifyLink = `http://localhost:3000/verify-email.html?token=${token}`;

  const html = `
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<title>Verifikasi Email</title>
<style>
  body {
    margin: 0;
    padding: 0;
    background: #0b0f14;
    font-family: 'Segoe UI', Arial, sans-serif;
    color: #eaeaea;
  }
  .container {
    max-width: 600px;
    margin: 40px auto;
    background: linear-gradient(180deg, #111827, #020617);
    border-radius: 16px;
    overflow: hidden;
    box-shadow: 0 20px 60px rgba(0,0,0,.7);
    border: 1px solid rgba(255,215,128,.2);
  }
  .header {
    text-align: center;
    padding: 30px 20px;
    background: radial-gradient(circle at top, #1f2937, #020617);
  }
  .header img {
    width: 90px;
    height: 90px;
    border-radius: 50%;
    box-shadow: 0 0 25px rgba(255,215,128,.6);
  }
  .header h1 {
    margin: 15px 0 5px;
    font-size: 22px;
    color: #ffd580;
    letter-spacing: 1px;
  }
  .header p {
    margin: 0;
    font-size: 13px;
    color: #9ca3af;
  }
  .content {
    padding: 30px;
    line-height: 1.7;
  }
  .content h2 {
    margin-top: 0;
    color: #facc15;
    font-size: 20px;
  }
  .content p {
    font-size: 15px;
    color: #e5e7eb;
  }
  .ayat {
    margin: 25px 0;
    padding: 18px;
    border-left: 4px solid #facc15;
    background: rgba(250,204,21,.08);
    font-style: italic;
    color: #fde68a;
  }
  .btn {
    display: inline-block;
    margin: 30px 0;
    padding: 14px 30px;
    background: linear-gradient(135deg, #facc15, #fde68a);
    color: #020617;
    text-decoration: none;
    font-weight: bold;
    border-radius: 30px;
    box-shadow: 0 10px 30px rgba(250,204,21,.4);
  }
  .btn:hover {
    opacity: .9;
  }
  .footer {
    padding: 20px;
    text-align: center;
    font-size: 12px;
    color: #9ca3af;
    background: #020617;
  }
  .watermark {
    margin-top: 10px;
    font-size: 11px;
    letter-spacing: 2px;
    opacity: .3;
  }
</style>
</head>

<body>
  <div class="container">

    <div class="header">
      <img src="${LOGO_URL}" alt="Logo Mushola">
      <h1>${SITE_NAME}</h1>
      <p>${SITE_TAGLINE}</p>
    </div>

    <div class="content">
      <h2>Assalamu’alaikum Warahmatullahi Wabarakatuh</h2>

      <p>
        Wahai Saudaraku, Terima kasih telah mendaftar sebagai jamaah di Website
        <b>${SITE_NAME}</b>. Untuk melanjutkan proses pendaftaran,
        silakan verifikasi alamat email Anda dengan menekan tombol di bawah ini.
      </p>

      <div class="ayat">
        “Dan ingatlah Aku, niscaya Aku ingat (pula) kepadamu.”
        <br>
        <small>(QS. Al-Baqarah: 152)</small>
      </div>

      <center>
        <a href="${verifyLink}" class="btn">
          🔥 Verifikasi Email 🔥
        </a>
      </center>

      <p style="font-size:13px;color:#9ca3af">
        Jika Anda merasa tidak pernah melakukan pendaftaran,
        silakan abaikan email ini. Demi keamanan, mohon jangan
        membagikan tautan ini kepada siapa pun.
      </p>
    </div>

    <div class="footer">
      © ${new Date().getFullYear()} ${SITE_NAME}<br>
      Pakulaut, Kabupaten Tegal, Jawa Tengah
      <div class="watermark">
        MUSHOLA • AL-IKHLAS • PEKUNDEN
      </div>
    </div>

  </div>
</body>
</html>
`;

  await transporter.sendMail({
    from: `"${SITE_NAME}" <${process.env.MAIL_USER}>`,
    to: email,
    subject: "✨ Verifikasi Email Jamaah – Mushola Al-Ikhlas Pekunden",
    html
  });
};

/* ===============================
   EMAIL RESET PASSWORD
================================ */
exports.sendResetPasswordEmail = async (email, token) => {
  const resetLink = `http://localhost:3000/reset-password.html?token=${token}`;

  const html = `
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<title>Reset Password</title>
<style>
  body {
    margin: 0;
    padding: 0;
    background: #0b0f14;
    font-family: 'Segoe UI', Arial, sans-serif;
    color: #eaeaea;
  }
  .container {
    max-width: 600px;
    margin: 40px auto;
    background: linear-gradient(180deg, #111827, #020617);
    border-radius: 16px;
    overflow: hidden;
    box-shadow: 0 20px 60px rgba(0,0,0,.7);
    border: 1px solid rgba(255,215,128,.2);
  }
  .header {
    text-align: center;
    padding: 30px 20px;
    background: radial-gradient(circle at top, #1f2937, #020617);
  }
  .header img {
    width: 90px;
    height: 90px;
    border-radius: 50%;
    box-shadow: 0 0 25px rgba(255,215,128,.6);
  }
  .header h1 {
    margin: 15px 0 5px;
    font-size: 22px;
    color: #ffd580;
  }
  .content {
    padding: 30px;
    line-height: 1.7;
  }
  .content h2 {
    color: #facc15;
  }
  .ayat {
    margin: 25px 0;
    padding: 18px;
    border-left: 4px solid #facc15;
    background: rgba(250,204,21,.08);
    font-style: italic;
    color: #fde68a;
  }
  .btn {
    display: inline-block;
    margin: 30px 0;
    padding: 14px 30px;
    background: linear-gradient(135deg, #facc15, #fde68a);
    color: #020617;
    text-decoration: none;
    font-weight: bold;
    border-radius: 30px;
  }
  .footer {
    padding: 20px;
    text-align: center;
    font-size: 12px;
    color: #9ca3af;
    background: #020617;
  }
</style>
</head>

<body>
<div class="container">
  <div class="header">
    <img src="${LOGO_URL}" alt="Logo Mushola">
    <h1>${SITE_NAME}</h1>
    <p>${SITE_TAGLINE}</p>
  </div>

  <div class="content">
    <h2>Reset Password Akun Jamaah Al-Ikhlas</h2>
    
    <p>
      Wahai Saudaraku, Kami menerima permintaan Anda untuk mereset password akun Anda.
	  Terima kasih telah menunggu. Untuk melanjutkan proses Reset Password,
      silakan Anda menekan tombol di bawah ini untuk menuju website reset password.
    </p>

    <div class="ayat">
      “Sesungguhnya Allah bersama orang-orang yang sabar.”
      <br><small>(QS. Al-Baqarah: 153)</small>
    </div>

    <center>
      <a href="${resetLink}" class="btn">🔐 Reset Password 🔐</a>
    </center>

    <p style="font-size:13px;color:#9ca3af">
      Link reset password ini berlaku selama <b>15 menit</b>.
	  Jika Anda tidak merasa melakukan permintaan ini, silakan abaikan email ini.
	  cukup sekian surat email kali ini, Terimakasih
    </p>
  </div>

  <div class="footer">
    © ${new Date().getFullYear()} ${SITE_NAME}<br>
    Pakulaut, Kabupaten Tegal, Jawa Tengah
    <div class="watermark">
      MUSHOLA • AL-IKHLAS • PEKUNDEN
    </div>
  </div>

</div>
</body>
</html>
`;

  await transporter.sendMail({
    from: `"${SITE_NAME}" <${process.env.MAIL_USER}>`,
    to: email,
    subject: "🔐 Reset Password Akun Jamaah",
    html
  });
};