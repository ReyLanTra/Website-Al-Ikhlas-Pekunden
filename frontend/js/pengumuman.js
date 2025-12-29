const container = document.getElementById("pengumuman");

function loadPengumuman() {
  fetch("http://localhost:5000/api/pengumuman")
    .then(res => res.json())
    .then(data => {
      container.innerHTML = data.map(p => `
        <div class="pengumuman-card">

          <!-- HEADER ADMIN -->
          <div class="pengumuman-header">
            <img 
              src="${p.avatar || '../assets/default-avatar.png'}"
              class="avatar"
            >
            <div>
              <strong>
                ${p.name}
                ${
                  p.role === "high_admin"
                    ? `<span class="badge badge-high">👑 High Admin</span>`
                    : `<span class="badge badge-main">✔ Main Admin</span>`
                }
              </strong>
              <div class="username">@${p.username || "admin"}</div>
            </div>
          </div>

          <!-- ISI -->
          <h3>${p.judul}</h3>
          <p>${p.isi}</p>

          <!-- AKSI -->
          <div class="pengumuman-actions">
            <button onclick="likePengumuman(${p.id})">❤️</button>
            <span id="likes-${p.id}">${p.likes || 0}</span>
          </div>

          <!-- KOMENTAR -->
          <div class="komentar">
            <input 
              id="comment-${p.id}" 
              placeholder="Tulis komentar..."
            >
            <button onclick="kirimKomentar(${p.id})">Kirim</button>
            <div id="list-komentar-${p.id}"></div>
          </div>

        </div>
      `).join("");

      // load komentar
      data.forEach(p => loadKomentar(p.id));
    });
}

function likePengumuman(id) {
  fetch(`http://localhost:5000/api/pengumuman/${id}/like`, {
    method: "POST",
    headers: {
      Authorization: "Bearer " + localStorage.token
    }
  }).then(() => loadPengumuman());
}

function kirimKomentar(id) {
  const input = document.getElementById("comment-" + id);

  fetch(`http://localhost:5000/api/pengumuman/${id}/comment`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: "Bearer " + localStorage.token
    },
    body: JSON.stringify({ comment: input.value })
  }).then(() => {
    input.value = "";
    loadKomentar(id);
  });
}

function loadKomentar(id) {
  fetch(`http://localhost:5000/api/pengumuman/${id}/comments`)
    .then(res => res.json())
    .then(data => {
      document.getElementById("list-komentar-" + id).innerHTML =
        data.map(c => `
          <div class="komentar-item">
            <b>
              ${c.name || "Jamaah"}
              ${
                c.role === "high_admin"
                  ? `<span class="badge badge-high">👑</span>`
                  : c.role === "main_admin"
                    ? `<span class="badge badge-main">✔</span>`
                    : ""
              }
            </b>
            <p>${c.comment}</p>
          </div>
        `).join("");
    });
}

// LOAD AWAL
loadPengumuman();