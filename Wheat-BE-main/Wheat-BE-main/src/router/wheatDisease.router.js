var express = require("express");
var wheatService = require("../services/wheatDisease.service");

var router = express.Router();


router.get("/",wheatService.getDiseaseList);
router.post("/",wheatService.addDisease);


module.exports = router;