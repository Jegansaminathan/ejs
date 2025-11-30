const { render } = require("ejs");
const multer=require('multer')
const bm = require("../model/bookmdl");

let disall = async (req, res) => {
  try {
    let data = await bm.find({}, { isbn: 0 });
    if (data.length > 0) {
      res.render("home", { books: data });
    } else {
      res.render("emptytemp");
    }
  } catch {
    res.render("errorpage", { msg: "error in getting book details" });
  }
};
let regbook = (req, res) => {
  res.render("bform", { msg: "" });
};
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, './images')
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
    cb(null, file.fieldname + '-' + uniqueSuffix+'.'+file.mimetype.split('/')[1])
  }
})
const upload = multer({ storage: storage })
let addbook = async (req, res) => {
  try {
    let data = new bm({...req.body,'img':req.file.filename});
    if (data._id){
      await data.save();
      res.render("bform", { msg: "book added sucessfully" });
    }
    else{
      res.render("bform", { msg: "id must be given" });
    }
    
  } catch {
    res.render("bform", { msg: "check the isbn or error in adding book" });
  }
};
let delbook = async (req, res) => {
  try {
    await bm.findByIdAndDelete(req.params.bid);
    res.redirect("/");
  } catch {
    res.render("errorpage", { msg: "error in getting book details" });
  }
};
let editbook = async (req, res) => {
  try {
    let data = await bm.findById(req.params.bid);
    res.render("beditform", { edata: data });
  } catch {
    res.render("errorpage", { msg: "error in editpage" });
  }
};

let updt = async (req, res) => {
  try {
    let data = await bm.findByIdAndUpdate(req.body._id, req.body);
    res.redirect("/");
  } catch {
    res.render("errorpage", { msg: "error in updation" });
  }
};
let sort = async (req, res) => {
  try {
    let data1 = await bm.find().sort({ [req.params.s]: 1 });
    res.render("home", { books: data1 });
  } catch {
    res.render("errorpage", { msg: "error in sorting details" });
  }
};
let spage = (req, res) => {
  res.render("search", { data: "", msg: "" });
};
let search = async (req, res) => {
  try {
    let data = await bm.findById(req.query.val);
    if (data) {
      res.render("search", { data: data, msg:""});
    } else {
      res.render("search", { data: "", msg: "check the id" });
    }
  } catch {
    res.render("errorpage", { msg: "error in searching" });
  }
};
module.exports = {
  disall,
  addbook,
  delbook,
  editbook,
  updt,
  regbook,
  sort,
  spage,
  search,
  upload
};
