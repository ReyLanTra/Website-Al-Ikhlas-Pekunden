const token = localStorage.getItem("token");
const role = localStorage.getItem("role");

if (!token || role !== "admin") {
  alert("Akses ditolak!");
  window.location.href = "../admin/login.html";
}

(function () {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  if (!token || !role || !role.includes("admin")) {
    alert("Silakan login terlebih dahulu");
    window.location.href = "../admin/login.html";
  }
})();