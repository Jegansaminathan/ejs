let express = require("express");
const {
  disall,
  regbook,
  addbook,
  delbook,
  editbook,
  updt,
  sort,
  spage,
  search,
  upload,
} = require("../controller/bookctl");
let rt = new express.Router();
rt.get("/", disall);
rt.get("/reg", regbook);
rt.post("/add",upload.single('img'), addbook);
rt.get("/del/:bid", delbook);
rt.get("/edt/:bid", editbook);
rt.post("/upd", updt);
rt.get("/sort/:s", sort);
rt.get("/spage", spage);
rt.get("/search", search);
module.exports = rt;
