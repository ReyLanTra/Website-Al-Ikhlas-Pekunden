const token = localStorage.token;
let targetAdmin = null;

const socket = io("http://localhost:3000", {
  auth: { token }
});

socket.on("online-admins", admins => {
  adminSelect.innerHTML = admins
    .filter(id => id != JSON.parse(atob(token.split(".")[1])).id)
    .map(id => `<option value="${id}">Admin ${id}</option>`)
    .join("");
});

adminSelect.onchange = () => {
  targetAdmin = adminSelect.value;
  loadChat();
};

function loadChat(){
  fetch("/api/admin-chat/" + targetAdmin, {
    headers:{Authorization:"Bearer "+token}
  })
  .then(r=>r.json())
  .then(data=>{
    chat.innerHTML = data.map(m=>`
      <div class="${m.sender_id==targetAdmin?'other':'me'}">
        ${m.message}
      </div>
    `).join("");
  });
}

function send(){
  if (!targetAdmin) return;
  socket.emit("send-message", {
    to: targetAdmin,
    message: msg.value
  });
  chat.innerHTML += `<div class="me">${msg.value}</div>`;
  msg.value="";
}

socket.on("receive-message", data => {
  chat.innerHTML += `<div class="other">${data.message}</div>`;
});