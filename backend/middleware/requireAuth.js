const jwt = require("jsonwebtoken");
const db = require("../config/db");

module.exports = (req, res, next) => {
  const auth = req.headers.authorization;
  if (!auth) return res.sendStatus(401);

  const token = auth.split(" ")[1];

  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) return res.sendStatus(401);

    req.user = user;

    // update last active
    db.query(
      "UPDATE admin_sessions SET last_active=NOW() WHERE token=?",
      [token]
    );

    next();
  });
};