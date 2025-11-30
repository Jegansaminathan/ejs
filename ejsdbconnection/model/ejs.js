let mongoose = require("mongoose");
let tsch = new mongoose.Schema({
  _id: String,
  name: String,
  phno: Number,
  des: String,
});
let tm = mongoose.model("ejstest", tsch);
module.exports = tm;
