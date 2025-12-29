/* ===============================
   ADMIN CHAT SCRIPT (FINAL ++)
   =============================== */

// ====== KONFIGURASI ======
const API_BASE = "http://localhost:3000";
const token = localStorage.token;

if (!token) {
  alert("Belum login");
  location.href = "../admin/login.html";
}

// Decode JWT
const payload = JSON.parse(atob(token.split(".")[1]));
const myId = payload.id;
const myRole = payload.role;

// ====== ELEMENT ======
const chatBox = document.getElementById("chat");
const targetSelect = document.getElementById("targetSelect");
const messageInput = document.getElementById("msg");
const typingIndicator = document.getElementById("typing");

// ====== SOCKET ======
const socket = io(API_BASE, { auth: { token } });

// ====== STATE ======
let targetId = null;
let targetRole = null;
let typingTimeout = null;

// ===============================
// SOCKET EVENTS
// ===============================

// Terima pesan realtime
socket.on("receive-message", data => {
  renderMessage({
    sender_id: data.from_id,
    sender_role: data.from_role,
    name: data.name,
    avatar: data.avatar,
    role: data.from_role,
    message: data.message,
    time: new Date()
  });
  scrollBottom();
});

// Typing indicator
socket.on("typing", data => {
  if (data.from_id === targetId && data.from_role === targetRole) {
    typingIndicator.innerText = `${data.name} sedang mengetik...`;
    clearTimeout(typingTimeout);
    typingTimeout = setTimeout(() => {
      typingIndicator.innerText = "";
    }, 1500);
  }
});

// ===============================
// LOAD TARGET USER
// ===============================
async function loadTargets() {
  const res = await fetch(`${API_BASE}/api/chat-targets`, {
    headers: { Authorization: "Bearer " + token }
  });

  const users = await res.json();

  targetSelect.innerHTML = `<option value="">-- Pilih Tujuan Chat --</option>`;

  users.forEach(u => {
    if (u.id === myId && u.role === myRole) return;

    targetSelect.innerHTML += `
      <option value="${u.role}-${u.id}">
        ${u.name} (${u.role.replace("_"," ")})
      </option>
    `;
  });
}

// ===============================
// PILIH TARGET
// ===============================
targetSelect.addEventListener("change", () => {
  if (!targetSelect.value) return;

  const [role, id] = targetSelect.value.split("-");
  targetId = id;
  targetRole = role;

  chatBox.innerHTML = "";
  loadHistory();
});

// ===============================
// LOAD HISTORY
// ===============================
async function loadHistory() {
  const res = await fetch(
    `${API_BASE}/api/chat/${targetRole}/${targetId}`,
    { headers: { Authorization: "Bearer " + token } }
  );

  const messages = await res.json();
  chatBox.innerHTML = "";
  messages.forEach(renderMessage);
  scrollBottom();
}

// ===============================
// SEND MESSAGE
// ===============================
function sendMessage() {
  if (!messageInput.value.trim() || !targetId) return;

  const msg = sanitize(messageInput.value);

  socket.emit("send-message", {
    receiver_id: targetId,
    receiver_role: targetRole,
    message: msg
  });

  renderMessage({
    sender_id: myId,
    sender_role: myRole,
    name: "Saya",
    avatar: null,
    role: myRole,
    message: msg,
    time: new Date()
  });

  messageInput.value = "";
  scrollBottom();
}

// ===============================
// TYPING EVENT
// ===============================
messageInput.addEventListener("input", () => {
  if (!targetId) return;
  socket.emit("typing", {
    to_id: targetId,
    to_role: targetRole
  });
});

// ===============================
// RENDER MESSAGE
// ===============================
function renderMessage(m) {
  const isMe = m.sender_id == myId && m.sender_role == myRole;

  const badge =
    m.role === "high_admin"
      ? `<span class="badge badge-high">👑 High Admin</span>`
      : m.role === "main_admin"
        ? `<span class="badge badge-main">🔱 Main Admin</span>`
        : "";

  const avatar = m.avatar
    ? `<img src="${m.avatar}" class="chat-avatar">`
    : `<div class="chat-avatar default"></div>`;

  const time = m.time
    ? new Date(m.time).toLocaleTimeString("id-ID", {
        hour: "2-digit",
        minute: "2-digit"
      })
    : "";

  chatBox.innerHTML += `
    <div class="chat-message ${isMe ? "me" : "other"}">
      ${!isMe ? avatar : ""}
      <div class="bubble">
        <div class="chat-name">
          ${m.name || "User"} ${badge}
          <span class="chat-time">${time}</span>
        </div>
        <div class="chat-text">${m.message}</div>
      </div>
      ${isMe ? avatar : ""}
    </div>
  `;
}

// ===============================
// UTIL
// ===============================
function scrollBottom() {
  chatBox.scrollTop = chatBox.scrollHeight;
}

function sanitize(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

// ===============================
// INIT
// ===============================
loadTargets();

messageInput.addEventListener("keydown", e => {
  if (e.key === "Enter") sendMessage();
});

window.sendMessage = sendMessage;