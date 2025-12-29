const express = require("express");
const router = express.Router();
const multer = require("multer");
const { adminOnly } = require("../middleware/admin.middleware");
const controller = require("../controllers/galeri.controller");

const storage = multer.diskStorage({
  destination: "uploads/galeri",
  filename: (req, file, cb) =>
    cb(null, Date.now() + "-" + file.originalname)
});

const upload = multer({ storage });

// Public
router.get("/", controller.getGaleri);

// Admin
router.post("/", adminOnly, upload.single("foto"), controller.uploadGaleri);
router.delete("/:id", adminOnly, controller.deleteGaleri);

module.exports = router;