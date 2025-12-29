const API_BASE = "http://localhost:5000";
const API = API_BASE + "/api/auth";

/* ================= LOGIN EMAIL JAMAAH ================= */
async function loginEmail() {
  try {
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    const recaptchaToken = await getRecaptchaToken("login_jamaah");

    const res = await fetch(API + "/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email,
        password,
        recaptchaToken
      })
    });

    const data = await res.json();

    if (data.token) {
      localStorage.setItem("token", data.token);
      localStorage.setItem("nama", data.nama);
      localStorage.setItem("role", data.role);

      await afterJamaahLogin(data.token);

      window.location.href = "/pages/index.html";
    } else {
      alert(data.msg || "Login gagal");
    }
  } catch (err) {
    console.error(err);
    alert("Terjadi kesalahan saat login");
  }
}

/* ================= GOOGLE LOGIN JAMAAH ================= */
async function handleGoogleLogin(response) {
  try {
    const recaptchaToken = await getRecaptchaToken("google_login_jamaah");

    const res = await fetch(API + "/google-oauth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        credential: response.credential,
        recaptchaToken
      })
    });

    const data = await res.json();

    if (data.token) {
      localStorage.setItem("token", data.token);
      localStorage.setItem("nama", data.nama);
      localStorage.setItem("role", data.role);

      await afterJamaahLogin(data.token);

      window.location.href = "/pages/index.html";
    } else {
      alert(data.msg || "Login Google gagal");
    }
  } catch (err) {
    console.error(err);
    alert("Login Google gagal");
  }
}

/* ================= AUDIT LOGIN JAMAAH ================= */
import { collectDeviceInfo } from "./device-info.js";

async function afterJamaahLogin(token) {
  try {
    const deviceInfo = await collectDeviceInfo();

    await fetch(API_BASE + "/api/audit/login", {
      method: "POST",
      headers: {
        "Authorization": "Bearer " + token,
        "Content-Type": "application/json"
      },
      body: JSON.stringify(deviceInfo)
    });
  } catch (err) {
    console.warn("Audit login gagal:", err);
  }
}

/* ================= FORGOT PASSWORD ================= */
async function forgotPassword() {
  try {
    const email = document.getElementById("email").value;
    const recaptchaToken = await getRecaptchaToken("forgot_password");

    const res = await fetch(API + "/forgot-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email,
        recaptchaToken
      })
    });

    const data = await res.json();
    alert(data.message || "Silakan cek email Anda");
  } catch (err) {
    console.error(err);
    alert("Gagal mengirim permintaan reset password");
  }
}

/* ================= RESET PASSWORD ================= */
async function resetPassword() {
  try {
    const password = document.getElementById("password").value;
    const confirm = document.getElementById("confirm").value;
    const token = new URLSearchParams(location.search).get("token");

    if (password !== confirm) {
      alert("Password tidak sama");
      return;
    }

    const recaptchaToken = await getRecaptchaToken("reset_password");

    const res = await fetch(API + "/reset-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        token,
        password,
        recaptchaToken
      })
    });

    const data = await res.json();
    alert(data.message);

    if (!data.error) {
      window.location.href = "/login-jamaah.html";
    }
  } catch (err) {
    console.error(err);
    alert("Reset password gagal");
  }
}

// Expose to window for HTML onclick access
window.loginEmail = loginEmail;
window.handleGoogleLogin = handleGoogleLogin;
window.forgotPassword = forgotPassword;
window.resetPassword = resetPassword;

