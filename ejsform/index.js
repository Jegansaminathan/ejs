let express=require('express')
let mongoose=require('mongoose')
const rt = require('./routes/bookrut')
mongoose.connect('mongodb://localhost:27017/ejs').then(()=>{
    console.log('ok')
}).catch(()=>{
    console.log("fail")
})
let app=express()
app.use(express.urlencoded({extended:true}))
app.use('/files',express.static('./images'))
app.set('view engine','ejs')
app.use('/',rt)
app.listen(5000)