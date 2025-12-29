const API = "http://localhost:3000/api/admin";
const token = localStorage.token;

if (!token) {
  alert("Belum login admin");
  location.href = "/login-admin.html";
}

async function loadLogs() {
  const res = await fetch(`${API}/reset-password-logs`, {
    headers: {
      Authorization: "Bearer " + token
    }
  });

  const logs = await res.json();
  const tbody = document.getElementById("logTable");

  tbody.innerHTML = "";

  logs.forEach(l => {
    const badge =
      l.action === "REQUEST"
        ? `<span class="badge request">REQUEST</span>`
        : `<span class="badge success">SUCCESS</span>`;

    tbody.innerHTML += `
      <tr>
        <td>${l.email}</td>
        <td>${badge}</td>
        <td>${l.ip_address}</td>
        <td>${l.user_agent.substring(0, 40)}...</td>
        <td>${new Date(l.created_at).toLocaleString("id-ID")}</td>
      </tr>
    `;
  });
}

// realtime notification
const socket = io("http://localhost:3000", {
  auth: { token }
});

socket.on("admin-notification", data => {
  if (data.type.startsWith("RESET")) {
    loadLogs();
  }
});

loadLogs();