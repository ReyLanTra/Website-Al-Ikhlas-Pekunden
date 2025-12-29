const token = localStorage.token;
const socket = io("http://localhost:3000",{auth:{token}});
const chat = document.getElementById("chat");

function send(){
  socket.emit("send-message",{
    receiver_id: targetId,
    receiver_role: targetRole,
    message: msg.value
  });
  chat.innerHTML += `<div class="me">${msg.value}</div>`;
  msg.value="";
}

socket.on("receive-message", data=>{
  chat.innerHTML += `
    <div class="other">
      <img src="${data.avatar||'/default-avatar.png'}" width="30">
      <b>${data.name}</b><br>
      ${data.message}
    </div>
  `;
});