const express = require("express");
const router = express.Router();

/* ===============================
   MIDDLEWARE
   =============================== */
const { adminOnly } = require("../middleware/admin.middleware");

/* ===============================
   CONTROLLERS
   =============================== */
const recaptchaController = require("../controllers/recaptcha.controller");
const loginHistoryController = require("../controllers/login-history.controller");
const userController = require("../controllers/jamaah.controller");

/* ===============================
   DASHBOARD ADMIN
   =============================== */

// Test admin access
router.get("/ping", adminOnly, (req, res) => {
   res.json({
      message: "Admin route aktif",
      admin: req.user
   });
});

/* ===============================
   reCAPTCHA ANALYTICS
   =============================== */

// GET /api/admin/recaptcha-analytics
router.get(
   "/recaptcha-analytics",
   adminOnly,
   recaptchaController.getAnalytics
);

/* ===============================
   (SIAP DIPAKAI NANTI)
   =============================== */

// Login history per user
// router.get(
//   "/login-history",
//   authAdmin,
//   loginHistoryController.getAll
// );

// Manajemen user
// router.get("/users", authAdmin, userController.getAll);
// router.delete("/users/:id", authAdmin, userController.remove);

module.exports = router;