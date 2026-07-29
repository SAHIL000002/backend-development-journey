const express = require('express');
const app = express();  
const path = require('path')
app.use(express.json());
app.use(express.urlencoded({extended : true}));
app.use(express.static(path.join(__dirname , 'public')));
app.set("view engine","ejs");   


app.get("/",function(req , res){
    res.render("index.ejs");   // index page i in the views folder so this file is running this is the feture of ejs
})

app.get("/profile/:username" , function(req , res){
    res.send(`welcome , ${req.params.username}`)
})

app.get("/author/:username/:age" , function (req  ,res){
    res.send(`welcome , ${req.params.username} your age is ${req.params.age}`)
})
app.listen(3000 , ()=>{
    console.log("listning on port 3000");   
}); 

