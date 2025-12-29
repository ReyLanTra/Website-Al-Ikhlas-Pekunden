let galeriData = [];

fetch("http://localhost:5000/api/galeri")
  .then(res => res.json())
  .then(data => {
    galeriData = data;
    render(data);
  });

function render(data) {
  const grid = document.getElementById("galeriGrid");
  grid.innerHTML = "";
  data.forEach(f => {
    grid.innerHTML += `
      <div class="frame" onclick="openFull('${f.file}')">
        <img src="http://localhost:5000/uploads/galeri/${f.file}">
      </div>
    `;
  });
}

function filterGaleri(kat) {
  if (kat === "all") render(galeriData);
  else render(galeriData.filter(g => g.kategori === kat));
}

function openFull(file) {
  const overlay = document.createElement("div");
  overlay.className = "fullscreen";
  overlay.innerHTML = `
    <img src="http://localhost:5000/uploads/galeri/${file}">
  `;
  overlay.onclick = () => overlay.remove();
  document.body.appendChild(overlay);
}