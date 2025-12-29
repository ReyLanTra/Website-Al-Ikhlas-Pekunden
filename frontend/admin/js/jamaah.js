const token = localStorage.getItem("admin_token");

fetch("http://localhost:5000/api/admin/jamaah", {
  headers: { Authorization: token }
})
.then(res => res.json())
.then(data => {
  const tbody = document.querySelector("#jamaahTable tbody");
  tbody.innerHTML = "";

  data.forEach(j => {
    tbody.innerHTML += `
      <tr>
        <td>${j.nama}</td>
        <td>${j.email}</td>
        <td>${j.status}</td>
        <td>${j.warning}</td>
        <td>
          <button onclick="warning(${j.id})">⚠ Warning</button>
          <button onclick="ban(${j.id})">🚫 Ban</button>
          <button onclick="unban(${j.id})">✅ Unban</button>
          <button onclick="reset(${j.id})">♻ Reset</button>
        </td>
      </tr>
    `;
  });
});

function warning(id) {
  action(`/warning/${id}`);
}
function ban(id) {
  action(`/ban/${id}`);
}
function unban(id) {
  action(`/unban/${id}`);
}
function reset(id) {
  action(`/reset/${id}`);
}

function action(path) {
  fetch(`http://localhost:5000/api/admin/jamaah${path}`, {
    method: "PUT",
    headers: { Authorization: token }
  }).then(() => location.reload());
}