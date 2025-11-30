let express = require("express");
const home = require("../controller/cejs");
let rt = new express.Router();
rt.get("/:uname",home);
module.exports = rt;
