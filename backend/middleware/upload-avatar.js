const multer = require("multer");
const path = require("path");

const storage = multer.diskStorage({
  destination: "backend/uploads/avatars",
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, `admin-${req.user.id}-${Date.now()}${ext}`);
  }
});

module.exports = multer({
  storage,
  limits: { fileSize: 2 * 1024 * 1024 }, // 2MB
  fileFilter: (req, file, cb) => {
    if (!file.mimetype.startsWith("image/")) {
      cb(new Error("File harus gambar"));
    }
    cb(null, true);
  }
});