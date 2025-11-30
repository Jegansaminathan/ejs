let home=(req,res)=>{
    res.render('home',{name:req.params.uname})
}
module.exports=home