const router = require("express").Router();
const ctrl = require("../controllers/session.controller");
const auth = require("../middleware/requireAuth");

router.get("/", auth, (req, res) => {
  if (req.user.role !== "high_admin") return res.sendStatus(403);

  require("../config/db").query(
    "SELECT * FROM admin_sessions",
    (e, r) => res.json(r)
  );
});

router.delete("/:sessionId", auth, ctrl.forceLogout);

module.exports = router;