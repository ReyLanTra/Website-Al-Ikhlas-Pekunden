const express = require("express");
const router = express.Router();
const controller = require("../controllers/jamaah.controller");
const { adminOnly } = require("../middleware/admin.middleware");

router.get("/", adminOnly, controller.getAllJamaah);
router.put("/warning/:id", adminOnly, controller.warningJamaah);
router.put("/ban/:id", adminOnly, controller.banJamaah);
router.put("/unban/:id", adminOnly, controller.unbanJamaah);
router.put("/reset/:id", adminOnly, controller.resetWarning);

module.exports = router;