const router = require("express").Router();
const ctrl = require("../controllers/jamaah-auth.controller");

router.post("/register", ctrl.register);
router.post("/login", ctrl.login);
router.get("/verify-email", ctrl.verifyEmail);

module.exports = router;