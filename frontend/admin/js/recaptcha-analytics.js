const API = "http://localhost:3000";
const token = localStorage.token;

async function loadAnalytics() {
  const res = await fetch(`${API}/api/admin/recaptcha-analytics`, {
    headers: {
      Authorization: "Bearer " + token
    }
  });

  const data = await res.json();
  const tbody = document.querySelector("#recaptchaTable tbody");

  tbody.innerHTML = "";

  data.forEach(l => {
    const color =
      l.score < 0.3 ? "#dc2626" :
      l.score < 0.6 ? "#facc15" :
      "#22c55e";

    tbody.innerHTML += `
      <tr>
        <td>${new Date(l.created_at).toLocaleString()}</td>
        <td>${l.email || "-"}</td>
        <td>${l.role}</td>
        <td>${l.action}</td>
        <td style="color:${color};font-weight:bold">
          ${l.score.toFixed(2)}
        </td>
        <td>${l.ip_address}</td>
      </tr>
    `;
  });
}

loadAnalytics();