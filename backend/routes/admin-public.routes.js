const router = require("express").Router();
const ctrl = require("../controllers/admin-public.controller");

router.get("/:username", ctrl.getByUsername);

module.exports = router;