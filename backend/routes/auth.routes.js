const express = require("express");
const router = express.Router();
const authController = require("../controllers/auth.controller");
const requireAuth = require("../middleware/requireAuth");
// const recaptchaMiddleware = require("../middlewares/recaptcha.middleware"); // Uncomment if needed and exists


router.post("/register", authController.register);
router.post("/login", authController.login);
// router.post("/google", authController.googleLogin); // googleLogin not found in controller, likely googleOAuth
router.post("/google-oauth", authController.googleOAuth);
router.post("/logout", authController.logout); // requireAuth might not be needed if logout handles it or is public
router.post("/forgot-password", authController.forgotPassword);
router.post("/reset-password", authController.resetPassword);
/*
router.post(
  "/login-jamaah",
  recaptchaMiddleware,
  authController.loginJamaah // loginJamaah not found in controller
);
*/

module.exports = router;