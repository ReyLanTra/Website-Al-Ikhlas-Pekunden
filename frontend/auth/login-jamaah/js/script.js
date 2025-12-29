document.getElementById("loginForm")?.addEventListener("submit", e => {
  e.preventDefault();
  alert("Login email (hubungkan ke backend)");
});

document.getElementById("registerForm")?.addEventListener("submit", e => {
  e.preventDefault();
  alert("Register email (hubungkan ke backend)");
});

function handleGoogleLogin(response) {
  console.log("JWT Google:", response.credential);
  alert("Login Google berhasil");
}