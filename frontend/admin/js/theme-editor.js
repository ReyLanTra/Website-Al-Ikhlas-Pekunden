function loadThemeEditor() {
  document.getElementById("contentArea").innerHTML = `
    <h2>🎨 Theme Editor</h2>

    <label>Primary Color</label>
    <input type="color" id="primary">

    <label>Accent Color</label>
    <input type="color" id="accent">

    <label>Background</label>
    <input type="color" id="bg">

    <label>Text Color</label>
    <input type="color" id="text">

    <button onclick="saveTheme()">💾 Simpan Tema</button>
  `;

  apiFetch("/theme").then(data => {
    data.forEach(t => {
      if (t.variable_name === "--primary-color")
        document.getElementById("primary").value = t.value;
      if (t.variable_name === "--accent-color")
        document.getElementById("accent").value = t.value;
      if (t.variable_name === "--bg-color")
        document.getElementById("bg").value = t.value;
      if (t.variable_name === "--text-color")
        document.getElementById("text").value = t.value;
    });
  });
}

function saveTheme() {
  const themes = [
    { name: "--primary-color", value: primary.value },
    { name: "--accent-color", value: accent.value },
    { name: "--bg-color", value: bg.value },
    { name: "--text-color", value: text.value }
  ];

  themes.forEach(t => {
    apiFetch("/theme", "POST", {
      variable_name: t.name,
      value: t.value
    });
  });

  alert("Tema berhasil disimpan!");
}