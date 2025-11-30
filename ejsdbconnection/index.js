let express=require("express")
let mongoose=require("mongoose")
const rt = require("./routes/rejs")
mongoose.connect("mongodb://localhost/express").then(()=>{
    console.log("ok")
}).catch(()=>{
    console.log("fail")
})
let app=express()
app.set('view engine', 'ejs')
app.use('/',rt)
app.listen(5000)