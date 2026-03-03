const express = require("express");
const router = express.Router();
const errorController = require("../controllers/errorController");

router.post("/", errorController.createError);
router.get("/", errorController.getAllErrors);

module.exports = router;