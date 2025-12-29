const router = require("express").Router();
const ctrl = require("../controllers/admin-profile.controller");
const auth = require("../middleware/requireAuth");
const upload = require("../middleware/upload-avatar");

router.get("/me", auth, ctrl.getProfile);
router.post("/update", auth, upload.single("avatar"), ctrl.updateProfile);
router.get("/public/:id", ctrl.getPublicProfile);

module.exports = router;