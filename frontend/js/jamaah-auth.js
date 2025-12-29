const API_BASE = "http://localhost:5000";
const API = API_BASE + "/api/jamaah-auth";

/* ================= REGISTER JAMAAH ================= */
async function register() {
  try {
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    if (!name || !email || !password) {
      alert("Semua field wajib diisi");
      return;
    }

    const recaptchaToken = await getRecaptchaToken("jamaah_register");

    const res = await fetch(`${API}/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        email,
        password,
        recaptchaToken
      })
    });

    const data = await res.json();
    alert(data.message || "Registrasi selesai");

    if (data.success) {
      location.href = "/pages/login-jamaah.html";
    }
  } catch (err) {
    console.error("Register error:", err);
    alert("Terjadi kesalahan saat registrasi");
  }
}

/* ================= LOGIN JAMAAH ================= */
async function login() {
  try {
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    if (!email || !password) {
      alert("Email dan password wajib diisi");
      return;
    }

    const recaptchaToken = await getRecaptchaToken("jamaah_login");

    const res = await fetch(`${API}/login`, {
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
      localStorage.setItem("nama", data.nama || "");
      localStorage.setItem("role", "jamaah");

      // audit login (device + geo + browser)
      await afterJamaahLogin(data.token);

      location.href = "/pages/index.html";
    } else {
      alert(data.message || "Login gagal");
    }
  } catch (err) {
    console.error("Login error:", err);
    alert("Terjadi kesalahan saat login");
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
    console.warn("Audit login jamaah gagal:", err);
  }
}

/* ================= LOGOUT JAMAAH ================= */
function logout() {
  localStorage.removeItem("token");
  localStorage.removeItem("nama");
  localStorage.removeItem("role");
  location.href = "/pages/login-jamaah.html";
}

/* ================= EXPOSE KE HTML ================= */
window.register = register;
window.login = login;
window.logout = logout;