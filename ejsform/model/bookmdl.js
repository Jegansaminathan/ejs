let mongoose=require("mongoose")
let bsch=new mongoose.Schema({
    '_id':Number,
    'title':String,
    'pubyear':Number,
    'price':Number,
    'pages':Number,
    'pubid':Number,
    'img':String
})
let bm=mongoose.model('ejsbook',bsch)
module.exports=bm