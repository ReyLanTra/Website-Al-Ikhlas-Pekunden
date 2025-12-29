const jwt = require("jsonwebtoken");
const SECRET = "180420";

exports.adminOnly = (req, res, next) => {
  const token = req.headers.authorization;
  if (!token) return res.status(401).json({ msg: "Token kosong" });

  try {
    const data = jwt.verify(token, SECRET);
    if (data.type !== "admin")
      return res.status(403).json({ msg: "Bukan admin" });

    req.admin = data;
    next();
  } catch {
    res.status(401).json({ msg: "Token invalid" });
  }
};

exports.highAdminOnly = (req, res, next) => {
  if (req.admin.role !== "high")
    return res.status(403).json({ msg: "High Admin only" });
  next();
};