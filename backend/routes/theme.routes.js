const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth.middleware");
const { admin } = require("../middleware/role.middleware");
const controller = require("../controllers/theme.controller");

router.get("/", controller.getTheme);
router.post("/", auth, admin, controller.saveTheme);

module.exports = router;