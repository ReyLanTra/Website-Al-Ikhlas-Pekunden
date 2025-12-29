const jwt = require("jsonwebtoken");
const db = require("./config/db");

module.exports = (server) => {
  const io = require("socket.io")(server,{cors:{origin:"*"}});
  const online = {};

  io.use((socket,next)=>{
    const token = socket.handshake.auth.token;
    jwt.verify(token,process.env.JWT_SECRET,(e,u)=>{
      if(e) return next(new Error("auth error"));
      socket.user = u;
      next();
    });
  });
  
  io.on("connection", socket => {
    const user = socket.user; // dari JWT middleware

    if (user.role === "high_admin" || user.role === "main_admin") {
      socket.join("admins");
    }
  });

  io.on("connection",(socket)=>{
    const key = `${socket.user.role}-${socket.user.id}`;
    online[key] = socket.id;

    socket.on("send-message", data=>{
      const {
        receiver_id,
        receiver_role,
        message
      } = data;

      db.query(`
        INSERT INTO chats 
        (sender_id,sender_role,receiver_id,receiver_role,message)
        VALUES (?,?,?,?,?)
      `,[
        socket.user.id,
        socket.user.role,
        receiver_id,
        receiver_role,
        message
      ]);

      db.query(
        "SELECT name,avatar FROM admins WHERE id=?",
        [socket.user.id],
        (e,[admin])=>{
          const targetKey = `${receiver_role}-${receiver_id}`;
          if(online[targetKey]){
            io.to(online[targetKey]).emit("receive-message",{
              from_id:socket.user.id,
              from_role:socket.user.role,
              name: admin?.name || "Jamaah",
              avatar: admin?.avatar,
              message,
              time:new Date()
            });
          }
        }
      );
    });

    socket.on("disconnect",()=>{
      delete online[key];
    });
  });
};