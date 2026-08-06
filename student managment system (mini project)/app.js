const express = require('express')
const app = express()

app.use(express.json());

app.get("/" , (req , res )=>{
    res.send("student managment system API");
})

module.exports = app;