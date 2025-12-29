socket.on("admin-notification", data => {
  let msg = "";

  if (data.type === "RESET_REQUEST") {
    msg = `🔐 Reset password diminta oleh ${data.email}`;
  }

  if (data.type === "RESET_SUCCESS") {
    msg = `✅ Password berhasil direset: ${data.email}`;
  }

  showToast(msg);
});

function showToast(text) {
  const toast = document.createElement("div");
  toast.className = "admin-toast";
  toast.innerText = text;
  document.body.appendChild(toast);

  setTimeout(() => toast.remove(), 5000);
}