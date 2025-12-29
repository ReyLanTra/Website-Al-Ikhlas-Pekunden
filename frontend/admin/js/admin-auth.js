const API_BASE = "http://localhost:3000";
const ADMIN_API = API_BASE + "/api/admin/auth";

/* ================= GOOGLE LOGIN ADMIN ================= */
async function handleAdminLogin(response) {
  try {
    const recaptchaToken = await getRecaptchaToken("admin_google_login");

    const res = await fetch(ADMIN_API + "/google", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        credential: response.credential,
        recaptchaToken
      })
    });

    const data = await res.json();

    if (data.token) {
      localStorage.setItem("admin_token", data.token);
      localStorage.setItem("admin_role", data.role);
      localStorage.setItem("admin_name", data.nama || "Admin");

      window.location.href = "../admin/admin/index.html";
    } else {
      alert(data.msg || "Login admin gagal");
    }
  } catch (err) {
    console.error("Admin login error:", err);
    alert("Terjadi kesalahan saat login admin");
  }
}