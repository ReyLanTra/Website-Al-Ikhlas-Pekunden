const router = require("express").Router();
const ctrl = require("../controllers/chat.controller");
const auth = require("../middleware/requireAuth");

router.get("/:adminId", auth, ctrl.getChat);
router.get("/:targetRole/:targetId", auth, ctrl.getChat);

module.exports = router;