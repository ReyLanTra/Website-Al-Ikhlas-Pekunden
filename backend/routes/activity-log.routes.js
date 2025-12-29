const router = require("express").Router();
const ctrl = require("../controllers/activity-log.controller");
const requireAuth = require("../middleware/requireAuth");

router.get("/", requireAuth, ctrl.getAllLogs);

module.exports = router;