module.exports.highAdmin = (req, res, next) => {
  if (req.user.admin_level !== "high") {
    return res.status(403).json({ message: "Khusus High Admin" });
  }
  next();
};

module.exports.admin = (req, res, next) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Akses Admin ditolak" });
  }
  next();
};