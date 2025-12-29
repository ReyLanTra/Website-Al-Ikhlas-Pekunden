const router = require("express").Router();
const ctrl = require("../controllers/pengumuman-interaction.controller");
const auth = require("../middleware/requireAuth");

router.post("/:id/like", auth, ctrl.toggleLike);
router.post("/:id/comment", auth, ctrl.addComment);
router.get("/:id/comments", ctrl.getComments);

module.exports = router;