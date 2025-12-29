const socket = io();

socket.on("login-audit", data => {
  const box = document.getElementById("auditBox");

  box.innerHTML =
    `<div class="audit-card">
      <h4>🔐 Login Jamaah</h4>
      <p><b>User:</b> ${data.user}</p>
      <p><b>IP:</b> ${data.ip}</p>
      <p><b>Lokasi:</b> ${data.geo?.city}, ${data.geo?.country}</p>
      <p><b>Device:</b> ${data.device.device.platform}</p>
      <p><b>Browser:</b> ${data.device.browser.userAgent}</p>
      <p><b>Waktu:</b> ${new Date(data.time).toLocaleString()}</p>
    </div>` + box.innerHTML;
});