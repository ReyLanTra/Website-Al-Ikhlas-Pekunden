/* ===============================
   ADMIN CORE SCRIPT
   Mushola Al-Ikhlas Pekunden
   =============================== */

const API_BASE = "http://localhost:3000";
const token = localStorage.getItem("token");

// ===============================
// AUTH CHECK
// ===============================
if (!token) {
  alert("Session habis. Silakan login kembali.");
  location.href = "../admin/login.html";
}

// ===============================
// DECODE JWT
// ===============================
function parseJwt(token) {
  try {
    return JSON.parse(atob(token.split(".")[1]));
  } catch {
    return null;
  }
}

const payload = parseJwt(token);
if (!payload) {
  localStorage.clear();
  location.href = "../admin/login.html";
}

const myId = payload.id;
const myRole = payload.role;
const myName = payload.name || "Admin";

// ===============================
// ROLE BADGE
// ===============================
function getRoleBadge(role) {
  if (role === "high_admin") {
    return `<span class="badge badge-high">👑 High Admin</span>`;
  }
  if (role === "main_admin") {
    return `<span class="badge badge-main">✔ Main Admin</span>`;
  }
  return "";
}

// ===============================
// LOAD ADMIN PROFILE (HEADER)
// ===============================
async function loadAdminProfile() {
  try {
    const res = await fetch(`${API_BASE}/api/admin/profile`, {
      headers: {
        Authorization: "Bearer " + token
      }
    });

    const data = await res.json();

    document.getElementById("adminName").innerText = data.name || myName;
    document.getElementById("adminUsername").innerText =
      "@" + (data.username || "admin");
    document.getElementById("adminBadge").innerHTML = getRoleBadge(myRole);

    if (data.avatar) {
      document.getElementById("adminAvatar").src = data.avatar;
    }
  } catch (err) {
    console.warn("Gagal load profile admin");
  }
}

// ===============================
// SOCKET.IO INIT
// ===============================
const socket = io(API_BASE, {
  auth: { token }
});

socket.on("connect", () => {
  console.log("🟢 Admin socket connected");
});

// ===============================
// ADMIN NOTIFICATION HANDLER
// ===============================
socket.on("admin-notification", data => {
  let message = "Notifikasi Admin";

  switch (data.type) {
    case "RESET_REQUEST":
      message = `🔐 Permintaan reset password oleh ${data.email}`;
      break;

    case "RESET_SUCCESS":
      message = `✅ Password berhasil direset (${data.email})`;
      break;

    case "CUSTOM_NOTIFICATION":
      message = `📢 ${data.title || "Pengumuman"}: ${data.message}`;
      break;

    case "LOGIN_ALERT":
      message = `🕵️ Login jamaah: ${data.email}`;
      break;
  }

  showToast(message);
});

// ===============================
// TOAST NOTIFICATION UI
// ===============================
function showToast(text) {
  const toast = document.createElement("div");
  toast.className = "admin-toast";
  toast.innerText = text;

  document.body.appendChild(toast);

  setTimeout(() => {
    toast.classList.add("show");
  }, 100);

  setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => toast.remove(), 500);
  }, 5000);
}

// ===============================
// LOGOUT ADMIN
// ===============================
function logoutAdmin() {
  if (!confirm("Yakin ingin logout?")) return;

  localStorage.clear();
  socket.disconnect();
  location.href = "../admin/login.html";
}

// ===============================
// GLOBAL EXPORT
// ===============================
window.logoutAdmin = logoutAdmin;

// ===============================
// INIT
// ===============================
document.addEventListener("DOMContentLoaded", () => {
  loadAdminProfile();
});