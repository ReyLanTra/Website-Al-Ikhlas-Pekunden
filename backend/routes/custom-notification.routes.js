const router = require("express").Router();
const ctrl = require("../controllers/custom-notification.controller");
const auth = require("../middleware/requireAuth");

router.post("/", auth, ctrl.createNotification);
router.get("/", auth, ctrl.getNotifications);

module.exports = router;