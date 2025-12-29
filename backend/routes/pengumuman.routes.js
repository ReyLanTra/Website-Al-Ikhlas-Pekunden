const router = require("express").Router();
const controller = require("../controllers/pengumuman.controller");
const { adminOnly } = require("../middleware/admin.middleware");

// Public routes
router.get("/", controller.getPengumuman);

// Admin routes
router.post("/", adminOnly, controller.createPengumuman);
router.put("/:id", adminOnly, controller.updatePengumuman);
router.delete("/:id", adminOnly, controller.deletePengumuman);

module.exports = router;