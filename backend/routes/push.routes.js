const router = require("express").Router();
const { subscribe } = require("../controllers/push.controller");

router.post("/subscribe", subscribe);
module.exports = router;