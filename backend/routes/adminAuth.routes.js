const express = require("express");
const router = express.Router();
const controller = require("../controllers/adminAuth.controller");

router.post("/google", controller.adminGoogleLogin);

module.exports = router;