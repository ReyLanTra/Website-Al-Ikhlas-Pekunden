const router = require("express").Router();
const controller = require("../controllers/settings.controller");
const { adminOnly } = require("../middleware/admin.middleware");

router.get("/", controller.getSettings);
router.put("/", adminOnly, controller.updateSettings);

module.exports = router;