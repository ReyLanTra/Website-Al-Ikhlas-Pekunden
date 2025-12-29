const db = require("../config/db");

exports.getChat = (req,res)=>{
  const { id, role } = req.user;
  const { targetRole, targetId } = req.params;

  db.query(`
    SELECT * FROM chats
    WHERE (
      sender_id=? AND sender_role=? 
      AND receiver_id=? AND receiver_role=?
    ) OR (
      sender_id=? AND sender_role=?
      AND receiver_id=? AND receiver_role=?
    )
    ORDER BY created_at
  `,[
    id,role,targetId,targetRole,
    targetId,targetRole,id,role
  ],(e,r)=>res.json(r));
};