const router = require("express").Router();
const ctrl = require("../controllers/export-login.controller");
const auth = require("../middleware/auth.middleware");
const { adminOnly } = require("../middleware/admin.middleware");

router.get("/login/pdf/:userId", auth, adminOnly, ctrl.exportPDF);
router.get("/login/excel/:userId", auth, adminOnly, ctrl.exportExcel);

module.exports = router;