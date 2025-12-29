fetch("http://localhost:5000/api/settings")
  .then(r => r.json())
  .then(s => {
    document.documentElement.style.setProperty("--primary", s.primary_color);
    document.documentElement.style.setProperty("--accent", s.accent_color);
    document.documentElement.style.setProperty("--bg", s.background_color);

    document.getElementById("ayatText").innerText = s.ayat_text;
    document.getElementById("ayatSource").innerText = s.ayat_source;

    if (s.audio_enabled) {
      const audio = new Audio(s.audio_url);
      document.getElementById("audioBtn").onclick = () =>
        audio.paused ? audio.play() : audio.pause();
    }

    document.getElementById("mapBtn").href = s.maps_url;
    document.getElementById("reviewBtn").href = s.review_url;

    if (!s.show_wib) document.getElementById("wib").remove();
    if (!s.show_wita) document.getElementById("wita").remove();
    if (!s.show_wit) document.getElementById("wit").remove();
  });