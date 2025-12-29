const router = require("express").Router();
const ctrl = require("../controllers/login-history.controller");
const auth = require("../middleware/auth.middleware");
const { adminOnly } = require("../middleware/admin.middleware");

router.get("/:userId", auth, adminOnly, ctrl.getHistoryByUser);

module.exports = router;