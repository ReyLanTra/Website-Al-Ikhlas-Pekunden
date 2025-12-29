const token = localStorage.token;
if (!token) location.href = "../admin/login.html";

const userSelect = document.getElementById("userSelect");
const historyBox = document.getElementById("historyBox");

// Load daftar user
fetch("/api/chat-targets", {
  headers: { Authorization: "Bearer " + token }
})
  .then(res => res.json())
  .then(users => {
    userSelect.innerHTML = `<option value="">-- Pilih User --</option>`;
    users.forEach(u => {
      userSelect.innerHTML += `
        <option value="${u.id}">
          ${u.name} (${u.role})
        </option>
      `;
    });
  });

// Saat user dipilih
userSelect.addEventListener("change", () => {
  if (!userSelect.value) return;
  loadHistory(userSelect.value);
});

function loadHistory(userId) {
  fetch(`/api/login-history/${userId}`, {
    headers: { Authorization: "Bearer " + token }
  })
    .then(res => res.json())
    .then(renderHistory);
}

function renderHistory(list) {
  historyBox.innerHTML = "";

  list.forEach(h => {
    historyBox.innerHTML += `
      <div class="history-card">
        <h4>🔐 Login</h4>
        <p><b>Waktu:</b> ${h.time.hari}, ${h.time.tanggal} ${h.time.bulan} ${h.time.tahun}</p>
        <p><b>Jam:</b> ${h.time.jam}:${h.time.menit}:${h.time.detik}</p>
        <p><b>IP:</b> ${h.ip}</p>
        <p><b>Lokasi:</b> ${h.geo.city || "-"}, ${h.geo.country || "-"}</p>
        <p><b>Device:</b> ${h.device.device?.platform || "-"}</p>
        <p><b>Browser:</b> ${h.device.browser?.userAgent || "-"}</p>
      </div>
    `;
  });
}

function exportPDF() {
  if (!userSelect.value) return alert("Pilih user dulu");
  window.open(`/api/export/login/pdf/${userSelect.value}`, "_blank");
}

function exportExcel() {
  if (!userSelect.value) return alert("Pilih user dulu");
  window.open(`/api/export/login/excel/${userSelect.value}`, "_blank");
}