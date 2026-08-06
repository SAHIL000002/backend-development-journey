const express = require('express')

const studentRoutes = require('./routes/studentRoutes')

const app = express()

app.use(express.json());

app.get("/" , (req , res )=>{
    res.send("student managment system API");
})

app.use("/api/v1/students" , studentRoutes)

module.exports = app;