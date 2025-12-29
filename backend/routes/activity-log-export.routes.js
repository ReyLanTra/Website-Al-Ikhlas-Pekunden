const router = require("express").Router();
const ctrl = require("../controllers/activity-log-export.controller");
const auth = require("../middleware/requireAuth");

router.get("/excel", auth, ctrl.exportExcel);
router.get("/pdf", auth, ctrl.exportPDF);

module.exports = router;